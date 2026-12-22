const LANGUAGE_AGES = [
  {
    id: "age-1",
    years: 1,
    afterLesson: "l01",
    label: "1 year old",
    blurb: "First words: this, that, and naming what you see.",
  },
  {
    id: "age-2",
    years: 2,
    afterLesson: "l07",
    label: "2 years old",
    blurb: "Short survival talk: greet, ask for water, and say you did not understand.",
  },
  {
    id: "age-3",
    years: 3,
    afterLesson: "l12",
    label: "3 years old",
    blurb: "People and wants: name family and ask for what you need.",
  },
  {
    id: "age-4",
    years: 4,
    afterLesson: "l16",
    label: "4 years old",
    blurb: "Places and movement: say where you are going.",
  },
  {
    id: "age-5",
    years: 5,
    afterLesson: "l20",
    label: "5 years old",
    blurb: "Everyday talk: shop, auto, and greet at home.",
  },
  {
    id: "age-6",
    years: 6,
    afterLesson: "l25",
    label: "6 years old",
    blurb: "Help talk: time, not feeling well, and simple directions.",
  },
  {
    id: "age-7",
    years: 7,
    afterLesson: "l30",
    label: "7 years old",
    blurb: "Home talk: rooms, morning routine, and small requests.",
  },
  {
    id: "age-8",
    years: 8,
    afterLesson: "l35",
    label: "8 years old",
    blurb: "Meal talk: hungry, taste, and asking for a little more.",
  },
  {
    id: "age-9",
    years: 9,
    afterLesson: "l40",
    label: "9 years old",
    blurb: "Town talk: where a place is, tickets, and getting lost.",
  },
];

const EAR_VOICES = ["shruti", "mohan", "kiran"];
const CHECKPOINT_UNITS = { l07: "u1", l12: "u2", l16: "u3", l20: "u4", l25: "u5", l30: "u6", l35: "u7", l40: "u8" };

const STEPS = ["ear", "scene", "pattern", "speak", "review", "story"];
const STEP_LABELS = {
  ear: "Ear",
  scene: "Scene",
  pattern: "Pattern",
  speak: "Speak",
  review: "Review",
  story: "Story",
  cando: "Can-do",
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
  attempted: false,
  feedback: "",
  feedbackKind: "",
  reviewQueue: [],
  reviewIndex: 0,
  reviewRevealed: false,
  reviewTried: false,
  storyHeard: false,
  candoPhase: "listen",
  candoHeard: false,
  week0Index: 0,
  week0Trials: [],
  earPick: null,
  earBusy: false,
  scriptPack: 0,
  scriptItem: 0,
  scriptScore: 0,
  recorder: null,
  chunks: [],
  recorded: false,
  lastHeard: "",
  certificate: null,
  micStream: null,
  showScriptChart: false,
  speakPhase: "repeat",
  speakRevealed: false,
  fluency: false,
  scriptTried: false,
  scriptRevealed: false,
};

const stage = document.getElementById("stage");
const romanToggle = document.getElementById("romanToggle");
const scriptToggle = document.getElementById("scriptToggle");
const paceSlow = document.getElementById("paceSlow");
const paceNatural = document.getElementById("paceNatural");

function todayStamp() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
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
    audioSlow: true,
    seenIntro: false,
    week0Done: false,
    canDoPassed: [],
    certificates: [],
    newCardsToday: 0,
    newCardsDate: todayStamp(),
  };
}

function migrateProgress(raw) {
  const base = defaultProgress();
  const progress = { ...base, ...(raw || {}) };
  progress.cards = progress.cards || {};
  progress.completedLessons = progress.completedLessons || [];
  progress.canDoPassed = progress.canDoPassed || [];
  progress.certificates = progress.certificates || [];
  LANGUAGE_AGES.forEach((age) => {
    if (progress.completedLessons.includes(age.afterLesson) && !progress.certificates.includes(age.id)) {
      progress.certificates.push(age.id);
    }
  });
  Object.entries(CHECKPOINT_UNITS).forEach(([lessonId, unitId]) => {
    if (progress.completedLessons.includes(lessonId) && !progress.canDoPassed.includes(unitId)) {
      progress.canDoPassed.push(unitId);
    }
  });
  if (progress.seenIntro == null) progress.seenIntro = progress.completedLessons.length > 0;
  if (progress.audioSlow == null) progress.audioSlow = true;
  if (progress.week0Done == null) progress.week0Done = false;
  return progress;
}

function fsrsDefault() {
  return { stability: 0.4, difficulty: 5, due: Date.now() + 24 * 60 * 60 * 1000, reps: 0, lapses: 0 };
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
    return migrateProgress(await window.teluguPC.loadProgress());
  }
  const raw = localStorage.getItem("telugu-pc-progress");
  try {
    return migrateProgress(raw ? JSON.parse(raw) : null);
  } catch {
    return defaultProgress();
  }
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
  return (
    state.course.lessons.find((lesson, index) => !state.progress.completedLessons.includes(lesson.id) && lessonUnlocked(lesson, index)) ||
    state.course.lessons.find((lesson) => !state.progress.completedLessons.includes(lesson.id))
  );
}

function earnedAges() {
  return LANGUAGE_AGES.filter((age) => state.progress.certificates.includes(age.id));
}

function currentLanguageAge() {
  const earned = earnedAges();
  return earned.length ? earned[earned.length - 1] : null;
}

function languageAgeLabel() {
  const age = currentLanguageAge();
  return age ? age.label : "Just starting";
}

function lessonUnlocked(lesson, index) {
  if (index === 0) return true;
  const prev = state.course.lessons[index - 1];
  if (!state.progress.completedLessons.includes(prev.id)) return false;
  if (prev.unitId !== lesson.unitId) return state.progress.canDoPassed.includes(prev.unitId);
  return true;
}

function earVoicePair(index) {
  return [EAR_VOICES[index % EAR_VOICES.length], EAR_VOICES[(index + 1) % EAR_VOICES.length]];
}

function yesterdayStamp() {
  const day = new Date();
  day.setDate(day.getDate() - 1);
  const month = String(day.getMonth() + 1).padStart(2, "0");
  const date = String(day.getDate()).padStart(2, "0");
  return `${day.getFullYear()}-${month}-${date}`;
}

function completedLessons() {
  return state.course.lessons.filter((lesson) => state.progress.completedLessons.includes(lesson.id));
}

