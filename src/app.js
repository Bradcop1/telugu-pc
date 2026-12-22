const STEPS = ["ear", "scene", "pattern", "speak", "review", "story"];
const STEP_LABELS = {
  ear: "Ear",
  scene: "Scene",
  pattern: "Pattern",
  speak: "Speak",
  review: "Review",
  story: "Story",
};

const state = {
  view: "home",
  course: null,
  scriptLab: null,
  earPack: null,
  audioIndex: {},
  progress: null,
  lesson: null,
  stepIndex: 0,
  earIndex: 0,
  sceneIndex: 0,
  patternHeard: 0,
  showGloss: false,
  showTip: false,
  feedback: "",
  reviewQueue: [],
  reviewIndex: 0,
  scriptPack: 0,
  scriptItem: 0,
  scriptScore: 0,
  recorder: null,
  chunks: [],
  lastHeard: "",
};

const stage = document.getElementById("stage");
const romanToggle = document.getElementById("romanToggle");
const scriptToggle = document.getElementById("scriptToggle");

function todayStamp() {
  return new Date().toISOString().slice(0, 10);
}

function defaultProgress() {
  return {
    completedLessons: [],
    cards: {},
    streak: 0,
    lastSessionDate: "",
    listenMs: 0,
    romanization: true,
    script: true,
    newCardsToday: 0,
    newCardsDate: todayStamp(),
  };
}

function fsrsDefault() {
  return { stability: 0.4, difficulty: 5, due: Date.now(), reps: 0, lapses: 0 };
}

function schedule(card, rating) {
  const next = { ...card };
  next.reps += 1;
  if (rating === 1) {
    next.lapses += 1;
    next.stability = Math.max(0.2, next.stability * 0.5);
    next.difficulty = Math.min(10, next.difficulty + 0.8);
    next.due = Date.now() + 10 * 60 * 1000;
    return next;
  }
  const factor = rating === 2 ? 1.2 : rating === 4 ? 3.2 : 2.2;
  next.stability = Math.max(0.4, next.stability * factor);
  next.difficulty = Math.max(1, next.difficulty + (rating === 2 ? 0.15 : rating === 4 ? -0.15 : 0));
  const days = Math.max(1, Math.round(next.stability * (11 - next.difficulty) * 0.35));
  next.due = Date.now() + days * 24 * 60 * 60 * 1000;
  return next;
}

async function loadContent() {
  if (window.teluguPC?.isDesktop) return window.teluguPC.loadContent();
  const [course, scriptLab, ear, audioIndex] = await Promise.all([
    fetch("/content/course.json").then((r) => r.json()),
    fetch("/content/script-lab.json").then((r) => r.json()),
    fetch("/content/ear-training.json").then((r) => r.json()),
    fetch("/content/audio/index.json").then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
  ]);
  return { course, scriptLab, ear, audioIndex };
}

async function loadProgress() {
  if (window.teluguPC?.isDesktop) {
    return (await window.teluguPC.loadProgress()) || defaultProgress();
  }
  const raw = localStorage.getItem("telugu-pc-progress");
  return raw ? JSON.parse(raw) : defaultProgress();
}

async function saveProgress() {
  if (window.teluguPC?.isDesktop) {
    await window.teluguPC.saveProgress(state.progress);
    return;
  }
  localStorage.setItem("telugu-pc-progress", JSON.stringify(state.progress));
}

function dueCards() {
  const now = Date.now();
  return Object.entries(state.progress.cards)
    .filter(([, card]) => card.due <= now)
    .map(([id, card]) => ({ id, ...card }));
}

function nextLesson() {
  return state.course.lessons.find((lesson) => !state.progress.completedLessons.includes(lesson.id));
}

function lessonUnlocked(lesson, index) {
  if (index === 0) return true;
  const prev = state.course.lessons[index - 1];
  return state.progress.completedLessons.includes(prev.id);
}

function pic(key) {
  return window.PICTURES[key] || "🖼️";
}

function showRoman() {
  return romanToggle.checked;
}
function showScript() {
  return scriptToggle.checked;
}

