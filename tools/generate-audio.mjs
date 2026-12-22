import { createHash } from "node:crypto";
import { createWriteStream, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const audioDir = join(root, "content", "audio");
mkdirSync(audioDir, { recursive: true });

const voices = {
  shruti: { name: "te-IN-ShrutiNeural" },
  mohan: { name: "te-IN-MohanNeural" },
  kiran: { name: "te-IN-ShrutiNeural", pitch: "-22Hz" },
};

function collectTexts() {
  const course = JSON.parse(readFileSync(join(root, "content", "course.json"), "utf8"));
  const scriptLab = JSON.parse(readFileSync(join(root, "content", "script-lab.json"), "utf8"));
  const ear = JSON.parse(readFileSync(join(root, "content", "ear-training.json"), "utf8"));
  const texts = new Set();
  const add = (value) => {
    if (value && String(value).trim()) texts.add(String(value).trim());
  };
  for (const lesson of course.lessons) {
    for (const trial of lesson.ear.trials) {
      add(trial.a);
      add(trial.b);
    }
    for (const line of lesson.scene.lines) add(line.te);
    for (const q of lesson.scene.questions) add(q.say);
    for (const item of lesson.pattern.items) add(item.te);
    for (const item of lesson.speak.repeats) add(item.te);
    if (lesson.speak.followUp?.ask) add(lesson.speak.followUp.ask.te);
    for (const card of lesson.cards) add(card.te);
    for (const line of lesson.story.lines) add(line.te);
    if (lesson.cando?.listen) add(lesson.cando.listen);
  }
  for (const pack of scriptLab.packs) {
    for (const item of pack.items) add(item.te);
  }
  for (const contrast of ear.contrasts) {
    for (const pair of contrast.pairs) {
      add(pair.a);
      add(pair.b);
    }
  }
  return [...texts];
}

function fileName(voice, pace, text) {
  const safe = createHash("sha1").update(text, "utf8").digest("hex").slice(0, 16);
  return `${voice}_${pace}_${safe}.mp3`;
}

async function synthToFile(tts, text, outPath, rate, pitch) {
  const { audioStream } = tts.toStream(text, { rate, pitch: pitch || "+0Hz" });
  await new Promise((resolve, reject) => {
    const file = createWriteStream(outPath);
    audioStream.pipe(file);
    audioStream.on("error", reject);
    file.on("finish", resolve);
    file.on("error", reject);
  });
}

const texts = collectTexts();
const index = {};
const tts = new MsEdgeTTS();

for (const [voiceKey, voice] of Object.entries(voices)) {
  await tts.setMetadata(voice.name, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  for (const text of texts) {
    for (const pace of ["slow", "natural"]) {
      const name = fileName(voiceKey, pace, text);
      const outPath = join(audioDir, name);
      const key = `${voiceKey}|${pace}|${text}`;
      index[key] = name;
      if (existsSync(outPath) && readFileSync(outPath).length > 0) continue;
      const rate = pace === "slow" ? 0.78 : 1;
      process.stdout.write(`${voiceKey} ${pace} ${text}\n`);
      try {
        await synthToFile(tts, text, outPath, rate, voice.pitch);
      } catch (error) {
        console.error("Failed", key, error.message);
        delete index[key];
      }
    }
  }
}

tts.close();
writeFileSync(join(audioDir, "index.json"), JSON.stringify(index, null, 2), "utf8");
writeFileSync(
  join(root, "content", "audio", "REVIEW_STATUS.md"),
  `# Audio pack status

This pack uses Microsoft neural voices as development audio: Shruti, Mohan, and a pitched Shruti timbre labeled Kiran. Microsoft currently ships only two Telugu neural voices, so Kiran is a development third voice for ear training.

It is **not** a native recording session. Every line remains \`pending-native-review\`.

Do not ship lessons as final until a native Standard Telugu speaker:

1. Checks each transcript for meaning and register
2. Records slow and natural takes, preferably with a third speaker for ear training
3. Marks the line approved in the review sheet
`,
  "utf8"
);
console.log(`Indexed ${Object.keys(index).length} clips for ${texts.length} lines`);