function fluencyLesson() {
  const done = completedLessons();
  if (!done.length) return null;
  return done[Math.floor(Math.random() * done.length)];
}

function pic(key) {
  return window.pictureHtml ? window.pictureHtml(key) : window.PICTURES[key] || window.PICTURES.fallback;
}

function showRoman() {
  return romanToggle.checked;
}
function showScript() {
  return scriptToggle.checked;
}

function audioSlow() {
  return state.progress.audioSlow !== false;
}

function setPace(slow) {
  state.progress.audioSlow = slow;
  paceSlow.classList.toggle("on", slow);
  paceNatural.classList.toggle("on", !slow);
  saveProgress();
}

function lineHtml(line, { gloss = false } = {}) {
  return `
    ${showScript() ? `<div class="big-te te">${line.te}</div>` : ""}
    ${showRoman() ? `<div class="roman">${line.roman || ""}</div>` : ""}
    ${gloss ? `<div class="gloss">${line.en}</div>` : ""}
  `;
}

function feedbackHtml() {
  const kind = state.feedbackKind ? ` ${state.feedbackKind}` : "";
  return `<p class="feedback${kind}">${state.feedback || ""}</p>`;
}

function earChoiceClass(choiceSame) {
  if (!state.earPick || state.earPick.same !== choiceSame) return "choice";
  return state.earPick.ok ? "choice correct" : "choice wrong";
}

function earChoiceButtons() {
  return `
    <div class="row ear-choices" style="margin-top:16px">
      <button class="${earChoiceClass(true)}" data-same="true">Same</button>
      <button class="${earChoiceClass(false)}" data-same="false">Different</button>
    </div>
  `;
}

function earFeedbackHtml() {
  if (state.earPick && !state.earPick.ok) {
    return `<p class="feedback bad">Try again</p>`;
  }
  return feedbackHtml();
}

function clearEarPick() {
  state.earPick = null;
  state.earBusy = false;
}

function setFeedback(text, kind = "") {
  state.feedback = text;
  state.feedbackKind = kind;
}

function lessonSteps(lesson) {
  return lesson?.cando ? [...STEPS, "cando"] : STEPS;
}

function currentStep() {
  return lessonSteps(state.lesson)[state.stepIndex];
}

function sceneLineFor(lesson, question) {
  if (!question) return lesson.scene.lines[0];
  return (
    lesson.scene.lines.find((line) => line.te === question.say) || {
      te: question.say,
      roman: "",
      en: "",
      image: question.answer,
    }
  );
}

function preserveRetroflex(text) {
  return String(text || "")
    .replace(/T/g, "\u0001")
    .replace(/D/g, "\u0002")
    .replace(/N/g, "\u0003")
    .replace(/L/g, "\u0004")
    .replace(/ṭ/g, "\u0001")
    .replace(/ḍ/g, "\u0002")
    .replace(/ṇ/g, "\u0003")
    .replace(/ḷ/g, "\u0004");
}

function normalizeAnswer(text) {
  return preserveRetroflex(text)
    .toLowerCase()
    .replace(/[.,!?;:'"“”‘’]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshtein(a, b) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const grid = Array.from({ length: rows }, () => new Array(cols).fill(0));
  for (let i = 0; i < rows; i += 1) grid[i][0] = i;
  for (let j = 0; j < cols; j += 1) grid[0][j] = j;
  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      grid[i][j] = Math.min(grid[i - 1][j] + 1, grid[i][j - 1] + 1, grid[i - 1][j - 1] + cost);
    }
  }
  return grid[a.length][b.length];
}

function collapseRetroflex(text) {
  return text.replace(/\u0001/g, "t").replace(/\u0002/g, "d").replace(/\u0003/g, "n").replace(/\u0004/g, "l");
}

function closeEnough(value, target) {
  if (!value || !target) return false;
  if (value === target) return true;
  if (collapseRetroflex(value) === collapseRetroflex(target)) return false;
  if (target.length <= 8) return false;
  const limit = Math.max(1, Math.floor(target.length * 0.15));
  return levenshtein(value, target) <= limit;
}

function matchesAccept(value, acceptList) {
  const spoken = normalizeAnswer(value);
  if (!spoken) return false;
  return (acceptList || []).some((item) => closeEnough(spoken, normalizeAnswer(item)));
}

function canDoListenOk(check, picked) {
  if (picked === check.listenAnswer) return true;
  const needle = String(check.listenAnswer || "").toLowerCase();
  if (picked.toLowerCase().includes(needle)) return true;
  const matched = check.listenChoices.find((choice) => choice.toLowerCase().includes(needle));
  if (matched) return picked === matched;
  return false;
}

function matchesCanDoSpeak(value, groups) {
  const spoken = normalizeAnswer(value);
  if (!spoken || !groups?.length) return false;
  return groups.every((group) =>
    group.some((item) => {
      const target = normalizeAnswer(item);
      return spoken.includes(target) || closeEnough(spoken, target);
    })
  );
}