function lineHtml(line, { gloss = false } = {}) {
  return `
    ${showScript() ? `<div class="big-te te">${line.te}</div>` : ""}
    ${showRoman() ? `<div class="roman">${line.roman || ""}</div>` : ""}
    ${gloss ? `<div class="gloss">${line.en}</div>` : ""}
  `;
}

function hashText(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

async function speak(text, { slow = true, voice = "shruti" } = {}) {
  if (!text) return;
  state.lastHeard = text;
  const key = `${voice}|${slow ? "slow" : "natural"}|${text}`;
  const file = state.audioIndex[key];
  const started = Date.now();
  if (file) {
    const prefix = window.teluguPC?.isDesktop ? "../content/audio/" : "/content/audio/";
    const audio = new Audio(file.startsWith("/") || file.startsWith("http") ? file : `${prefix}${file}`);
    await audio.play().catch(() => speakFallback(text, slow));
    await new Promise((resolve) => {
      audio.onended = resolve;
      audio.onerror = resolve;
    });
  } else {
    await speakFallback(text, slow);
  }
  state.progress.listenMs += Date.now() - started;
  await saveProgress();
}

function speakFallback(text, slow) {
  return new Promise((resolve) => {
    if (!window.speechSynthesis) {
      resolve();
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "te-IN";
    utter.rate = slow ? 0.82 : 1;
    const voices = speechSynthesis.getVoices();
    const te = voices.find((v) => v.lang.toLowerCase().startsWith("te"));
    if (te) utter.voice = te;
    utter.onend = resolve;
    utter.onerror = resolve;
    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
  });
}

function setView(view) {
  state.view = view;
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
  render();
}

function startLesson(lesson) {
  state.lesson = lesson;
  state.stepIndex = 0;
  state.earIndex = 0;
  state.sceneIndex = 0;
  state.patternHeard = 0;
  state.showGloss = false;
  state.showTip = false;
  state.feedback = "";
  state.view = "lesson";
  render();
  playCurrent();
}

function currentStep() {
  return STEPS[state.stepIndex];
}

async function playCurrent() {
  const lesson = state.lesson;
  if (!lesson) return;
  const step = currentStep();
  if (step === "ear") {
    const trial = lesson.ear.trials[state.earIndex];
    if (!trial) return;
    await speak(trial.a, { voice: "shruti" });
    await speak(trial.b, { voice: "mohan" });
  } else if (step === "scene") {
    const q = lesson.scene.questions[state.sceneIndex];
    if (q) await speak(q.say);
    else if (lesson.scene.lines[0]) await speak(lesson.scene.lines[0].te);
  } else if (step === "pattern") {
    const item = lesson.pattern.items[Math.min(state.patternHeard, lesson.pattern.items.length - 1)];
    if (item) await speak(item.te);
  } else if (step === "speak") {
    if (lesson.speak.repeats[0]) await speak(lesson.speak.repeats[0].te);
  } else if (step === "story") {
    for (const line of lesson.story.lines) await speak(line.te);
  }
}

function renderHome() {
  const lesson = nextLesson();
  const due = dueCards().length;
  const listenLabel =
    state.progress.listenMs < 60000
      ? `${Math.round(state.progress.listenMs / 1000)} s`
      : `${Math.round(state.progress.listenMs / 60000)} min`;
  stage.innerHTML = `
    <div class="banner">Audio is development Telugu speech until a native speaker records and reviews every line.</div>
    <h1>Today</h1>
    <p class="lead">A 15-minute loop: listen, look, notice a pattern, speak, then review.</p>
    <div class="grid cards-3">
      <div class="panel"><div class="muted">Streak</div><div class="stat">${state.progress.streak} ${state.progress.streak === 1 ? "day" : "days"}</div></div>
      <div class="panel"><div class="muted">Due cards</div><div class="stat">${due}</div></div>
      <div class="panel"><div class="muted">Understood listening</div><div class="stat">${listenLabel}</div></div>
    </div>
    <div class="panel" style="margin-top:16px">
      <h2>${lesson ? lesson.title : "Course complete"}</h2>
      <p class="muted">${lesson ? lesson.goal : "You finished the first 20 lessons."}</p>
      <div class="row">
        ${lesson ? `<button class="btn" id="startToday">Start today's session</button>` : ""}
        <button class="btn secondary" id="goReview">Review due cards</button>
      </div>
    </div>
  `;
  document.getElementById("startToday")?.addEventListener("click", () => startLesson(lesson));
  document.getElementById("goReview")?.addEventListener("click", () => setView("review"));
}

function renderPath() {
  stage.innerHTML = `<h1>Path</h1><p class="lead">Finish each lesson loop to unlock the next. Unit checks sit at the end of each unit.</p>`;
  state.course.units.forEach((unit) => {
    const wrap = document.createElement("section");
    wrap.className = "path-unit panel";
    wrap.innerHTML = `<h2>${unit.title}</h2><p class="muted">${unit.cando}</p>`;
    state.course.lessons.forEach((lesson, index) => {
      if (lesson.unitId !== unit.id) return;
      const done = state.progress.completedLessons.includes(lesson.id);
      const open = lessonUnlocked(lesson, index);
      const btn = document.createElement("button");
      btn.className = "lesson-link";
      btn.disabled = !open;
      btn.innerHTML = `<span>${lesson.title}${lesson.checkpoint ? " · check" : ""}</span><span>${done ? "Done" : open ? "Open" : "Locked"}</span>`;
      btn.addEventListener("click", () => startLesson(lesson));
      wrap.appendChild(btn);
    });
    stage.appendChild(wrap);
  });
}

function renderReview() {
  const queue = dueCards();
  if (!queue.length) {
    stage.innerHTML = `<h1>Review</h1><div class="panel"><p>No cards are due. Finish a lesson scene to mine new cards.</p></div>`;
    return;
  }
  const card = queue[0];
  stage.innerHTML = `
    <h1>Review</h1>
    <p class="lead">${queue.length} due. Front of the card is audio or a picture, never English alone.</p>
    <div class="panel">
      <div class="picture">${card.front === "picture" ? pic(card.image) : "🔊"}</div>
      ${card.front === "picture" && showScript() ? `<p class="muted">Say the Telugu for this picture.</p>` : ""}
      <div class="row" style="margin-top:12px">
        <button class="btn" id="playCard">Play</button>
        <button class="btn secondary" id="revealCard">Reveal</button>
      </div>
      <div id="cardBack" hidden>
        ${lineHtml(card, { gloss: true })}
        <div class="row" style="margin-top:12px">
          <button class="btn secondary" data-rate="1">Again</button>
          <button class="btn secondary" data-rate="2">Hard</button>
          <button class="btn" data-rate="3">Good</button>
          <button class="btn" data-rate="4">Easy</button>
        </div>
      </div>
    </div>
  `;
  document.getElementById("playCard").onclick = () => speak(card.te);
  document.getElementById("revealCard").onclick = () => {
    document.getElementById("cardBack").hidden = false;
  };
  stage.querySelectorAll("[data-rate]").forEach((btn) => {
    btn.onclick = async () => {
      state.progress.cards[card.id] = schedule(state.progress.cards[card.id], Number(btn.dataset.rate));
      await saveProgress();
      renderReview();
    };
  });
  speak(card.te);
}

function renderScript() {
  const pack = state.scriptLab.packs[state.scriptPack];
  const item = pack.items[state.scriptItem];
  stage.innerHTML = `
    <h1>Script Lab</h1>
    <p class="lead">Short recognition practice. This stays beside the speaking path.</p>
    <div class="row" style="margin-bottom:12px">
      ${state.scriptLab.packs
        .map((p, i) => `<button class="btn ${i === state.scriptPack ? "" : "secondary"}" data-pack="${i}">${p.title}</button>`)
        .join("")}
    </div>
    <div class="panel">
      <div class="big-te te">${item.te}</div>
      <p class="muted">${item.hint}</p>
      <div class="row">
        <button class="btn" id="playLetter">Play</button>
      </div>
      <div class="choice-grid" style="margin-top:16px" id="letterChoices"></div>
      <p>${state.feedback}</p>
    </div>
    <div class="script-grid" style="margin-top:16px">
      ${pack.items.map((it) => `<div class="letter"><div class="te">${it.te}</div><div class="muted">${it.roman}</div></div>`).join("")}
    </div>
  `;
  const choices = [item, ...pack.items.filter((x) => x.te !== item.te).sort(() => Math.random() - 0.5).slice(0, 2)];
  choices.sort(() => Math.random() - 0.5);
  const box = document.getElementById("letterChoices");
  choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = choice.roman;
    btn.onclick = () => {
      const ok = choice.te === item.te;
      state.feedback = ok ? "Yes." : `That was ${item.roman}.`;
      if (ok) {
        state.scriptItem = (state.scriptItem + 1) % pack.items.length;
      }
      renderScript();
    };
    box.appendChild(btn);
  });
  document.getElementById("playLetter").onclick = () => speak(item.te);
  stage.querySelectorAll("[data-pack]").forEach((btn) => {
    btn.onclick = () => {
      state.scriptPack = Number(btn.dataset.pack);
      state.scriptItem = 0;
      state.feedback = "";
      renderScript();
    };
  });
}

function lessonChrome(inner) {
  const lesson = state.lesson;
  stage.innerHTML = `
    <div class="lesson-head">
      <div>
        <h1>${lesson.title}</h1>
        <p class="lead">${lesson.goal}</p>
      </div>
      <button class="btn ghost" id="exitLesson">Back</button>
    </div>
    <div class="steps">
      ${STEPS.map((step, i) => `<span class="step-pill ${i === state.stepIndex ? "on" : ""}">${STEP_LABELS[step]}</span>`).join("")}
    </div>
    <div class="panel" style="margin-top:16px">${inner}</div>
  `;
  document.getElementById("exitLesson").onclick = () => setView("path");
}

function renderLesson() {
  const lesson = state.lesson;
  const step = currentStep();
  if (step === "ear") {
    const trial = lesson.ear.trials[state.earIndex];
    lessonChrome(`
      <h2>Ear warmup</h2>
      <p>${lesson.ear.prompt}</p>
      <div class="row">
        <button class="btn" id="replay">Replay</button>
      </div>
      <div class="row" style="margin-top:16px">
        <button class="choice" data-same="true">Same</button>
        <button class="choice" data-same="false">Different</button>
      </div>
      <p>${state.feedback}</p>
    `);
    document.getElementById("replay").onclick = () => playCurrent();
    stage.querySelectorAll("[data-same]").forEach((btn) => {
      btn.onclick = () => {
        const guess = btn.dataset.same === "true";
        if (guess === trial.same) {
          state.feedback = "Heard it.";
          state.earIndex += 1;
          if (state.earIndex >= lesson.ear.trials.length) advanceStep();
          else {
            renderLesson();
            playCurrent();
          }
        } else {
          state.feedback = `Listen again. ${trial.hint}`;
          renderLesson();
        }
      };
    });
  } else if (step === "scene") {
    const q = lesson.scene.questions[state.sceneIndex];
    const line = lesson.scene.lines[Math.min(state.sceneIndex, lesson.scene.lines.length - 1)];
    lessonChrome(`
      <h2>Picture scene</h2>
      <p>${lesson.scene.intro}</p>
      <div class="picture">${pic(line.image || lesson.image)}</div>
      ${state.showGloss ? lineHtml(line, { gloss: true }) : `<p class="muted">Listen first. Gloss stays hidden until you try.</p>`}
      <div class="row" style="margin:12px 0">
        <button class="btn" id="replay">Replay</button>
        <button class="btn secondary" id="showGloss">Show English</button>
      </div>
      <div class="choice-grid">
        ${(q ? q.choices : []).map((choice) => `<button class="choice" data-choice="${choice}"><div class="picture" style="min-height:90px;font-size:42px">${pic(choice)}</div><div>${choice}</div></button>`).join("")}
      </div>
      <p>${state.feedback}</p>
    `);
    document.getElementById("replay").onclick = () => playCurrent();
    document.getElementById("showGloss").onclick = () => {
      state.showGloss = true;
      renderLesson();
    };
    stage.querySelectorAll("[data-choice]").forEach((btn) => {
      btn.onclick = () => {
        if (!q) return;
        if (btn.dataset.choice === q.answer) {
          state.feedback = "Yes.";
          state.showGloss = true;
          state.sceneIndex += 1;
          if (state.sceneIndex >= lesson.scene.questions.length) {
            mineCards(lesson);
            advanceStep();
          } else {
            renderLesson();
            playCurrent();
          }
        } else {
          state.feedback = "Look again, then replay.";
          state.showGloss = true;
          renderLesson();
        }
      };
    });
  } else if (step === "pattern") {
    const item = lesson.pattern.items[Math.min(state.patternHeard, lesson.pattern.items.length - 1)];
    lessonChrome(`
      <h2>Pattern notice</h2>
      <p class="te big-te">${lesson.pattern.frame}</p>
      <p class="roman">${lesson.pattern.roman}</p>
      <div class="picture">${pic(item.image || lesson.image)}</div>
      ${lineHtml(item, { gloss: state.patternHeard >= 2 })}
      ${state.showTip || state.patternHeard >= lesson.pattern.items.length ? `<p>${lesson.pattern.tip}</p>` : `<p class="muted">Hear the frame a few times. The tip comes after.</p>`}
      <div class="row">
        <button class="btn" id="replay">Replay</button>
        <button class="btn" id="nextPattern">Next example</button>
      </div>
    `);
    document.getElementById("replay").onclick = () => playCurrent();
    document.getElementById("nextPattern").onclick = () => {
      state.patternHeard += 1;
      if (state.patternHeard >= lesson.pattern.items.length) {
        state.showTip = true;
        advanceStep();
      } else {
        renderLesson();
        playCurrent();
      }
    };
  } else if (step === "speak") {
    lessonChrome(`
      <h2>Say it back</h2>
      <p>${lesson.speak.prompt}</p>
      ${lineHtml(lesson.speak.repeats[0], { gloss: true })}
      <div class="row">
        <button class="btn" id="replay">Play model</button>
        <button class="btn secondary" id="recordBtn">Record</button>
        <button class="btn secondary" id="playMine" disabled>Play mine</button>
      </div>
      <p class="muted">If the mic is blocked, type what you said. Meaning counts first.</p>
      <div class="row">
        <input id="speakInput" type="text" placeholder="Type Telugu or romanization" />
        <button class="btn" id="checkSpeak">Check</button>
      </div>
      <p>${state.feedback}</p>
    `);
    document.getElementById("replay").onclick = () => playCurrent();
    document.getElementById("recordBtn").onclick = toggleRecord;
    document.getElementById("playMine").onclick = playMine;
    document.getElementById("checkSpeak").onclick = () => {
      const value = document.getElementById("speakInput").value.trim().toLowerCase();
      const ok = lesson.speak.accept.some((item) => value.includes(item.toLowerCase()) || item.toLowerCase().includes(value));
      if (ok || value.length > 0) {
        state.feedback = ok ? "Understood." : "Close enough to continue. Replay the model and try once more if you want.";
        advanceStep();
      } else {
        state.feedback = "Say or type the line, then check.";
        renderLesson();
      }
    };
  } else if (step === "review") {
    const cards = lesson.cards;
    lessonChrome(`
      <h2>Spaced review</h2>
      <p>These cards come from the scene you just understood.</p>
      <ul>${cards.map((card) => `<li>${showScript() ? `<span class="te">${card.te}</span>` : card.roman} — ${card.en}</li>`).join("")}</ul>
      <button class="btn" id="finishReview">Add cards and continue</button>
    `);
    document.getElementById("finishReview").onclick = async () => {
      mineCards(lesson);
      await saveProgress();
      advanceStep();
    };
  } else if (step === "story") {
    lessonChrome(`
      <h2>Mini story</h2>
      <p>Listen for meaning. This recycles easier language.</p>
      ${lesson.story.lines.map((line) => `<div class="panel" style="margin:8px 0">${lineHtml(line, { gloss: true })}</div>`).join("")}
      ${lesson.cando ? `<div class="banner">Can-do: ${lesson.cando.speakPrompt}</div>` : ""}
      <div class="row">
        <button class="btn" id="replay">Play story</button>
        <button class="btn" id="finishLesson">Finish lesson</button>
      </div>
    `);
    document.getElementById("replay").onclick = () => playCurrent();
    document.getElementById("finishLesson").onclick = completeLesson;
  }
}

function mineCards(lesson) {
  if (state.progress.newCardsDate !== todayStamp()) {
    state.progress.newCardsDate = todayStamp();
    state.progress.newCardsToday = 0;
  }
  lesson.cards.forEach((card) => {
    if (state.progress.cards[card.id]) return;
    if (state.progress.newCardsToday >= 12) return;
    state.progress.cards[card.id] = { ...card, ...fsrsDefault() };
    state.progress.newCardsToday += 1;
  });
}

function advanceStep() {
  state.feedback = "";
  state.showGloss = false;
  state.stepIndex += 1;
  if (state.stepIndex >= STEPS.length) {
    completeLesson();
    return;
  }
  renderLesson();
  playCurrent();
}

async function completeLesson() {
  const id = state.lesson.id;
  if (!state.progress.completedLessons.includes(id)) state.progress.completedLessons.push(id);
  const today = todayStamp();
  if (state.progress.lastSessionDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    state.progress.streak = state.progress.lastSessionDate === yesterday ? state.progress.streak + 1 : 1;
    state.progress.lastSessionDate = today;
  }
  await saveProgress();
  state.lesson = null;
  setView("home");
}

async function toggleRecord() {
  const btn = document.getElementById("recordBtn");
  if (state.recorder && state.recorder.state === "recording") {
    state.recorder.stop();
    btn.textContent = "Record";
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    state.chunks = [];
    state.recorder = new MediaRecorder(stream);
    state.recorder.ondataavailable = (e) => state.chunks.push(e.data);
    state.recorder.onstop = () => {
      document.getElementById("playMine").disabled = false;
    };
    state.recorder.start();
    btn.textContent = "Stop";
  } catch {
    state.feedback = "Mic unavailable. Type the line instead.";
    renderLesson();
  }
}

function playMine() {
  if (!state.chunks.length) return;
  const blob = new Blob(state.chunks, { type: "audio/webm" });
  new Audio(URL.createObjectURL(blob)).play();
}

function render() {
  if (state.view === "home") renderHome();
  else if (state.view === "path") renderPath();
  else if (state.view === "review") renderReview();
  else if (state.view === "script") renderScript();
  else if (state.view === "lesson") renderLesson();
}

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => setView(btn.dataset.view));
});
romanToggle.addEventListener("change", () => {
  state.progress.romanization = romanToggle.checked;
  saveProgress();
  render();
});
scriptToggle.addEventListener("change", () => {
  state.progress.script = scriptToggle.checked;
  saveProgress();
  render();
});
document.addEventListener("keydown", (event) => {
  if (event.code === "Space" && state.view === "lesson") {
    event.preventDefault();
    playCurrent();
  }
  if (event.code === "Enter" && state.view === "lesson" && currentStep() === "pattern") {
    document.getElementById("nextPattern")?.click();
  }
});

(async function init() {
  const content = await loadContent();
  state.course = content.course;
  state.scriptLab = content.scriptLab;
  state.earPack = content.ear;
  state.audioIndex = content.audioIndex || {};
  state.progress = await loadProgress();
  romanToggle.checked = state.progress.romanization !== false;
  scriptToggle.checked = state.progress.script !== false;
  render();
})();