async function speak(text, { slow = audioSlow(), voice = "shruti" } = {}) {
  if (!text) return;
  state.lastHeard = text;
  const key = `${voice}|${slow ? "slow" : "natural"}|${text}`;
  const file = state.audioIndex[key];
  const started = Date.now();
  if (file) {
    const prefix = window.teluguPC?.isDesktop ? "../content/audio/" : "/content/audio/";
    const audio = new Audio(file.startsWith("/") || file.startsWith("http") ? file : `${prefix}${file}`);
    let played = true;
    await audio.play().catch(async () => {
      played = false;
      await speakFallback(text, slow);
    });
    if (played) {
      await new Promise((resolve) => {
        audio.onended = resolve;
        audio.onerror = resolve;
      });
    }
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
  setFeedback("");
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
  render();
}

function startLesson(lesson, { fluency = false } = {}) {
  const index = state.course.lessons.findIndex((item) => item.id === lesson.id);
  const replaying = fluency || state.progress.completedLessons.includes(lesson.id);
  if (!replaying && !lessonUnlocked(lesson, index)) {
    setView("path");
    return;
  }
  if (dueCards().length && !replaying) {
    setView("review");
    return;
  }
  state.lesson = lesson;
  state.fluency = fluency;
  state.stepIndex = 0;
  state.earIndex = 0;
  state.sceneIndex = 0;
  state.patternHeard = 0;
  state.showGloss = false;
  state.showTip = false;
  state.attempted = false;
  state.reviewQueue = [];
  state.reviewIndex = 0;
  state.reviewRevealed = false;
  state.reviewTried = false;
  state.storyHeard = false;
  state.candoPhase = "listen";
  state.candoHeard = false;
  state.recorded = false;
  state.chunks = [];
  state.speakPhase = "repeat";
  state.speakRevealed = false;
  clearEarPick();
  setFeedback("");
  state.view = "lesson";
  render();
  playCurrent();
}

function startWeek0() {
  const trials = [];
  (state.earPack?.contrasts || []).forEach((contrast) => {
    contrast.pairs.forEach((pair) => {
      trials.push({
        a: pair.a,
        b: pair.b,
        same: false,
        hint: `${pair.aRoman} / ${pair.bRoman}`,
        title: contrast.title,
      });
      trials.push({
        a: pair.a,
        b: pair.a,
        same: true,
        hint: pair.aRoman,
        title: contrast.title,
      });
    });
  });
  state.week0Trials = trials;
  state.week0Index = 0;
  clearEarPick();
  setFeedback("Listen to both voices. Then choose same or different.");
  state.view = "week0";
  render();
  playWeek0();
}

async function playWeek0() {
  const trial = state.week0Trials[state.week0Index];
  if (!trial) return;
  const [first, second] = earVoicePair(state.week0Index);
  await speak(trial.a, { voice: first });
  await speak(trial.b, { voice: second });
}

async function playCurrent() {
  const lesson = state.lesson;
  if (!lesson) return;
  const step = currentStep();
  if (step === "ear") {
    const trial = lesson.ear.trials[state.earIndex];
    if (!trial) return;
    const [first, second] = earVoicePair(state.earIndex);
    await speak(trial.a, { voice: first });
    await speak(trial.b, { voice: second });
  } else if (step === "scene") {
    const q = lesson.scene.questions[state.sceneIndex];
    if (q) await speak(q.say);
    else if (lesson.scene.lines[0]) await speak(lesson.scene.lines[0].te);
  } else if (step === "pattern") {
    const item = lesson.pattern.items[Math.min(state.patternHeard, lesson.pattern.items.length - 1)];
    if (item) await speak(item.te);
  } else if (step === "speak") {
    if (state.speakPhase === "follow" && lesson.speak.followUp?.ask) await speak(lesson.speak.followUp.ask.te);
    else if (lesson.speak.repeats[0]) await speak(lesson.speak.repeats[0].te);
  } else if (step === "review") {
    const card = state.reviewQueue[state.reviewIndex];
    if (card) await speak(card.te);
  } else if (step === "story") {
    for (const line of lesson.story.lines) await speak(line.te);
    state.storyHeard = true;
  } else if (step === "cando" && lesson.cando) {
    await speak(lesson.cando.listen);
    state.candoHeard = true;
  }
}

function renderIntro() {
  stage.innerHTML = `
    <div class="banner">Audio is development Telugu speech until a native speaker records and reviews every line.</div>
    <h1>Spoken Telugu, listen first</h1>
    <p class="lead">This course teaches everyday spoken Telugu. Meaning comes from pictures and audio.</p>
    <div class="panel">
      <ul class="intro-list">
        <li>Listen first. English stays hidden until you try or tap Show English.</li>
        <li>English is a backup, not the lesson.</li>
        <li>Script Lab is optional. Speaking and listening lead.</li>
        <li>Slow audio is the default. Switch to Natural when you want a faster clip.</li>
      </ul>
      <div class="row" style="margin-top:16px">
        <button class="btn" id="beginCourse">Start with ear practice</button>
      </div>
    </div>
  `;
  document.getElementById("beginCourse").onclick = async () => {
    state.progress.seenIntro = true;
    await saveProgress();
    startWeek0();
  };
}

function renderHome() {
  if (!state.progress.seenIntro) {
    renderIntro();
    return;
  }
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
    <div class="panel certificate-mini" style="margin-top:16px">
      <div class="muted">Language age</div>
      <div class="stat">${languageAgeLabel()}</div>
      <p class="muted">${currentLanguageAge() ? currentLanguageAge().blurb : "Finish lesson 1 to earn your first mini certificate."}</p>
      ${
        earnedAges().length
          ? `<div class="cert-row">${earnedAges()
              .map((age) => `<span class="cert-pill">${age.label}</span>`)
              .join("")}</div>`
          : ""
      }
    </div>
    ${
      state.progress.week0Done
        ? ""
        : `<div class="panel" style="margin-top:16px">
            <h2>Week 0 ear practice</h2>
            <p class="muted">${
              state.progress.completedLessons.length
                ? "Optional ear practice for short vs long vowels and dental vs retroflex, in three voices."
                : "Hear short vs long vowels and dental vs retroflex, in three voices, before the first lesson."
            }</p>
            <button class="btn" id="startWeek0">Start ear practice</button>
          </div>`
    }
    <div class="panel" style="margin-top:16px">
      <h2>${lesson ? lesson.title : "Course complete"}</h2>
      <p class="muted">${lesson ? lesson.goal : "You finished the spoken path. Replay old lessons for fluency."}</p>
      ${due ? `<p>Due reviews are waiting. Finish those cards before a new lesson.</p>` : ""}
      <div class="row">
        ${lesson ? `<button class="btn" id="startToday">${due ? "Review first" : "Start today's session"}</button>` : ""}
        <button class="btn secondary" id="goReview">Review due cards</button>
        ${completedLessons().length ? `<button class="btn secondary" id="startFluency">Fluency replay</button>` : ""}
      </div>
    </div>
    <div class="panel" style="margin-top:16px">
      <h2>Progress backup</h2>
      <p class="muted">Export streak, cards, and certificates so a reinstall does not wipe them.</p>
      <div class="row">
        <button class="btn secondary" id="exportProgress">Export progress</button>
        <button class="btn secondary" id="importProgress">Import progress</button>
        <input id="importFile" type="file" accept="application/json" hidden />
      </div>
      ${feedbackHtml()}
    </div>
  `;
  document.getElementById("startWeek0")?.addEventListener("click", () => startWeek0());
  document.getElementById("startToday")?.addEventListener("click", () => {
    if (due) setView("review");
    else startLesson(lesson);
  });
  document.getElementById("goReview")?.addEventListener("click", () => setView("review"));
  document.getElementById("startFluency")?.addEventListener("click", () => {
    const replay = fluencyLesson();
    if (replay) startLesson(replay, { fluency: true });
  });
  document.getElementById("exportProgress")?.addEventListener("click", () => exportProgress());
  document.getElementById("importProgress")?.addEventListener("click", () => importProgress());
}

function renderWeek0() {
  const trial = state.week0Trials[state.week0Index];
  if (!trial) {
    stage.innerHTML = `
      <h1>Week 0 ear practice</h1>
      <div class="panel">
        <p>You finished the ear pack. Next, start today's lesson and listen before you look at English.</p>
        <button class="btn" id="week0Done">Go to Today</button>
      </div>
    `;
    document.getElementById("week0Done").onclick = () => setView("home");
    return;
  }
  stage.innerHTML = `
    <h1>Week 0 ear practice</h1>
    <p class="lead">${trial.title}. Two of three voices play in turn: Shruti, Mohan, and Kiran.</p>
    <div class="panel">
      <p>Are the two words the same or different?</p>
      <div class="row">
        <button class="btn" id="replayWeek0">Replay</button>
      </div>
      ${earChoiceButtons()}
      ${earFeedbackHtml()}
    </div>
  `;
  document.getElementById("replayWeek0").onclick = () => playWeek0();
  stage.querySelectorAll("[data-same]").forEach((btn) => {
    btn.onclick = async () => {
      if (state.earBusy) return;
      const guess = btn.dataset.same === "true";
      const ok = guess === trial.same;
      state.earPick = { same: guess, ok };
      if (ok) {
        state.earBusy = true;
        setFeedback("Heard it. Next pair.", "good");
        renderWeek0();
        await new Promise((resolve) => setTimeout(resolve, 550));
        state.week0Index += 1;
        clearEarPick();
        if (state.week0Index >= state.week0Trials.length) {
          state.progress.week0Done = true;
          await saveProgress();
        }
        setFeedback("");
        renderWeek0();
        if (state.week0Index < state.week0Trials.length) playWeek0();
      } else {
        setFeedback("Try again", "bad");
        renderWeek0();
      }
    };
  });
}

function renderCertificate() {
  const cert = state.certificate;
  if (!cert) {
    setView("home");
    return;
  }
  stage.innerHTML = `
    <div class="banner">Audio is development Telugu speech until a native speaker records and reviews every line.</div>
    <div class="certificate panel">
      <div class="cert-mark te">తె</div>
      <p class="muted">Mini certificate</p>
      <h1>${cert.newAge ? cert.age.label : "Lesson complete"}</h1>
      <p class="cert-age">Language age: ${cert.age ? cert.age.label : "Just starting"}</p>
      <p>${cert.newAge ? cert.age.blurb : `You finished ${cert.lessonTitle}.`}</p>
      <p class="muted">This is a course milestone for spoken Telugu.</p>
      <button class="btn" id="certContinue">Continue</button>
    </div>
  `;
  document.getElementById("certContinue").onclick = () => {
    state.certificate = null;
    setView("home");
  };
}

function renderPath() {
  stage.innerHTML = `<h1>Path</h1><p class="lead">Finish each lesson loop to unlock the next. The next unit stays locked until the can-do check passes. Finished lessons can be replayed for fluency.</p>
    <div class="panel certificate-mini" style="margin-bottom:16px">
      <div class="muted">Language age</div>
      <div class="stat">${languageAgeLabel()}</div>
      <p class="muted">${earnedAges().length ? earnedAges().map((age) => age.label).join(" · ") : "Certificates appear as you finish lessons."}</p>
    </div>`;
  state.course.units.forEach((unit) => {
    const wrap = document.createElement("section");
    wrap.className = "path-unit panel";
    const passed = state.progress.canDoPassed.includes(unit.id);
    wrap.innerHTML = `<h2>${unit.title}</h2><p class="muted">${unit.cando}</p><p class="muted">${passed ? "Can-do check passed." : "Can-do check still open."}</p>`;
    state.course.lessons.forEach((lesson, index) => {
      if (lesson.unitId !== unit.id) return;
      const done = state.progress.completedLessons.includes(lesson.id);
      const open = lessonUnlocked(lesson, index);
      const btn = document.createElement("button");
      btn.className = "lesson-link";
      btn.disabled = !open;
      btn.innerHTML = `<span>${lesson.title}${lesson.checkpoint ? " · check" : ""}</span><span>${done ? "Done" : open ? "Open" : "Locked"}</span>`;
      btn.addEventListener("click", () => startLesson(lesson, { fluency: done }));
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
      <div class="picture">${card.front === "picture" ? pic(card.image) : pic("sounds")}</div>
      ${card.front === "picture" ? `<p class="muted">Say or type the Telugu for this picture.</p>` : `<p class="muted">Listen, then recall the Telugu.</p>`}
      <div class="row" style="margin-top:12px">
        <button class="btn" id="playCard">Play</button>
        <button class="btn secondary" id="revealCard">Reveal</button>
      </div>
      <div class="row" style="margin-top:12px">
        <input id="reviewInput" type="text" placeholder="Type Telugu or romanization" />
        <button class="btn" id="checkReview">Check recall</button>
      </div>
      ${feedbackHtml()}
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
    setFeedback("English is showing now. Rate how well you recalled it.");
    renderReviewKeepBack(card);
  };
  document.getElementById("checkReview").onclick = () => {
    const value = document.getElementById("reviewInput").value;
    const ok = matchesAccept(value, [card.te, card.roman]);
    setFeedback(ok ? "Yes. Reveal the card and rate it." : "Not yet. Play again, then try the Telugu.", ok ? "good" : "bad");
    const input = value;
    renderReview();
    document.getElementById("reviewInput").value = input;
    if (ok) document.getElementById("cardBack").hidden = false;
  };
  stage.querySelectorAll("[data-rate]").forEach((btn) => {
    btn.onclick = async () => {
      state.progress.cards[card.id] = schedule(state.progress.cards[card.id], Number(btn.dataset.rate));
      setFeedback("");
      await saveProgress();
      renderReview();
    };
  });
  speak(card.te);
}

function renderReviewKeepBack(card) {
  renderReview();
  const back = document.getElementById("cardBack");
  if (back) back.hidden = false;
  const play = document.getElementById("playCard");
  if (play) play.onclick = () => speak(card.te);
}

function renderScript() {
  const pack = state.scriptLab.packs[state.scriptPack];
  const item = pack.items[state.scriptItem];
  stage.innerHTML = `
    <h1>Script Lab</h1>
    <p class="lead">Hear the sound, then type the romanization. The letter stays hidden until you try.</p>
    <div class="row" style="margin-bottom:12px">
      ${state.scriptLab.packs
        .map((p, i) => `<button class="btn ${i === state.scriptPack ? "" : "secondary"}" data-pack="${i}">${p.title}</button>`)
        .join("")}
    </div>
    <div class="panel">
      ${
        state.scriptRevealed
          ? `${showScript() ? `<div class="big-te te">${item.te}</div>` : ""}<div class="roman">${item.roman}</div>`
          : `<p class="muted">Listen first. The letter and romanization stay hidden.</p>`
      }
      <div class="row">
        <button class="btn" id="playLetter">Play</button>
        <button class="btn secondary" id="toggleChart">${state.showScriptChart ? "Hide chart" : "Show chart"}</button>
      </div>
      <div class="row" style="margin-top:16px">
        <input id="scriptInput" type="text" placeholder="Type the romanization" />
        <button class="btn" id="checkScript">Check</button>
      </div>
      ${feedbackHtml()}
    </div>
    ${
      state.showScriptChart
        ? `<div class="script-grid" style="margin-top:16px">
            ${pack.items
              .map(
                (it) =>
                  `<div class="letter">${showScript() ? `<div class="te">${it.te}</div>` : ""}${
                    showRoman() ? `<div class="muted">${it.roman}</div>` : ""
                  }</div>`
              )
              .join("")}
          </div>`
        : ""
    }
  `;
  document.getElementById("toggleChart").onclick = () => {
    state.showScriptChart = !state.showScriptChart;
    renderScript();
  };
  document.getElementById("playLetter").onclick = () => speak(item.te);
  document.getElementById("checkScript").onclick = () => {
    const value = document.getElementById("scriptInput").value;
    state.scriptTried = true;
    const ok = matchesAccept(value, [item.roman, item.te]);
    state.scriptRevealed = true;
    if (ok) {
      setFeedback("Yes. Next letter.", "good");
      state.scriptItem = (state.scriptItem + 1) % pack.items.length;
      state.scriptTried = false;
      state.scriptRevealed = false;
    } else {
      setFeedback("Not yet. The letter is showing now. Play again, then type a closer try.", "bad");
    }
    renderScript();
    if (!ok) document.getElementById("scriptInput").value = value;
  };
  stage.querySelectorAll("[data-pack]").forEach((btn) => {
    btn.onclick = () => {
      state.scriptPack = Number(btn.dataset.pack);
      state.scriptItem = 0;
      state.scriptTried = false;
      state.scriptRevealed = false;
      setFeedback("");
      renderScript();
      speak(pack.items[0].te);
    };
  });
}

function lessonChrome(inner) {
  const lesson = state.lesson;
  const steps = lessonSteps(lesson);
  stage.innerHTML = `
    <div class="banner">Audio is development Telugu speech until a native speaker records and reviews every line.</div>
    <div class="lesson-head">
      <div>
        <h1>${lesson.title}${state.fluency ? " · fluency" : ""}</h1>
        <p class="lead">${state.fluency ? "Replay a finished lesson. Listen and speak again." : lesson.goal}</p>
      </div>
      <button class="btn ghost" id="exitLesson">Back</button>
    </div>
    <div class="steps">
      ${steps.map((step, i) => `<span class="step-pill ${i === state.stepIndex ? "on" : ""}">${STEP_LABELS[step]}</span>`).join("")}
    </div>
    <div class="row" style="margin-top:12px">
      <button class="btn ${audioSlow() ? "" : "secondary"}" id="lessonSlow">Slow</button>
      <button class="btn ${audioSlow() ? "secondary" : ""}" id="lessonNatural">Natural</button>
    </div>
    <div class="panel" style="margin-top:16px">${inner}</div>
  `;
  document.getElementById("exitLesson").onclick = () => setView("path");
  document.getElementById("lessonSlow").onclick = () => {
    setPace(true);
    renderLesson();
  };
  document.getElementById("lessonNatural").onclick = () => {
    setPace(false);
    renderLesson();
  };
}

function glossBlock(line) {
  if (state.showGloss) return lineHtml(line, { gloss: true });
  return `${lineHtml(line, { gloss: false })}<div class="hidden-gloss"><p class="muted">Listen first. English stays hidden until you try or ask.</p></div>`;
}

function renderLesson() {
  const lesson = state.lesson;
  const step = currentStep();
  if (step === "ear") {
    const trial = lesson.ear.trials[state.earIndex];
    lessonChrome(`
      <h2>Ear warmup</h2>
      <p>${lesson.ear.prompt}</p>
      <p class="muted">Heard ${state.earIndex + 1} of ${lesson.ear.trials.length}. Two of three voices play in turn.</p>
      <div class="row">
        <button class="btn" id="replay">Replay</button>
      </div>
      ${earChoiceButtons()}
      ${earFeedbackHtml()}
    `);
    document.getElementById("replay").onclick = () => playCurrent();
    stage.querySelectorAll("[data-same]").forEach((btn) => {
      btn.onclick = async () => {
        if (state.earBusy) return;
        const guess = btn.dataset.same === "true";
        const ok = guess === trial.same;
        state.earPick = { same: guess, ok };
        if (ok) {
          state.earBusy = true;
          setFeedback("Heard it. Next sound.", "good");
          renderLesson();
          await new Promise((resolve) => setTimeout(resolve, 550));
          state.earIndex += 1;
          clearEarPick();
          if (state.earIndex >= lesson.ear.trials.length) advanceStep();
          else {
            setFeedback("");
            renderLesson();
            playCurrent();
          }
        } else {
          setFeedback("Try again", "bad");
          renderLesson();
        }
      };
    });
  } else if (step === "scene") {
    const q = lesson.scene.questions[state.sceneIndex];
    const line = sceneLineFor(lesson, q);
    lessonChrome(`
      <h2>Picture scene</h2>
      <p>${lesson.scene.intro}</p>
      <div class="picture">${pic(line.image || q?.answer || lesson.image)}</div>
      ${glossBlock(line)}
      <div class="row" style="margin:12px 0">
        <button class="btn" id="replay">Replay</button>
        <button class="btn secondary" id="showGloss">Show English</button>
      </div>
      <p class="muted">Tap the picture that matches the line you just heard.</p>
      <div class="choice-grid">
        ${(q ? q.choices : [])
          .map(
            (choice) =>
              `<button class="choice" data-choice="${choice}" aria-label="${choice}">${pic(choice)}</button>`
          )
          .join("")}
      </div>
      ${feedbackHtml()}
    `);
    document.getElementById("replay").onclick = () => playCurrent();
    document.getElementById("showGloss").onclick = () => {
      state.showGloss = true;
      setFeedback("English is a backup. Replay the Telugu after you read it.");
      renderLesson();
    };
    stage.querySelectorAll("[data-choice]").forEach((btn) => {
      btn.onclick = () => {
        if (!q) return;
        state.attempted = true;
        if (btn.dataset.choice === q.answer) {
          setFeedback("Yes. That picture matches the line.", "good");
          state.showGloss = true;
          state.sceneIndex += 1;
          if (state.sceneIndex >= lesson.scene.questions.length) {
            mineCards(lesson);
            advanceStep();
          } else {
            state.showGloss = false;
            renderLesson();
            playCurrent();
          }
        } else {
          state.showGloss = true;
          setFeedback("That picture does not match. Replay the line, then tap again.", "bad");
          renderLesson();
        }
      };
    });
  } else if (step === "pattern") {
    const item = lesson.pattern.items[Math.min(state.patternHeard, lesson.pattern.items.length - 1)];
    const heardEnough = state.patternHeard >= 2;
    lessonChrome(`
      <h2>Pattern notice</h2>
      <p class="te big-te">${lesson.pattern.frame}</p>
      ${showRoman() ? `<p class="roman">${lesson.pattern.roman}</p>` : ""}
      <div class="picture">${pic(item.image || lesson.image)}</div>
      ${lineHtml(item, { gloss: state.showGloss })}
      ${state.showTip || state.patternHeard >= lesson.pattern.items.length ? `<p>${lesson.pattern.tip}</p>` : `<p class="muted">Hear the frame a few times. The tip comes after. English stays hidden until you ask.</p>`}
      <div class="row">
        <button class="btn" id="replay">Replay</button>
        <button class="btn secondary" id="showGloss">Show English</button>
        <button class="btn" id="nextPattern">${state.showTip ? "Continue" : "Next example"}</button>
      </div>
      ${feedbackHtml()}
    `);
    document.getElementById("replay").onclick = () => playCurrent();
    document.getElementById("showGloss").onclick = () => {
      state.showGloss = true;
      setFeedback("English is a backup. Keep listening to the frame.");
      renderLesson();
    };
    document.getElementById("nextPattern").onclick = () => {
      state.attempted = true;
      state.patternHeard += 1;
      setFeedback(
        state.patternHeard >= lesson.pattern.items.length
          ? "Pattern step finished. Next you will say a line."
          : "Next example. Listen for the same frame.",
        "good"
      );
      if (state.patternHeard >= lesson.pattern.items.length) {
        if (!state.showTip) {
          state.showTip = true;
          setFeedback("Pattern tip. Read it, then continue.", "good");
          renderLesson();
          return;
        }
        advanceStep();
      } else {
        renderLesson();
        playCurrent();
      }
    };
  } else if (step === "speak") {
    const follow = lesson.speak.followUp;
    const inFollow = state.speakPhase === "follow" && follow;
    const model = inFollow ? follow.ask : lesson.speak.repeats[0];
    const accept = inFollow ? follow.accept : lesson.speak.accept;
    const prompt = inFollow ? follow.prompt : lesson.speak.prompt;
    lessonChrome(`
      <h2>${inFollow ? "Answer the question" : "Say it back"}</h2>
      <p>${prompt}</p>
      ${
        state.speakRevealed
          ? lineHtml(inFollow ? { ...model, en: follow.ask.en } : model, { gloss: state.showGloss })
          : `<p class="muted">Listen first. The model text stays hidden until you record or type a try.</p>`
      }
      <div class="row">
        <button class="btn" id="replay">${inFollow ? "Play question" : "Play model"}</button>
        <button class="btn secondary" id="recordBtn">Record</button>
        <button class="btn secondary" id="playMine" ${state.recorded ? "" : "disabled"}>Play mine</button>
        <button class="btn secondary" id="showModel">${state.speakRevealed ? "Hide model" : "Show model"}</button>
        <button class="btn secondary" id="showGloss">Show English</button>
      </div>
      <p class="muted">Record, play the model, then play yours. Typing is the fallback if the mic is blocked. The line has to match.</p>
      <div class="row">
        <input id="speakInput" type="text" placeholder="Type Telugu or romanization" />
        <button class="btn" id="checkSpeak">Check</button>
      </div>
      ${feedbackHtml()}
    `);
    document.getElementById("replay").onclick = () => playCurrent();
    document.getElementById("recordBtn").onclick = toggleRecord;
    document.getElementById("playMine").onclick = playMine;
    document.getElementById("showModel").onclick = () => {
      state.speakRevealed = !state.speakRevealed;
      renderLesson();
    };
    document.getElementById("showGloss").onclick = () => {
      state.showGloss = true;
      state.speakRevealed = true;
      renderLesson();
    };
    document.getElementById("checkSpeak").onclick = () => {
      const value = document.getElementById("speakInput").value;
      state.speakRevealed = true;
      if (!normalizeAnswer(value)) {
        setFeedback("Say the line, then type what you said so it can be checked.", "bad");
        renderLesson();
        return;
      }
      if (matchesAccept(value, accept)) {
        if (!inFollow && follow) {
          state.speakPhase = "follow";
          state.speakRevealed = false;
          state.showGloss = false;
          state.recorded = false;
          state.chunks = [];
          setFeedback("Good. Now answer the next question.", "good");
          renderLesson();
          playCurrent();
          return;
        }
        setFeedback("Understood. Speak step finished.", "good");
        advanceStep();
      } else {
        setFeedback("That does not match the line yet. Play the model, record again, then type a closer try.", "bad");
        renderLesson();
        document.getElementById("speakInput").value = value;
      }
    };
  } else if (step === "review") {
    if (!state.reviewQueue.length) {
      state.reviewQueue = lesson.cards.map((card) => ({ ...card }));
      state.reviewIndex = 0;
      state.reviewRevealed = false;
      state.reviewTried = false;
    }
    const card = state.reviewQueue[state.reviewIndex];
    if (!card) {
      advanceStep();
      return;
    }
    lessonChrome(`
      <h2>Recall review</h2>
      <p>Card ${state.reviewIndex + 1} of ${state.reviewQueue.length}. Hear Telugu or look at the picture, then recall. English stays on the back.</p>
      <div class="picture">${card.front === "picture" && card.image ? pic(card.image) : pic("sounds")}</div>
      <p class="muted">${card.front === "picture" ? "What is the Telugu for this picture?" : "Listen, then type the Telugu you heard."}</p>
      <div class="row">
        <button class="btn" id="replay">Play</button>
        <button class="btn secondary" id="revealCard">Reveal</button>
      </div>
      <div class="row" style="margin-top:12px">
        <input id="lessonReviewInput" type="text" placeholder="Type Telugu or romanization" />
        <button class="btn" id="checkLessonReview">Check</button>
      </div>
      ${state.reviewRevealed ? lineHtml(card, { gloss: true }) : `<p class="muted">Try first. Reveal only after an attempt.</p>`}
      ${feedbackHtml()}
      ${
        state.reviewRevealed
          ? `<div class="row" style="margin-top:12px">
              <button class="btn secondary" data-rate="1">Again</button>
              <button class="btn secondary" data-rate="2">Hard</button>
              <button class="btn" data-rate="3">Good</button>
              <button class="btn" data-rate="4">Easy</button>
            </div>`
          : ""
      }
    `);
    document.getElementById("replay").onclick = () => playCurrent();
    document.getElementById("revealCard").onclick = () => {
      if (!state.reviewTried) {
        setFeedback("Try a recall first, then reveal if you need the back.", "bad");
        renderLesson();
        return;
      }
      state.reviewRevealed = true;
      setFeedback("Back of the card. Rate the recall.");
      renderLesson();
    };
    document.getElementById("checkLessonReview").onclick = () => {
      const value = document.getElementById("lessonReviewInput").value;
      state.reviewTried = true;
      const ok = matchesAccept(value, [card.te, card.roman]);
      state.reviewRevealed = true;
      setFeedback(ok ? "Recalled. Rate the card." : "Not yet. Look at the back, then rate Again or Hard.", ok ? "good" : "bad");
      renderLesson();
    };
    stage.querySelectorAll("[data-rate]").forEach((btn) => {
      btn.onclick = async () => {
        if (state.progress.cards[card.id]) {
          state.progress.cards[card.id] = schedule(state.progress.cards[card.id], Number(btn.dataset.rate));
          await saveProgress();
        }
        state.reviewIndex += 1;
        state.reviewRevealed = false;
        state.reviewTried = false;
        setFeedback("");
        if (state.reviewIndex >= state.reviewQueue.length) advanceStep();
        else {
          renderLesson();
          playCurrent();
        }
      };
    });
  } else if (step === "story") {
    lessonChrome(`
      <h2>Mini story</h2>
      <p>Listen for meaning. This recycles easier language.</p>
      ${lesson.story.lines
        .map(
          (line) =>
            `<div class="panel" style="margin:8px 0"><div class="picture">${pic(line.image || lesson.image)}</div>${
              state.showGloss ? lineHtml(line, { gloss: true }) : glossBlock(line)
            }</div>`
        )
        .join("")}
      <div class="row">
        <button class="btn" id="replay">Play story</button>
        <button class="btn secondary" id="showGloss">Show English</button>
        <button class="btn" id="triedStory">I followed the story</button>
        ${lesson.cando ? "" : `<button class="btn" id="finishLesson">Finish lesson</button>`}
        ${lesson.cando ? `<button class="btn" id="toCando">Start can-do check</button>` : ""}
      </div>
      ${feedbackHtml()}
    `);
    document.getElementById("replay").onclick = () => playCurrent();
    document.getElementById("showGloss").onclick = () => {
      state.showGloss = true;
      setFeedback("English is a backup. Play the story again after you read it.");
      renderLesson();
    };
    document.getElementById("triedStory").onclick = () => {
      state.attempted = true;
      state.showGloss = true;
      setFeedback(
        lesson.cando ? "Story attempt saved. You can start the unit check." : "Story attempt saved. You can finish the lesson.",
        "good"
      );
      renderLesson();
    };
    document.getElementById("finishLesson")?.addEventListener("click", () => {
      if (!state.attempted && !state.showGloss) {
        setFeedback("Listen, then tap I followed the story or Show English.", "bad");
        renderLesson();
        return;
      }
      completeLesson();
    });
    document.getElementById("toCando")?.addEventListener("click", () => {
      if (!state.attempted && !state.showGloss) {
        setFeedback("Listen to the story first, then start the can-do check.", "bad");
        renderLesson();
        return;
      }
      advanceStep();
    });
  } else if (step === "cando") {
    const check = lesson.cando;
    if (state.candoPhase === "listen") {
      lessonChrome(`
        <h2>Can-do check</h2>
        <p>Listen to the clip, then answer. English choices are only for this check.</p>
        <div class="row">
          <button class="btn" id="replay">Play check clip</button>
        </div>
        <div class="choice-grid" style="margin-top:16px">
          ${check.listenChoices.map((choice) => `<button class="choice" data-cando="${choice}">${choice}</button>`).join("")}
        </div>
        ${feedbackHtml()}
      `);
      document.getElementById("replay").onclick = () => playCurrent();
      stage.querySelectorAll("[data-cando]").forEach((btn) => {
        btn.onclick = () => {
          const picked = btn.dataset.cando;
          if (canDoListenOk(check, picked)) {
            state.candoPhase = "speak";
            setFeedback("You understood the clip. Now say the can-do lines.", "good");
            renderLesson();
          } else {
            setFeedback("Not that one. Play the clip again and listen for the meaning.", "bad");
            renderLesson();
          }
        };
      });
    } else {
      lessonChrome(`
        <h2>Can-do speaking</h2>
        <p>${check.speakPrompt}</p>
        <div class="row">
          <button class="btn" id="replay">Play check clip</button>
          <button class="btn secondary" id="recordBtn">Record</button>
          <button class="btn secondary" id="playMine" ${state.recorded ? "" : "disabled"}>Play mine</button>
        </div>
        <p class="muted">Record and compare, then type the lines you said. The unit counts as done after this check.</p>
        <div class="row">
          <input id="candoInput" type="text" placeholder="Type the lines you said" />
          <button class="btn" id="checkCando">Check speaking</button>
        </div>
        ${feedbackHtml()}
      `);
      document.getElementById("replay").onclick = () => playCurrent();
      document.getElementById("recordBtn").onclick = toggleRecord;
      document.getElementById("playMine").onclick = playMine;
      document.getElementById("checkCando").onclick = () => {
        const value = document.getElementById("candoInput").value;
        const groups = check.speakAccept || [lesson.speak.accept];
        if (matchesCanDoSpeak(value, groups)) {
          setFeedback("Can-do check passed.", "good");
          completeLesson();
        } else {
          setFeedback("Say each required line, then type them so the check can match.", "bad");
          renderLesson();
          document.getElementById("candoInput").value = value;
        }
      };
    }
  }
}

function mineCards(lesson) {
  if (dueCards().length) {
    setFeedback("Due reviews are waiting, so no new cards were added.");
    return;
  }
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
  setFeedback("");
  state.showGloss = false;
  state.attempted = false;
  state.speakRevealed = false;
  state.speakPhase = "repeat";
  state.stepIndex += 1;
  if (state.stepIndex >= lessonSteps(state.lesson).length) {
    completeLesson();
    return;
  }
  if (currentStep() === "review") {
    state.reviewQueue = state.lesson.cards.map((card) => ({ ...card }));
    state.reviewIndex = 0;
    state.reviewRevealed = false;
    state.reviewTried = false;
  }
  renderLesson();
  playCurrent();
}

async function completeLesson() {
  const lesson = state.lesson;
  const id = lesson.id;
  if (state.fluency) {
    const today = todayStamp();
    if (state.progress.lastSessionDate !== today) {
      state.progress.streak = state.progress.lastSessionDate === yesterdayStamp() ? state.progress.streak + 1 : 1;
      state.progress.lastSessionDate = today;
    }
    await saveProgress();
    state.lesson = null;
    state.fluency = false;
    setView("home");
    setFeedback("Fluency replay finished.", "good");
    render();
    return;
  }
  if (lesson.cando && !state.progress.canDoPassed.includes(lesson.unitId)) {
    state.progress.canDoPassed.push(lesson.unitId);
  }
  if (!state.progress.completedLessons.includes(id)) state.progress.completedLessons.push(id);
  const today = todayStamp();
  if (state.progress.lastSessionDate !== today) {
    state.progress.streak = state.progress.lastSessionDate === yesterdayStamp() ? state.progress.streak + 1 : 1;
    state.progress.lastSessionDate = today;
  }
  const milestone = LANGUAGE_AGES.find((age) => age.afterLesson === id);
  const newAge = Boolean(milestone && !state.progress.certificates.includes(milestone.id));
  if (newAge) state.progress.certificates.push(milestone.id);
  await saveProgress();
  state.certificate = {
    lessonTitle: lesson.title,
    age: milestone || currentLanguageAge(),
    newAge,
  };
  state.lesson = null;
  state.view = "certificate";
  document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.remove("active"));
  render();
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
    state.micStream = stream;
    state.recorder = new MediaRecorder(stream);
    state.recorder.ondataavailable = (e) => state.chunks.push(e.data);
    state.recorder.onstop = () => {
      state.micStream?.getTracks().forEach((track) => track.stop());
      state.micStream = null;
      state.recorded = true;
      state.speakRevealed = true;
      const playMineBtn = document.getElementById("playMine");
      if (playMineBtn) playMineBtn.disabled = false;
      setFeedback("Recording saved. Play the model, then play yours, then type the line.", "good");
      renderLesson();
    };
    state.recorder.start();
    btn.textContent = "Stop";
  } catch {
    setFeedback("Mic unavailable. Type the line instead.", "bad");
    renderLesson();
  }
}

function playMine() {
  if (!state.chunks.length) return;
  const blob = new Blob(state.chunks, { type: "audio/webm" });
  new Audio(URL.createObjectURL(blob)).play();
}

async function exportProgress() {
  const payload = JSON.stringify(state.progress, null, 2);
  if (window.teluguPC?.exportProgress) {
    const saved = await window.teluguPC.exportProgress(payload);
    setFeedback(saved ? "Progress exported." : "Export cancelled.");
    render();
    return;
  }
  const blob = new Blob([payload], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "telugu-pc-progress.json";
  link.click();
  URL.revokeObjectURL(link.href);
  setFeedback("Progress exported.", "good");
  render();
}

async function importProgress() {
  if (window.teluguPC?.importProgress) {
    const raw = await window.teluguPC.importProgress();
    if (!raw) {
      setFeedback("Import cancelled.");
      render();
      return;
    }
    applyImportedProgress(raw);
    return;
  }
  const input = document.getElementById("importFile");
  input.onchange = async () => {
    const file = input.files?.[0];
    if (!file) return;
    applyImportedProgress(await file.text());
  };
  input.click();
}

async function applyImportedProgress(raw) {
  try {
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    state.progress = migrateProgress(parsed);
    romanToggle.checked = state.progress.romanization !== false;
    scriptToggle.checked = state.progress.script !== false;
    setPace(state.progress.audioSlow !== false);
    await saveProgress();
    setFeedback("Progress imported.", "good");
    render();
  } catch {
    setFeedback("That file is not a Telugu for PC progress backup.", "bad");
    render();
  }
}

function render() {
  if (state.view === "home") renderHome();
  else if (state.view === "path") renderPath();
  else if (state.view === "review") renderReview();
  else if (state.view === "script") renderScript();
  else if (state.view === "week0") renderWeek0();
  else if (state.view === "lesson") renderLesson();
  else if (state.view === "certificate") renderCertificate();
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
paceSlow.addEventListener("click", () => setPace(true));
paceNatural.addEventListener("click", () => setPace(false));
document.addEventListener("keydown", (event) => {
  const typing = event.target && ["INPUT", "TEXTAREA"].includes(event.target.tagName);
  if (event.code === "Space" && !typing && (state.view === "lesson" || state.view === "week0" || state.view === "script")) {
    event.preventDefault();
    if (state.view === "week0") playWeek0();
    else if (state.view === "script") {
      const pack = state.scriptLab.packs[state.scriptPack];
      speak(pack.items[state.scriptItem].te);
    } else playCurrent();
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
  await saveProgress();
  romanToggle.checked = state.progress.romanization !== false;
  scriptToggle.checked = state.progress.script !== false;
  setPace(state.progress.audioSlow !== false);
  render();
})();
