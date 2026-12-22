import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { moreUnits, MORE_FOLLOW_UPS } from "./more-units.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const L = (te, roman, en, image = "") => ({ te, roman, en, image });

function lesson(partial) {
  return {
    reviewStatus: "pending-native-review",
    ...partial,
  };
}

const lessons = [
  lesson({
    id: "l01",
    unitId: "u1",
    title: "Hear the vowels",
    goal: "Tell short and long vowels apart, and name this and that.",
    image: "vowels",
    ear: {
      contrast: "short-long-vowel",
      prompt: "Listen. Are the two words the same or different?",
      trials: [
        { a: "కల", b: "కాలు", same: false, hint: "kala / kaalu" },
        { a: "పులి", b: "పులి", same: true, hint: "puli / puli" },
        { a: "పులి", b: "పూలు", same: false, hint: "puli / puulu" },
        { a: "ఇది", b: "ఇది", same: true, hint: "idi / idi" },
      ],
    },
    scene: {
      intro: "Look at the picture. Listen first. English stays hidden until you try.",
      lines: [
        L("ఇది నీళ్ళు.", "idi niillu.", "This is water.", "water"),
        L("అది అన్నం.", "adi annam.", "That is rice.", "rice"),
        L("ఇది కాఫీ.", "idi kaafii.", "This is coffee.", "coffee"),
      ],
      questions: [
        { say: "ఇది నీళ్ళు.", answer: "water", choices: ["water", "rice", "coffee"] },
        { say: "అది అన్నం.", answer: "rice", choices: ["coffee", "rice", "water"] },
      ],
    },
    pattern: {
      frame: "ఇది ___",
      roman: "idi ___",
      tip: "ఇది means this. The thing comes after it.",
      items: [
        L("ఇది నీళ్ళు.", "idi niillu.", "This is water.", "water"),
        L("ఇది అన్నం.", "idi annam.", "This is rice.", "rice"),
        L("ఇది కాఫీ.", "idi kaafii.", "This is coffee.", "coffee"),
      ],
    },
    speak: {
      repeats: [L("ఇది నీళ్ళు.", "idi niillu.", "This is water.")],
      prompt: "Say: This is water.",
      accept: ["idi niillu", "idi nillu", "ఇది నీళ్ళు", "ఇది నీళ్లు"],
    },
    cards: [
      { id: "c-idi", front: "audio", ...L("ఇది", "idi", "this") },
      { id: "c-adi", front: "audio", ...L("అది", "adi", "that") },
      { id: "c-niillu", front: "picture", ...L("నీళ్ళు", "niillu", "water", "water") },
    ],
    story: {
      lines: [
        L("ఇది నీళ్ళు.", "idi niillu.", "This is water.", "water"),
        L("అది కాఫీ.", "adi kaafii.", "That is coffee.", "coffee"),
      ],
    },
  }),
  lesson({
    id: "l02",
    unitId: "u1",
    title: "Teeth and tongue",
    goal: "Hear dental t and retroflex T as different sounds.",
    image: "sounds",
    ear: {
      contrast: "dental-retroflex",
      prompt: "Listen. Same word or different?",
      trials: [
        { a: "పాత", b: "పాట", same: false, hint: "paata old / paaTa song" },
        { a: "పాట", b: "పాట", same: true, hint: "paaTa / paaTa" },
        { a: "పాత", b: "పాత", same: true, hint: "paata / paata" },
        { a: "పాట", b: "పాత", same: false, hint: "paaTa / paata" },
      ],
    },
    scene: {
      intro: "Old cloth vs a song. Watch the picture, then listen.",
      lines: [
        L("ఇది పాత చొక్కా.", "idi paata cokkaa.", "This is an old shirt.", "shirt"),
        L("అది పాట.", "adi paaTa.", "That is a song.", "song"),
        L("ఇది గుడి.", "idi guDi.", "This is a temple.", "temple"),
      ],
      questions: [
        { say: "అది పాట.", answer: "song", choices: ["shirt", "song", "temple"] },
        { say: "ఇది పాత చొక్కా.", answer: "shirt", choices: ["song", "shirt", "water"] },
      ],
    },
    pattern: {
      frame: "ఇది ___",
      roman: "idi ___",
      tip: "పాత uses dental త. పాట uses retroflex ట. The tongue position changes the word.",
      items: [
        L("ఇది పాత చొక్కా.", "idi paata cokkaa.", "This is an old shirt.", "shirt"),
        L("ఇది పాట.", "idi paaTa.", "This is a song.", "song"),
        L("ఇది గుడి.", "idi guDi.", "This is a temple.", "temple"),
      ],
    },
    speak: {
      repeats: [L("ఇది పాట.", "idi paaTa.", "This is a song."), L("ఇది పాత చొక్కా.", "idi paata cokkaa.", "This is an old shirt.")],
      prompt: "Say: This is a song.",
      accept: ["idi paaTa", "idi paaṭa", "ఇది పాట"],
    },
    cards: [
      { id: "c-paata", front: "audio", ...L("పాత", "paata", "old") },
      { id: "c-paaTa", front: "picture", ...L("పాట", "paaTa", "song", "song") },
      { id: "c-guDi", front: "picture", ...L("గుడి", "guDi", "temple", "temple") },
    ],
    story: {
      lines: [
        L("ఇది పాత చొక్కా.", "idi paata cokkaa.", "This is an old shirt.", "shirt"),
        L("అది పాట.", "adi paaTa.", "That is a song.", "song"),
      ],
    },
  }),
  lesson({
    id: "l03",
    unitId: "u1",
    title: "Greetings",
    goal: "Greet someone politely and say you are well.",
    image: "greet",
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [
        { a: "కల", b: "కాలు", same: false, hint: "kala / kaalu" },
        { a: "నమస్కారం", b: "నమస్కారం", same: true, hint: "namaskaaram" },
      ],
    },
    scene: {
      intro: "Two people meet. Listen to the greeting before you read.",
      lines: [
        L("నమస్కారం.", "namaskaaram.", "Hello.", "greet"),
        L("ఎలా ఉన్నారు?", "elaa unnaaru?", "How are you?", "greet"),
        L("బాగున్నాను.", "baagunnaanu.", "I am well.", "greet"),
      ],
      questions: [
        { say: "నమస్కారం.", answer: "hello", choices: ["hello", "water", "song"] },
        { say: "బాగున్నాను.", answer: "well", choices: ["well", "coffee", "temple"] },
      ],
    },
    pattern: {
      frame: "___ ఉన్నారు?",
      roman: "___ unnaaru?",
      tip: "ఉన్నారు is the polite are-you / are-they form.",
      items: [
        L("ఎలా ఉన్నారు?", "elaa unnaaru?", "How are you?", "greet"),
        L("మీరు బాగున్నారా?", "meeru baagunnaaraa?", "Are you well?", "greet"),
      ],
    },
    speak: {
      repeats: [L("నమస్కారం.", "namaskaaram.", "Hello."), L("బాగున్నాను.", "baagunnaanu.", "I am well.")],
      prompt: "Someone asks ఎలా ఉన్నారు? Answer that you are well.",
      accept: ["baagunnaanu", "bagunnanu", "బాగున్నాను"],
    },
    cards: [
      { id: "c-namaskaaram", front: "audio", ...L("నమస్కారం", "namaskaaram", "hello") },
      { id: "c-elaa", front: "audio", ...L("ఎలా ఉన్నారు?", "elaa unnaaru?", "how are you?") },
      { id: "c-baagu", front: "audio", ...L("బాగున్నాను", "baagunnaanu", "I am well") },
    ],
    story: {
      lines: [
        L("నమస్కారం.", "namaskaaram.", "Hello.", "greet"),
        L("ఎలా ఉన్నారు?", "elaa unnaaru?", "How are you?", "greet"),
        L("బాగున్నాను.", "baagunnaanu.", "I am well.", "greet"),
      ],
    },
  }),
  lesson({
    id: "l04",
    unitId: "u1",
    title: "Yes, no, I don't understand",
    goal: "Say yes, no, and ask someone to speak slowly.",
    image: "talk",
    ear: {
      contrast: "dental-retroflex",
      prompt: "Same or different?",
      trials: [
        { a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" },
        { a: "కాదు", b: "కాదు", same: true, hint: "kaadu" },
      ],
    },
    scene: {
      intro: "A short repair kit for real talk.",
      lines: [
        L("అవును.", "avunu.", "Yes.", "yes"),
        L("కాదు.", "kaadu.", "No.", "no"),
        L("అర్థం కాలేదు.", "artham kaaledu.", "I did not understand.", "confused"),
        L("కొంచెం మెల్లగా చెప్పండి.", "koncem mellagaa ceppanDi.", "Please say it a little slowly.", "slow"),
      ],
      questions: [
        { say: "అవును.", answer: "yes", choices: ["yes", "no", "hello"] },
        { say: "అర్థం కాలేదు.", answer: "confused", choices: ["well", "confused", "water"] },
      ],
    },
    pattern: {
      frame: "___ కాలేదు",
      roman: "___ kaaledu",
      tip: "కాలేదు means it did not happen. అర్థం కాలేదు = I did not understand.",
      items: [
        L("అర్థం కాలేదు.", "artham kaaledu.", "I did not understand.", "confused"),
        L("నాకు తెలుగు రాదు.", "naaku telugu raadu.", "I do not know Telugu.", "talk"),
      ],
    },
    speak: {
      repeats: [L("అర్థం కాలేదు.", "artham kaaledu.", "I did not understand.")],
      prompt: "Say that you did not understand.",
      accept: ["artham kaaledu", "ardham kaaledu", "అర్థం కాలేదు"],
    },
    cards: [
      { id: "c-avunu", front: "audio", ...L("అవును", "avunu", "yes") },
      { id: "c-kaadu", front: "audio", ...L("కాదు", "kaadu", "no") },
      { id: "c-artham", front: "audio", ...L("అర్థం కాలేదు", "artham kaaledu", "I did not understand") },
    ],
    story: {
      lines: [
        L("నమస్కారం.", "namaskaaram.", "Hello.", "greet"),
        L("అర్థం కాలేదు.", "artham kaaledu.", "I did not understand.", "confused"),
        L("కొంచెం మెల్లగా చెప్పండి.", "koncem mellagaa ceppanDi.", "Please say it slowly.", "slow"),
      ],
    },
  }),
  lesson({
    id: "l05",
    unitId: "u1",
    title: "Numbers and food",
    goal: "Count to five and ask for water, rice, or coffee.",
    image: "food",
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [
        { a: "పులి", b: "పూలు", same: false, hint: "puli / puulu" },
        { a: "కాఫీ", b: "కాఫీ", same: true, hint: "kaafii" },
      ],
    },
    scene: {
      intro: "A table with food. Listen, then tap what you heard.",
      lines: [
        L("ఒకటి, రెండు, మూడు.", "okaTi, renDu, muuDu.", "One, two, three.", "numbers"),
        L("నాలుగు, ఐదు.", "naalugu, aidu.", "Four, five.", "numbers"),
        L("నాకు నీళ్ళు కావాలి.", "naaku niillu kaavaali.", "I want water.", "water"),
        L("నాకు అన్నం కావాలి.", "naaku annam kaavaali.", "I want rice.", "rice"),
        L("నాకు కాఫీ కావాలి.", "naaku kaafii kaavaali.", "I want coffee.", "coffee"),
      ],
      questions: [
        { say: "నాకు నీళ్ళు కావాలి.", answer: "water", choices: ["water", "rice", "coffee"] },
        { say: "నాకు కాఫీ కావాలి.", answer: "coffee", choices: ["rice", "coffee", "shirt"] },
        { say: "నాలుగు, ఐదు.", answer: "numbers", choices: ["numbers", "water", "rice"] },
      ],
    },
    pattern: {
      frame: "నాకు ___ కావాలి",
      roman: "naaku ___ kaavaali",
      tip: "నాకు = to me. కావాలి = is wanted. The thing sits in the middle.",
      items: [
        L("నాకు నీళ్ళు కావాలి.", "naaku niillu kaavaali.", "I want water.", "water"),
        L("నాకు అన్నం కావాలి.", "naaku annam kaavaali.", "I want rice.", "rice"),
        L("నాకు కాఫీ కావాలి.", "naaku kaafii kaavaali.", "I want coffee.", "coffee"),
      ],
    },
    speak: {
      repeats: [L("నాకు నీళ్ళు కావాలి.", "naaku niillu kaavaali.", "I want water.")],
      prompt: "Say that you want water.",
      accept: ["naaku niillu kaavaali", "naku nillu kavali", "నాకు నీళ్ళు కావాలి"],
    },
    cards: [
      { id: "c-okaTi", front: "audio", ...L("ఒకటి", "okaTi", "one") },
      { id: "c-aidu", front: "audio", ...L("ఐదు", "aidu", "five") },
      { id: "c-annam", front: "picture", ...L("అన్నం", "annam", "rice", "rice") },
      { id: "c-kaafii", front: "picture", ...L("కాఫీ", "kaafii", "coffee", "coffee") },
      { id: "c-kaavaali", front: "audio", ...L("నాకు నీళ్ళు కావాలి", "naaku niillu kaavaali", "I want water") },
    ],
    story: {
      lines: [
        L("నమస్కారం.", "namaskaaram.", "Hello.", "greet"),
        L("నాకు కాఫీ కావాలి.", "naaku kaafii kaavaali.", "I want coffee.", "coffee"),
        L("నాకు నీళ్ళు కావాలి.", "naaku niillu kaavaali.", "I want water.", "water"),
      ],
    },
  }),
  lesson({
    id: "l06",
    unitId: "u1",
    title: "Please do this",
    goal: "Make polite requests with చేయండి and everyday imperatives.",
    image: "request",
    ear: {
      contrast: "dental-retroflex",
      prompt: "Same or different?",
      trials: [
        { a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" },
        { a: "రండి", b: "రండి", same: true, hint: "ranDi" },
      ],
    },
    scene: {
      intro: "Polite requests you can use on day one.",
      lines: [
        L("వెయిట్ చేయండి.", "wait cheeyanDi.", "Please wait.", "wait"),
        L("రండి.", "ranDi.", "Please come.", "come"),
        L("కూర్చోండి.", "kuurconDi.", "Please sit.", "sit"),
        L("చెప్పండి.", "ceppanDi.", "Please tell / go ahead.", "talk"),
      ],
      questions: [
        { say: "కూర్చోండి.", answer: "sit", choices: ["sit", "come", "wait"] },
        { say: "వెయిట్ చేయండి.", answer: "wait", choices: ["wait", "water", "hello"] },
      ],
    },
    pattern: {
      frame: "___ చేయండి",
      roman: "___ cheeyanDi",
      tip: "చేయండి means please do. It attaches to many English verbs in spoken Telugu.",
      items: [
        L("వెయిట్ చేయండి.", "wait cheeyanDi.", "Please wait.", "wait"),
        L("కాల్ చేయండి.", "call cheeyanDi.", "Please call.", "phone"),
        L("కొంచెం వెయిట్ చేయండి.", "koncem wait cheeyanDi.", "Please wait a little.", "wait"),
      ],
    },
    speak: {
      repeats: [L("కొంచెం వెయిట్ చేయండి.", "koncem wait cheeyanDi.", "Please wait a little.")],
      prompt: "Ask someone to please wait a little.",
      accept: ["koncem wait cheeyandi", "koncham wait cheyandi", "కొంచెం వెయిట్ చేయండి"],
    },
    cards: [
      { id: "c-cheyandi", front: "audio", ...L("చేయండి", "cheeyanDi", "please do") },
      { id: "c-randi", front: "picture", ...L("రండి", "ranDi", "please come", "come") },
      { id: "c-sit", front: "picture", ...L("కూర్చోండి", "kuurconDi", "please sit", "sit") },
    ],
    story: {
      lines: [
        L("నమస్కారం. రండి.", "namaskaaram. ranDi.", "Hello. Please come.", "come"),
        L("కూర్చోండి.", "kuurconDi.", "Please sit.", "sit"),
        L("నాకు కాఫీ కావాలి.", "naaku kaafii kaavaali.", "I want coffee.", "coffee"),
      ],
    },
  }),
  lesson({
    id: "l07",
    unitId: "u1",
    title: "Tea stall check",
    goal: "Greet, ask for water, and repair the conversation.",
    image: "stall",
    checkpoint: true,
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [
        { a: "కల", b: "కాలు", same: false, hint: "kala / kaalu" },
        { a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" },
      ],
    },
    scene: {
      intro: "You are at a tea stall. Follow the scene.",
      lines: [
        L("నమస్కారం.", "namaskaaram.", "Hello.", "greet"),
        L("నాకు నీళ్ళు కావాలి.", "naaku niillu kaavaali.", "I want water.", "water"),
        L("అర్థం కాలేదు. కొంచెం మెల్లగా చెప్పండి.", "artham kaaledu. koncem mellagaa ceppanDi.", "I did not understand. Please speak slowly.", "slow"),
      ],
      questions: [
        { say: "నాకు నీళ్ళు కావాలి.", answer: "water", choices: ["water", "song", "temple"] },
        { say: "నమస్కారం.", answer: "hello", choices: ["hello", "sit", "rice"] },
      ],
    },
    pattern: {
      frame: "నాకు ___ కావాలి",
      roman: "naaku ___ kaavaali",
      tip: "Keep the same want-frame. Only the thing changes.",
      items: [
        L("నాకు నీళ్ళు కావాలి.", "naaku niillu kaavaali.", "I want water.", "water"),
        L("నాకు టీ కావాలి.", "naaku Tii kaavaali.", "I want tea.", "tea"),
      ],
    },
    speak: {
      repeats: [L("నమస్కారం. నాకు నీళ్ళు కావాలి.", "namaskaaram. naaku niillu kaavaali.", "Hello. I want water.")],
      prompt: "Greet, then ask for water.",
      accept: ["namaskaaram", "naaku niillu kaavaali", "నమస్కారం", "నాకు నీళ్ళు కావాలి"],
    },
    cards: [
      { id: "c-tii", front: "picture", ...L("టీ", "Tii", "tea", "tea") },
      { id: "c-slow", front: "audio", ...L("కొంచెం మెల్లగా చెప్పండి", "koncem mellagaa ceppanDi", "please speak slowly") },
    ],
    story: {
      lines: [
        L("నమస్కారం. రండి. కూర్చోండి.", "namaskaaram. ranDi. kuurconDi.", "Hello. Come. Sit.", "stall"),
        L("నాకు టీ కావాలి.", "naaku Tii kaavaali.", "I want tea.", "tea"),
        L("నాకు నీళ్ళు కావాలి.", "naaku niillu kaavaali.", "I want water.", "water"),
      ],
    },
    cando: {
      listen: "నమస్కారం. నాకు నీళ్ళు కావాలి. అర్థం కాలేదు.",
      listenAnswer: "water",
      listenChoices: ["asks for water", "asks for a song", "says goodbye"],
      speakPrompt: "Say hello, ask for water, and say you did not understand.",
      speakAccept: [
        ["namaskaaram", "namaskaram", "నమస్కారం"],
        ["naaku niillu kaavaali", "naku nillu kavali", "నాకు నీళ్ళు కావాలి", "నాకు నీళ్లు కావాలి"],
        ["artham kaaledu", "artham kaledu", "అర్థం కాలేదు"],
      ],
    },
  }),
  lesson({
    id: "l08",
    unitId: "u2",
    title: "Family",
    goal: "Name mother, father, elder sister, and elder brother.",
    image: "family",
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [
        { a: "అమ్మ", b: "అమ్మ", same: true, hint: "amma" },
        { a: "కల", b: "కాలు", same: false, hint: "kala / kaalu" },
      ],
    },
    scene: {
      intro: "A family photo. Listen to the names.",
      lines: [
        L("ఇది మా అమ్మ.", "idi maa amma.", "This is my mother.", "mother"),
        L("ఇది మా నాన్న.", "idi maa naanna.", "This is my father.", "father"),
        L("ఇది మా అక్క.", "idi maa akka.", "This is my elder sister.", "sister"),
        L("ఇది మా అన్నయ్య.", "idi maa annayya.", "This is my elder brother.", "brother"),
      ],
      questions: [
        { say: "ఇది మా అమ్మ.", answer: "mother", choices: ["mother", "father", "brother"] },
        { say: "ఇది మా అన్నయ్య.", answer: "brother", choices: ["sister", "brother", "mother"] },
      ],
    },
    pattern: {
      frame: "ఇది మా ___",
      roman: "idi maa ___",
      tip: "మా means our / my, used with family.",
      items: [
        L("ఇది మా అమ్మ.", "idi maa amma.", "This is my mother.", "mother"),
        L("ఇది మా నాన్న.", "idi maa naanna.", "This is my father.", "father"),
        L("ఇది మా అక్క.", "idi maa akka.", "This is my elder sister.", "sister"),
      ],
    },
    speak: {
      repeats: [L("ఇది మా అమ్మ.", "idi maa amma.", "This is my mother.")],
      prompt: "Say: This is my mother.",
      accept: ["idi maa amma", "idi ma amma", "ఇది మా అమ్మ"],
    },
    cards: [
      { id: "c-amma", front: "picture", ...L("అమ్మ", "amma", "mother", "mother") },
      { id: "c-naanna", front: "picture", ...L("నాన్న", "naanna", "father", "father") },
      { id: "c-akka", front: "picture", ...L("అక్క", "akka", "elder sister", "sister") },
      { id: "c-annayya", front: "picture", ...L("అన్నయ్య", "annayya", "elder brother", "brother") },
    ],
    story: {
      lines: [
        L("ఇది మా అమ్మ.", "idi maa amma.", "This is my mother.", "mother"),
        L("ఇది మా నాన్న.", "idi maa naanna.", "This is my father.", "father"),
        L("మా అమ్మ బాగున్నారు.", "maa amma baagunnaaru.", "My mother is well.", "mother"),
      ],
    },
  }),
  lesson({
    id: "l09",
    unitId: "u2",
    title: "I want this",
    goal: "Ask for something and refuse something else.",
    image: "want",
    ear: {
      contrast: "dental-retroflex",
      prompt: "Same or different?",
      trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
    },
    scene: {
      intro: "Choosing at a table.",
      lines: [
        L("నాకు ఇది కావాలి.", "naaku idi kaavaali.", "I want this.", "want"),
        L("నాకు అది వద్దు.", "naaku adi vaddu.", "I do not want that.", "no"),
        L("నాకు కాఫీ కావాలి. టీ వద్దు.", "naaku kaafii kaavaali. Tii vaddu.", "I want coffee. I do not want tea.", "coffee"),
      ],
      questions: [
        { say: "నాకు అది వద్దు.", answer: "no", choices: ["want", "no", "hello"] },
        { say: "నాకు ఇది కావాలి.", answer: "want", choices: ["want", "sit", "song"] },
      ],
    },
    pattern: {
      frame: "నాకు ___ కావాలి / వద్దు",
      roman: "naaku ___ kaavaali / vaddu",
      tip: "కావాలి = want. వద్దు = do not want.",
      items: [
        L("నాకు ఇది కావాలి.", "naaku idi kaavaali.", "I want this.", "want"),
        L("నాకు అది వద్దు.", "naaku adi vaddu.", "I do not want that.", "no"),
      ],
    },
    speak: {
      repeats: [L("నాకు ఇది కావాలి.", "naaku idi kaavaali.", "I want this.")],
      prompt: "Say that you want this.",
      accept: ["naaku idi kaavaali", "naku idi kavali", "నాకు ఇది కావాలి"],
    },
    cards: [
      { id: "c-vaddu", front: "audio", ...L("వద్దు", "vaddu", "do not want") },
      { id: "c-idi-kaavaali", front: "audio", ...L("నాకు ఇది కావాలి", "naaku idi kaavaali", "I want this") },
    ],
    story: {
      lines: [
        L("నాకు కాఫీ కావాలి.", "naaku kaafii kaavaali.", "I want coffee.", "coffee"),
        L("టీ వద్దు.", "Tii vaddu.", "I do not want tea.", "tea"),
      ],
    },
  }),
  lesson({
    id: "l10",
    unitId: "u2",
    title: "There is, there isn't",
    goal: "Ask if a seat or bus is there.",
    image: "bus",
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [{ a: "పులి", b: "పూలు", same: false, hint: "puli / puulu" }],
    },
    scene: {
      intro: "At a stop. Listen for ఉంది and లేదు.",
      lines: [
        L("సీటు ఉంది.", "siiTu undi.", "There is a seat.", "seat"),
        L("బస్సు లేదు.", "bassu leedu.", "There is no bus.", "bus"),
        L("సీటు ఉందా?", "siiTu undaa?", "Is there a seat?", "seat"),
      ],
      questions: [
        { say: "బస్సు లేదు.", answer: "bus", choices: ["bus", "coffee", "mother"] },
        { say: "సీటు ఉంది.", answer: "seat", choices: ["seat", "song", "water"] },
      ],
    },
    pattern: {
      frame: "___ ఉందా?",
      roman: "___ undaa?",
      tip: "ఉంది = there is. లేదు = there is not. ఉందా? = is there?",
      items: [
        L("సీటు ఉందా?", "siiTu undaa?", "Is there a seat?", "seat"),
        L("బస్సు ఉందా?", "bassu undaa?", "Is there a bus?", "bus"),
      ],
    },
    speak: {
      repeats: [L("సీటు ఉందా?", "siiTu undaa?", "Is there a seat?")],
      prompt: "Ask if there is a seat.",
      accept: ["siitu undaa", "seat undaa", "సీటు ఉందా"],
    },
    cards: [
      { id: "c-undi", front: "audio", ...L("ఉంది", "undi", "there is") },
      { id: "c-leedu", front: "audio", ...L("లేదు", "leedu", "there is not") },
      { id: "c-bassu", front: "picture", ...L("బస్సు", "bassu", "bus", "bus") },
    ],
    story: {
      lines: [
        L("బస్సు ఉందా?", "bassu undaa?", "Is there a bus?", "bus"),
        L("బస్సు లేదు.", "bassu leedu.", "There is no bus.", "bus"),
        L("సీటు ఉంది.", "siiTu undi.", "There is a seat.", "seat"),
      ],
    },
  }),
  lesson({
    id: "l11",
    unitId: "u2",
    title: "What is this?",
    goal: "Ask what something is and answer with ఇది.",
    image: "what",
    ear: {
      contrast: "dental-retroflex",
      prompt: "Same or different?",
      trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
    },
    scene: {
      intro: "Point and ask.",
      lines: [
        L("ఇది ఏమిటి?", "idi eemiTi?", "What is this?", "what"),
        L("ఇది కాఫీ.", "idi kaafii.", "This is coffee.", "coffee"),
        L("అది ఏమిటి?", "adi eemiTi?", "What is that?", "what"),
        L("అది గుడి.", "adi guDi.", "That is a temple.", "temple"),
      ],
      questions: [
        { say: "ఇది కాఫీ.", answer: "coffee", choices: ["coffee", "temple", "bus"] },
        { say: "అది గుడి.", answer: "temple", choices: ["rice", "temple", "seat"] },
      ],
    },
    pattern: {
      frame: "ఇది ఏమిటి?",
      roman: "idi eemiTi?",
      tip: "ఏమిటి asks what. Answer with ఇది + the thing.",
      items: [
        L("ఇది ఏమిటి? ఇది కాఫీ.", "idi eemiTi? idi kaafii.", "What is this? This is coffee.", "coffee"),
        L("ఇది ఏమిటి? ఇది అన్నం.", "idi eemiTi? idi annam.", "What is this? This is rice.", "rice"),
      ],
    },
    speak: {
      repeats: [L("ఇది ఏమిటి?", "idi eemiTi?", "What is this?")],
      prompt: "Ask: What is this?",
      accept: ["idi eemiti", "idi emiti", "ఇది ఏమిటి"],
    },
    cards: [
      { id: "c-eemiti", front: "audio", ...L("ఏమిటి", "eemiTi", "what") },
      { id: "c-idi-kaafii", front: "picture", ...L("ఇది కాఫీ", "idi kaafii", "this is coffee", "coffee") },
    ],
    story: {
      lines: [
        L("ఇది ఏమిటి?", "idi eemiTi?", "What is this?", "what"),
        L("ఇది టీ.", "idi Tii.", "This is tea.", "tea"),
        L("నాకు టీ కావాలి.", "naaku Tii kaavaali.", "I want tea.", "tea"),
      ],
    },
  }),
  lesson({
    id: "l12",
    unitId: "u2",
    title: "Home check",
    goal: "Talk about family and ask for coffee at home.",
    image: "home",
    checkpoint: true,
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [{ a: "కల", b: "కాలు", same: false, hint: "kala / kaalu" }],
    },
    scene: {
      intro: "At home. Recycle family and wants.",
      lines: [
        L("ఇది మా అమ్మ.", "idi maa amma.", "This is my mother.", "mother"),
        L("నాకు కాఫీ కావాలి.", "naaku kaafii kaavaali.", "I want coffee.", "coffee"),
        L("కాఫీ లేదు.", "kaafii leedu.", "There is no coffee.", "coffee"),
        L("కాఫీ లేదు. టీ ఉంది.", "kaafii leedu. Tii undi.", "There is no coffee. There is tea.", "tea"),
      ],
      questions: [
        { say: "కాఫీ లేదు.", answer: "coffee", choices: ["coffee", "bus", "song"] },
        { say: "ఇది మా అమ్మ.", answer: "mother", choices: ["mother", "seat", "water"] },
      ],
    },
    pattern: {
      frame: "___ లేదు / ఉంది",
      roman: "___ leedu / undi",
      tip: "Use లేదు when the thing is missing.",
      items: [
        L("కాఫీ లేదు.", "kaafii leedu.", "There is no coffee.", "coffee"),
        L("టీ ఉంది.", "Tii undi.", "There is tea.", "tea"),
      ],
    },
    speak: {
      repeats: [L("నాకు కాఫీ కావాలి.", "naaku kaafii kaavaali.", "I want coffee.")],
      prompt: "Say you want coffee.",
      accept: ["naaku kaafii kaavaali", "naku coffee kavali", "నాకు కాఫీ కావాలి"],
    },
    cards: [
      { id: "c-home-amma", front: "picture", ...L("మా అమ్మ", "maa amma", "my mother", "mother") },
    ],
    story: {
      lines: [
        L("అమ్మా, నాకు కాఫీ కావాలి.", "ammaa, naaku kaafii kaavaali.", "Mom, I want coffee.", "mother"),
        L("కాఫీ లేదు. టీ ఉంది.", "kaafii leedu. Tii undi.", "There is no coffee. There is tea.", "tea"),
      ],
    },
    cando: {
      listen: "ఇది మా అమ్మ. నాకు కాఫీ కావాలి. కాఫీ లేదు.",
      listenAnswer: "coffee",
      listenChoices: ["wants coffee, but there is none", "is going to the temple", "is counting to three"],
      speakPrompt: "Name your mother and ask for coffee.",
      speakAccept: [
        ["amma", "maa amma", "idi maa amma", "అమ్మ", "మా అమ్మ", "ఇది మా అమ్మ"],
        ["naaku kaafii kaavaali", "naku kafi kavali", "నాకు కాఫీ కావాలి"],
      ],
    },
  }),
  lesson({
    id: "l13",
    unitId: "u3",
    title: "To, in, from",
    goal: "Use కి, లో, and నుంచి with home and office.",
    image: "places",
    ear: {
      contrast: "dental-retroflex",
      prompt: "Same or different?",
      trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
    },
    scene: {
      intro: "A house and an office. Listen for the endings.",
      lines: [
        L("నేను ఇంటికి వెళ్తాను.", "neenu inTiki veLtaanu.", "I go home.", "home"),
        L("నేను ఇంట్లో ఉన్నాను.", "neenu inTloo unnaanu.", "I am at home.", "home"),
        L("నేను ఆఫీసు నుంచి వస్తాను.", "neenu aafiisu nunci vastaanu.", "I come from the office.", "office"),
      ],
      questions: [
        { say: "నేను ఇంటికి వెళ్తాను.", answer: "home", choices: ["home", "bus", "song"] },
        { say: "నేను ఆఫీసు నుంచి వస్తాను.", answer: "office", choices: ["office", "temple", "rice"] },
      ],
    },
    pattern: {
      frame: "___ కి వెళ్తాను",
      roman: "___ ki veLtaanu",
      tip: "కి = to. లో = in. నుంచి = from. The ending sits on the place.",
      items: [
        L("ఇంటికి వెళ్తాను.", "inTiki veLtaanu.", "I go home.", "home"),
        L("ఆఫీసుకి వెళ్తాను.", "aafiisuki veLtaanu.", "I go to the office.", "office"),
      ],
    },
    speak: {
      repeats: [L("నేను ఇంటికి వెళ్తాను.", "neenu inTiki veLtaanu.", "I go home.")],
      prompt: "Say that you go home.",
      accept: ["neenu intiki veltaanu", "nenu intiki veltanu", "నేను ఇంటికి వెళ్తాను"],
    },
    cards: [
      { id: "c-illu", front: "picture", ...L("ఇల్లు", "illu", "house", "home") },
      { id: "c-office", front: "picture", ...L("ఆఫీసు", "aafiisu", "office", "office") },
      { id: "c-ki", front: "audio", ...L("ఇంటికి", "inTiki", "to the house") },
    ],
    story: {
      lines: [
        L("నేను ఇంట్లో ఉన్నాను.", "neenu inTloo unnaanu.", "I am at home.", "home"),
        L("నేను ఆఫీసుకి వెళ్తాను.", "neenu aafiisuki veLtaanu.", "I go to the office.", "office"),
      ],
    },
  }),
  lesson({
    id: "l14",
    unitId: "u3",
    title: "Go and come",
    goal: "Say you go or come, and ask where someone is going.",
    image: "go",
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [{ a: "పులి", b: "పూలు", same: false, hint: "puli / puulu" }],
    },
    scene: {
      intro: "People moving between places.",
      lines: [
        L("నేను వెళ్తాను.", "neenu veLtaanu.", "I go / I will go.", "go"),
        L("నేను వస్తాను.", "neenu vastaanu.", "I come / I will come.", "come"),
        L("మీరు ఎక్కడికి వెళ్తున్నారు?", "meeru ekkaDiki veLtunnaaru?", "Where are you going?", "go"),
      ],
      questions: [
        { say: "నేను వస్తాను.", answer: "come", choices: ["come", "sit", "song"] },
        { say: "మీరు ఎక్కడికి వెళ్తున్నారు?", answer: "go", choices: ["go", "water", "mother"] },
      ],
    },
    pattern: {
      frame: "నేను ___",
      roman: "neenu ___",
      tip: "వెళ్తాను = I go. వస్తాను = I come. Telugu often uses these for near future too.",
      items: [
        L("నేను వెళ్తాను.", "neenu veLtaanu.", "I go.", "go"),
        L("నేను వస్తాను.", "neenu vastaanu.", "I come.", "come"),
      ],
    },
    speak: {
      repeats: [L("మీరు ఎక్కడికి వెళ్తున్నారు?", "meeru ekkaDiki veLtunnaaru?", "Where are you going?")],
      prompt: "Ask where someone is going.",
      accept: ["meeru ekkadiki veltunnaaru", "miru ekkadiki veltunnaru", "మీరు ఎక్కడికి వెళ్తున్నారు"],
    },
    cards: [
      { id: "c-veltaanu", front: "audio", ...L("వెళ్తాను", "veLtaanu", "I go") },
      { id: "c-vastaanu", front: "audio", ...L("వస్తాను", "vastaanu", "I come") },
    ],
    story: {
      lines: [
        L("నమస్కారం.", "namaskaaram.", "Hello.", "greet"),
        L("మీరు ఎక్కడికి వెళ్తున్నారు?", "meeru ekkaDiki veLtunnaaru?", "Where are you going?", "go"),
        L("నేను ఇంటికి వెళ్తాను.", "neenu inTiki veLtaanu.", "I am going home.", "home"),
      ],
    },
  }),
  lesson({
    id: "l15",
    unitId: "u3",
    title: "Everyday habits",
    goal: "Say what you eat and drink.",
    image: "habits",
    ear: {
      contrast: "dental-retroflex",
      prompt: "Same or different?",
      trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
    },
    scene: {
      intro: "Daily food and drink.",
      lines: [
        L("నేను అన్నం తింటాను.", "neenu annam tinTaanu.", "I eat rice / a meal.", "rice"),
        L("నేను కాఫీ తాగుతాను.", "neenu kaafii taagutaanu.", "I drink coffee.", "coffee"),
        L("నేను నీళ్ళు తాగుతాను.", "neenu niillu taagutaanu.", "I drink water.", "water"),
      ],
      questions: [
        { say: "నేను అన్నం తింటాను.", answer: "rice", choices: ["rice", "bus", "temple"] },
        { say: "నేను కాఫీ తాగుతాను.", answer: "coffee", choices: ["coffee", "seat", "song"] },
      ],
    },
    pattern: {
      frame: "నేను ___ తింటాను / తాగుతాను",
      roman: "neenu ___ tinTaanu / taagutaanu",
      tip: "తింటాను = I eat. తాగుతాను = I drink.",
      items: [
        L("నేను అన్నం తింటాను.", "neenu annam tinTaanu.", "I eat a meal.", "rice"),
        L("నేను టీ తాగుతాను.", "neenu Tii taagutaanu.", "I drink tea.", "tea"),
      ],
    },
    speak: {
      repeats: [L("నేను కాఫీ తాగుతాను.", "neenu kaafii taagutaanu.", "I drink coffee.")],
      prompt: "Say that you drink coffee.",
      accept: ["neenu kaafii taagutaanu", "nenu coffee tagutanu", "నేను కాఫీ తాగుతాను"],
    },
    cards: [
      { id: "c-tintanu", front: "audio", ...L("తింటాను", "tinTaanu", "I eat") },
      { id: "c-taagu", front: "audio", ...L("తాగుతాను", "taagutaanu", "I drink") },
    ],
    story: {
      lines: [
        L("నేను ఇంట్లో అన్నం తింటాను.", "neenu inTloo annam tinTaanu.", "I eat at home.", "home"),
        L("నేను కాఫీ తాగుతాను.", "neenu kaafii taagutaanu.", "I drink coffee.", "coffee"),
      ],
    },
  }),
  lesson({
    id: "l16",
    unitId: "u3",
    title: "Office check",
    goal: "Say you are going to the office and ask where someone is going.",
    image: "office",
    checkpoint: true,
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [{ a: "కల", b: "కాలు", same: false, hint: "kala / kaalu" }],
    },
    scene: {
      intro: "Leaving home.",
      lines: [
        L("నేను ఇంటి నుంచి ఆఫీసుకి వెళ్తాను.", "neenu inTi nunci aafiisuki veLtaanu.", "I go from home to the office.", "office"),
        L("నేను ఆఫీసుకి వెళ్తాను.", "neenu aafiisuki veLtaanu.", "I go to the office.", "office"),
        L("మీరు ఎక్కడికి వెళ్తున్నారు?", "meeru ekkaDiki veLtunnaaru?", "Where are you going?", "go"),
      ],
      questions: [
        { say: "నేను ఆఫీసుకి వెళ్తాను.", answer: "office", choices: ["office", "song", "rice"] },
      ],
    },
    pattern: {
      frame: "___ నుంచి ___ కి",
      roman: "___ nunci ___ ki",
      tip: "నుంచి marks the starting place. కి marks the destination.",
      items: [
        L("ఇంటి నుంచి ఆఫీసుకి.", "inTi nunci aafiisuki.", "From home to the office.", "office"),
      ],
    },
    speak: {
      repeats: [L("నేను ఆఫీసుకి వెళ్తాను.", "neenu aafiisuki veLtaanu.", "I go to the office.")],
      prompt: "Say you are going to the office.",
      accept: ["neenu aafiisuki veltaanu", "nenu office ki veltanu", "నేను ఆఫీసుకి వెళ్తాను"],
    },
    cards: [
      { id: "c-nunci", front: "audio", ...L("నుంచి", "nunci", "from") },
    ],
    story: {
      lines: [
        L("నేను ఇంట్లో కాఫీ తాగుతాను.", "neenu inTloo kaafii taagutaanu.", "I drink coffee at home.", "coffee"),
        L("నేను ఆఫీసుకి వెళ్తాను.", "neenu aafiisuki veLtaanu.", "I go to the office.", "office"),
      ],
    },
    cando: {
      listen: "నేను ఇంటి నుంచి ఆఫీసుకి వెళ్తాను.",
      listenAnswer: "office",
      listenChoices: ["going from home to the office", "asking for water", "naming a song"],
      speakPrompt: "Ask where someone is going, then say you are going home.",
      speakAccept: [
        ["meeru ekkaDiki veLtunnaaru", "ekkaDiki veLtunnaaru", "మీరు ఎక్కడికి వెళ్తున్నారు"],
        ["neenu inTiki veLtaanu", "inTiki veLtaanu", "నేను ఇంటికి వెళ్తాను", "ఇంటికి వెళ్తాను"],
      ],
    },
  }),
  lesson({
    id: "l17",
    unitId: "u4",
    title: "Yesterday",
    goal: "Say what you did yesterday with simple past verbs.",
    image: "yesterday",
    ear: {
      contrast: "dental-retroflex",
      prompt: "Same or different?",
      trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
    },
    scene: {
      intro: "Talk about yesterday.",
      lines: [
        L("నిన్న నేను వచ్చాను.", "ninna neenu vaccaanu.", "Yesterday I came.", "come"),
        L("నేను అన్నం తిన్నాను.", "neenu annam tinnaanu.", "I ate a meal.", "rice"),
        L("నేను ఇంటికి వెళ్ళాను.", "neenu inTiki veLLaanu.", "I went home.", "home"),
      ],
      questions: [
        { say: "నేను అన్నం తిన్నాను.", answer: "rice", choices: ["rice", "bus", "song"] },
        { say: "నిన్న నేను వచ్చాను.", answer: "come", choices: ["come", "sit", "water"] },
      ],
    },
    pattern: {
      frame: "నిన్న నేను ___",
      roman: "ninna neenu ___",
      tip: "Past I-forms often end in -ఆను: వచ్చాను, తిన్నాను, వెళ్ళాను.",
      items: [
        L("నిన్న నేను వచ్చాను.", "ninna neenu vaccaanu.", "Yesterday I came.", "come"),
        L("నిన్న నేను తిన్నాను.", "ninna neenu tinnaanu.", "Yesterday I ate.", "rice"),
      ],
    },
    speak: {
      repeats: [L("నిన్న నేను వచ్చాను.", "ninna neenu vaccaanu.", "Yesterday I came.")],
      prompt: "Say that you came yesterday.",
      accept: ["ninna neenu vaccaanu", "ninna nenu vacchanu", "నిన్న నేను వచ్చాను"],
    },
    cards: [
      { id: "c-ninna", front: "audio", ...L("నిన్న", "ninna", "yesterday") },
      { id: "c-vaccaanu", front: "audio", ...L("వచ్చాను", "vaccaanu", "I came") },
    ],
    story: {
      lines: [
        L("నిన్న నేను ఇంటికి వచ్చాను.", "ninna neenu inTiki vaccaanu.", "Yesterday I came home.", "home"),
        L("నేను అన్నం తిన్నాను.", "neenu annam tinnaanu.", "I ate a meal.", "rice"),
      ],
    },
  }),
  lesson({
    id: "l18",
    unitId: "u4",
    title: "Tomorrow",
    goal: "Make a simple plan for tomorrow.",
    image: "tomorrow",
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [{ a: "పులి", b: "పూలు", same: false, hint: "puli / puulu" }],
    },
    scene: {
      intro: "Plans for tomorrow.",
      lines: [
        L("రేపు నేను వస్తాను.", "reepu neenu vastaanu.", "Tomorrow I will come.", "come"),
        L("రేపు కలుద్దాం.", "reepu kaluddaam.", "Let's meet tomorrow.", "greet"),
        L("రేపు నేను ఆఫీసుకి వెళ్తాను.", "reepu neenu aafiisuki veLtaanu.", "Tomorrow I will go to the office.", "office"),
      ],
      questions: [
        { say: "రేపు నేను వస్తాను.", answer: "come", choices: ["come", "rice", "temple"] },
      ],
    },
    pattern: {
      frame: "రేపు నేను ___",
      roman: "reepu neenu ___",
      tip: "రేపు = tomorrow. వస్తాను / వెళ్తాను already cover near future.",
      items: [
        L("రేపు నేను వస్తాను.", "reepu neenu vastaanu.", "Tomorrow I will come.", "come"),
        L("రేపు నేను వెళ్తాను.", "reepu neenu veLtaanu.", "Tomorrow I will go.", "go"),
      ],
    },
    speak: {
      repeats: [L("రేపు నేను వస్తాను.", "reepu neenu vastaanu.", "Tomorrow I will come.")],
      prompt: "Say that you will come tomorrow.",
      accept: ["reepu neenu vastaanu", "repu nenu vastanu", "రేపు నేను వస్తాను"],
    },
    cards: [
      { id: "c-reepu", front: "audio", ...L("రేపు", "reepu", "tomorrow") },
      { id: "c-kaluddam", front: "audio", ...L("కలుద్దాం", "kaluddaam", "let's meet") },
    ],
    story: {
      lines: [
        L("నిన్న నేను వచ్చాను.", "ninna neenu vaccaanu.", "Yesterday I came.", "come"),
        L("రేపు కూడా వస్తాను.", "reepu kuuDaa vastaanu.", "I will come tomorrow too.", "come"),
      ],
    },
  }),
  lesson({
    id: "l19",
    unitId: "u4",
    title: "Manam and memu",
    goal: "Choose we-including-you vs we-not-including-you.",
    image: "we",
    ear: {
      contrast: "dental-retroflex",
      prompt: "Same or different?",
      trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
    },
    scene: {
      intro: "English we hides a Telugu choice.",
      lines: [
        L("మనం వెళ్దాం.", "manam veLdaam.", "Let's go. (you too)", "we"),
        L("మేము వెళ్తాం.", "meemu veLtaam.", "We will go. (not you)", "we"),
        L("మనం కాఫీ తాగుదాం.", "manam kaafii taagudaam.", "Let's drink coffee.", "coffee"),
      ],
      questions: [
        { say: "మనం వెళ్దాం.", answer: "we", choices: ["we", "bus", "rice"] },
      ],
    },
    pattern: {
      frame: "మనం ___ / మేము ___",
      roman: "manam ___ / meemu ___",
      tip: "మనం includes the listener. మేము leaves the listener out.",
      items: [
        L("మనం వెళ్దాం.", "manam veLdaam.", "Let's go.", "we"),
        L("మేము వెళ్తాం.", "meemu veLtaam.", "We will go.", "we"),
      ],
    },
    speak: {
      repeats: [L("మనం వెళ్దాం.", "manam veLdaam.", "Let's go.")],
      prompt: "Invite the other person: Let's go.",
      accept: ["manam veldaam", "manam veldam", "మనం వెళ్దాం"],
    },
    cards: [
      { id: "c-manam", front: "audio", ...L("మనం", "manam", "we, including you") },
      { id: "c-meemu", front: "audio", ...L("మేము", "meemu", "we, not including you") },
    ],
    story: {
      lines: [
        L("మనం ఇంటికి వెళ్దాం.", "manam inTiki veLdaam.", "Let's go home.", "home"),
        L("మేము రేపు వస్తాం.", "meemu reepu vastaam.", "We will come tomorrow.", "come"),
      ],
    },
  }),
  lesson({
    id: "l20",
    unitId: "u4",
    title: "Shop, auto, home",
    goal: "Buy one item, take an auto, and greet at home.",
    image: "shop",
    checkpoint: true,
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [
        { a: "కల", b: "కాలు", same: false, hint: "kala / kaalu" },
        { a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" },
      ],
    },
    scene: {
      intro: "A short day: shop, auto, home.",
      lines: [
        L("ఇది ఎంత?", "idi enta?", "How much is this?", "shop"),
        L("ఇది ఇవ్వండి.", "idi ivvanDi.", "Please give this.", "shop"),
        L("ఆటోలో ఇంటికి వెళ్తాను.", "aaTolo inTiki veLtaanu.", "I go home by auto.", "auto"),
        L("నమస్కారం. నేను వచ్చాను.", "namaskaaram. neenu vaccaanu.", "Hello. I came.", "home"),
      ],
      questions: [
        { say: "ఇది ఎంత?", answer: "shop", choices: ["shop", "song", "temple"] },
        { say: "ఆటోలో ఇంటికి వెళ్తాను.", answer: "auto", choices: ["auto", "coffee", "mother"] },
      ],
    },
    pattern: {
      frame: "___ లో వెళ్తాను",
      roman: "___ lo veLtaanu",
      tip: "లో can mean in / by: ఆటోలో = by auto.",
      items: [
        L("ఆటోలో వెళ్తాను.", "aaTolo veLtaanu.", "I go by auto.", "auto"),
        L("బస్సులో వెళ్తాను.", "bassulo veLtaanu.", "I go by bus.", "bus"),
      ],
    },
    speak: {
      repeats: [L("ఇది ఎంత?", "idi enta?", "How much is this?"), L("ఇది ఇవ్వండి.", "idi ivvanDi.", "Please give this.")],
      prompt: "Ask how much this is, then ask for it.",
      accept: ["idi enta", "idi ivvandi", "ఇది ఎంత", "ఇది ఇవ్వండి"],
    },
    cards: [
      { id: "c-enta", front: "audio", ...L("ఎంత", "enta", "how much") },
      { id: "c-ivvandi", front: "audio", ...L("ఇవ్వండి", "ivvanDi", "please give") },
      { id: "c-auto", front: "picture", ...L("ఆటో", "aaTo", "auto", "auto") },
    ],
    story: {
      lines: [
        L("నమస్కారం. ఇది ఎంత?", "namaskaaram. idi enta?", "Hello. How much is this?", "shop"),
        L("ఇది ఇవ్వండి.", "idi ivvanDi.", "Please give this.", "shop"),
        L("ఆటోలో ఇంటికి వెళ్తాను.", "aaTolo inTiki veLtaanu.", "I go home by auto.", "auto"),
        L("అమ్మా, నేను వచ్చాను.", "ammaa, neenu vaccaanu.", "Mom, I came.", "mother"),
      ],
    },
    cando: {
      listen: "ఇది ఎంత? ఇది ఇవ్వండి. ఆటోలో ఇంటికి వెళ్తాను.",
      listenAnswer: "auto",
      listenChoices: ["buying something, then going home by auto", "singing at a temple", "counting old shirts"],
      speakPrompt: "Ask how much this is, ask for it, and say you are going home.",
      speakAccept: [
        ["idi enta", "ఇది ఎంత"],
        ["idi ivvanDi", "idi ivvandi", "ఇది ఇవ్వండి"],
        ["inTiki veLtaanu", "intiki veltanu", "ఇంటికి వెళ్తాను", "నేను ఇంటికి వెళ్తాను"],
      ],
    },
  }),
  lesson({
    id: "l21",
    unitId: "u5",
    title: "Now, morning, evening",
    goal: "Say when something happens: now, morning, or evening.",
    image: "morning",
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [
        { a: "ఇప్పుడు", b: "ఇప్పుడు", same: true, hint: "ippuDu" },
        { a: "కల", b: "కాలు", same: false, hint: "kala / kaalu" },
      ],
    },
    scene: {
      intro: "A day moving from morning to evening.",
      lines: [
        L("ఇప్పుడు ఉదయం.", "ippuDu udayam.", "It is morning now.", "morning"),
        L("ఇప్పుడు సాయంత్రం.", "ippuDu saayantram.", "It is evening now.", "evening"),
        L("నేను ఇప్పుడు వస్తాను.", "neenu ippuDu vastaanu.", "I will come now.", "come"),
        L("ఎప్పుడు వస్తారు?", "eppuDu vastaaru?", "When will you come?", "wait"),
      ],
      questions: [
        { say: "ఇప్పుడు ఉదయం.", answer: "morning", choices: ["morning", "evening", "shop"] },
        { say: "ఇప్పుడు సాయంత్రం.", answer: "evening", choices: ["evening", "morning", "bus"] },
        { say: "నేను ఇప్పుడు వస్తాను.", answer: "come", choices: ["come", "sit", "rice"] },
      ],
    },
    pattern: {
      frame: "ఇప్పుడు ___",
      roman: "ippuDu ___",
      tip: "ఇప్పుడు = now. ఉదయం = morning. సాయంత్రం = evening.",
      items: [
        L("ఇప్పుడు ఉదయం.", "ippuDu udayam.", "It is morning now.", "morning"),
        L("ఇప్పుడు సాయంత్రం.", "ippuDu saayantram.", "It is evening now.", "evening"),
        L("నేను ఇప్పుడు వస్తాను.", "neenu ippuDu vastaanu.", "I will come now.", "come"),
      ],
    },
    speak: {
      repeats: [L("నేను ఇప్పుడు వస్తాను.", "neenu ippuDu vastaanu.", "I will come now.")],
      prompt: "Say that you will come now.",
      accept: ["neenu ippuDu vastaanu", "nenu ippudu vastanu", "నేను ఇప్పుడు వస్తాను"],
    },
    cards: [
      { id: "c-ippuDu", front: "audio", ...L("ఇప్పుడు", "ippuDu", "now") },
      { id: "c-udayam", front: "picture", ...L("ఉదయం", "udayam", "morning", "morning") },
      { id: "c-saayantram", front: "picture", ...L("సాయంత్రం", "saayantram", "evening", "evening") },
    ],
    story: {
      lines: [
        L("నమస్కారం.", "namaskaaram.", "Hello.", "greet"),
        L("ఇప్పుడు ఉదయం.", "ippuDu udayam.", "It is morning now.", "morning"),
        L("నేను ఇప్పుడు వస్తాను.", "neenu ippuDu vastaanu.", "I will come now.", "come"),
        L("సాయంత్రం కలుద్దాం.", "saayantram kaluddaam.", "Let's meet in the evening.", "evening"),
      ],
    },
  }),
  lesson({
    id: "l22",
    unitId: "u5",
    title: "I am not well",
    goal: "Say you are not well and ask for a doctor or medicine.",
    image: "sick",
    ear: {
      contrast: "dental-retroflex",
      prompt: "Same or different?",
      trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
    },
    scene: {
      intro: "Someone does not feel well.",
      lines: [
        L("నాకు బాగోలేదు.", "naaku baagoleedu.", "I am not well.", "sick"),
        L("నాకు తలనొప్పి.", "naaku talanoppi.", "I have a headache.", "sick"),
        L("నాకు మందు కావాలి.", "naaku mandu kaavaali.", "I need medicine.", "medicine"),
        L("డాక్టర్ కావాలి.", "DaakTar kaavaali.", "I need a doctor.", "doctor"),
      ],
      questions: [
        { say: "నాకు బాగోలేదు.", answer: "sick", choices: ["sick", "well", "coffee"] },
        { say: "నాకు మందు కావాలి.", answer: "medicine", choices: ["medicine", "rice", "song"] },
        { say: "డాక్టర్ కావాలి.", answer: "doctor", choices: ["doctor", "mother", "bus"] },
      ],
    },
    pattern: {
      frame: "నాకు ___ కావాలి",
      roman: "naaku ___ kaavaali",
      tip: "The same want-frame works for medicine and a doctor.",
      items: [
        L("నాకు మందు కావాలి.", "naaku mandu kaavaali.", "I need medicine.", "medicine"),
        L("డాక్టర్ కావాలి.", "DaakTar kaavaali.", "I need a doctor.", "doctor"),
        L("నాకు నీళ్ళు కావాలి.", "naaku niillu kaavaali.", "I want water.", "water"),
      ],
    },
    speak: {
      repeats: [L("నాకు బాగోలేదు.", "naaku baagoleedu.", "I am not well.")],
      prompt: "Say that you are not well.",
      accept: ["naaku baagoleedu", "naku bagoledu", "నాకు బాగోలేదు"],
    },
    cards: [
      { id: "c-baagoleedu", front: "audio", ...L("బాగోలేదు", "baagoleedu", "not well") },
      { id: "c-mandu", front: "picture", ...L("మందు", "mandu", "medicine", "medicine") },
      { id: "c-daakTar", front: "picture", ...L("డాక్టర్", "DaakTar", "doctor", "doctor") },
    ],
    story: {
      lines: [
        L("ఎలా ఉన్నారు?", "elaa unnaaru?", "How are you?", "greet"),
        L("నాకు బాగోలేదు.", "naaku baagoleedu.", "I am not well.", "sick"),
        L("నాకు మందు కావాలి.", "naaku mandu kaavaali.", "I need medicine.", "medicine"),
        L("డాక్టర్ కావాలి.", "DaakTar kaavaali.", "I need a doctor.", "doctor"),
      ],
    },
  }),
  lesson({
    id: "l23",
    unitId: "u5",
    title: "Left, right, here",
    goal: "Follow simple directions: left, right, here, and there.",
    image: "places",
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [{ a: "పులి", b: "పూలు", same: false, hint: "puli / puulu" }],
    },
    scene: {
      intro: "An auto driver asks where to go.",
      lines: [
        L("ఎడమ వైపు వెళ్ళండి.", "eDama vaipu veLLanDi.", "Please go left.", "left"),
        L("కుడి వైపు వెళ్ళండి.", "kuDi vaipu veLLanDi.", "Please go right.", "right"),
        L("ఇక్కడ ఆగండి.", "ikkaDa aaganDi.", "Please stop here.", "places"),
        L("అక్కడ ఉంది.", "akkaDa undi.", "It is there.", "shop"),
      ],
      questions: [
        { say: "ఎడమ వైపు వెళ్ళండి.", answer: "left", choices: ["left", "right", "shop"] },
        { say: "కుడి వైపు వెళ్ళండి.", answer: "right", choices: ["right", "left", "bus"] },
        { say: "ఇక్కడ ఆగండి.", answer: "places", choices: ["places", "home", "song"] },
      ],
    },
    pattern: {
      frame: "___ వైపు వెళ్ళండి",
      roman: "___ vaipu veLLanDi",
      tip: "ఎడమ = left. కుడి = right. ఇక్కడ = here. అక్కడ = there.",
      items: [
        L("ఎడమ వైపు వెళ్ళండి.", "eDama vaipu veLLanDi.", "Please go left.", "left"),
        L("కుడి వైపు వెళ్ళండి.", "kuDi vaipu veLLanDi.", "Please go right.", "right"),
        L("ఇక్కడ ఆగండి.", "ikkaDa aaganDi.", "Please stop here.", "places"),
      ],
    },
    speak: {
      repeats: [L("ఇక్కడ ఆగండి.", "ikkaDa aaganDi.", "Please stop here.")],
      prompt: "Ask the driver to stop here.",
      accept: ["ikkaDa aaganDi", "ikkada agandi", "ఇక్కడ ఆగండి"],
    },
    cards: [
      { id: "c-eDama", front: "picture", ...L("ఎడమ", "eDama", "left", "left") },
      { id: "c-kuDi", front: "picture", ...L("కుడి", "kuDi", "right", "right") },
      { id: "c-ikkaDa", front: "audio", ...L("ఇక్కడ", "ikkaDa", "here") },
    ],
    story: {
      lines: [
        L("ఆటోలో ఇంటికి వెళ్తాను.", "aaTolo inTiki veLtaanu.", "I go home by auto.", "auto"),
        L("ఎడమ వైపు వెళ్ళండి.", "eDama vaipu veLLanDi.", "Please go left.", "left"),
        L("కుడి వైపు వెళ్ళండి.", "kuDi vaipu veLLanDi.", "Please go right.", "right"),
        L("ఇక్కడ ఆగండి.", "ikkaDa aaganDi.", "Please stop here.", "home"),
      ],
    },
  }),
  lesson({
    id: "l24",
    unitId: "u5",
    title: "Wait, call, later",
    goal: "Ask someone to wait, call, or come later.",
    image: "phone",
    ear: {
      contrast: "dental-retroflex",
      prompt: "Same or different?",
      trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
    },
    scene: {
      intro: "A short phone plan.",
      lines: [
        L("ఒక నిమిషం ఆగండి.", "oka nimisham aaganDi.", "Please wait a minute.", "wait"),
        L("ఫోన్ చేయండి.", "phon ceeyanDi.", "Please call.", "phone"),
        L("నేను తర్వాత వస్తాను.", "neenu tarvaata vastaanu.", "I will come later.", "come"),
        L("రేపు ఫోన్ చేయండి.", "reepu phon ceeyanDi.", "Please call tomorrow.", "phone"),
      ],
      questions: [
        { say: "ఒక నిమిషం ఆగండి.", answer: "wait", choices: ["wait", "come", "rice"] },
        { say: "ఫోన్ చేయండి.", answer: "phone", choices: ["phone", "shop", "song"] },
        { say: "నేను తర్వాత వస్తాను.", answer: "come", choices: ["come", "sit", "bus"] },
      ],
    },
    pattern: {
      frame: "___ చేయండి / తర్వాత ___",
      roman: "___ ceeyanDi / tarvaata ___",
      tip: "తర్వాత = later. ఫోన్ చేయండి = please call.",
      items: [
        L("ఫోన్ చేయండి.", "phon ceeyanDi.", "Please call.", "phone"),
        L("నేను తర్వాత వస్తాను.", "neenu tarvaata vastaanu.", "I will come later.", "come"),
        L("ఒక నిమిషం ఆగండి.", "oka nimisham aaganDi.", "Please wait a minute.", "wait"),
      ],
    },
    speak: {
      repeats: [L("నేను తర్వాత వస్తాను.", "neenu tarvaata vastaanu.", "I will come later.")],
      prompt: "Say that you will come later.",
      accept: ["neenu tarvaata vastaanu", "nenu tarvata vastanu", "నేను తర్వాత వస్తాను"],
    },
    cards: [
      { id: "c-tarvaata", front: "audio", ...L("తర్వాత", "tarvaata", "later") },
      { id: "c-phon", front: "picture", ...L("ఫోన్ చేయండి", "phon ceeyanDi", "please call", "phone") },
    ],
    story: {
      lines: [
        L("నమస్కారం.", "namaskaaram.", "Hello.", "greet"),
        L("ఒక నిమిషం ఆగండి.", "oka nimisham aaganDi.", "Please wait a minute.", "wait"),
        L("నేను తర్వాత వస్తాను.", "neenu tarvaata vastaanu.", "I will come later.", "come"),
        L("రేపు ఫోన్ చేయండి.", "reepu phon ceeyanDi.", "Please call tomorrow.", "phone"),
      ],
    },
  }),
  lesson({
    id: "l25",
    unitId: "u5",
    title: "Help and time check",
    goal: "Say you are not well, ask for a doctor, and say when you will come.",
    image: "doctor",
    checkpoint: true,
    ear: {
      contrast: "short-long-vowel",
      prompt: "Same or different?",
      trials: [
        { a: "కల", b: "కాలు", same: false, hint: "kala / kaalu" },
        { a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" },
      ],
    },
    scene: {
      intro: "A short help scene. Listen, then tap.",
      lines: [
        L("నాకు బాగోలేదు.", "naaku baagoleedu.", "I am not well.", "sick"),
        L("డాక్టర్ కావాలి.", "DaakTar kaavaali.", "I need a doctor.", "doctor"),
        L("నేను తర్వాత వస్తాను.", "neenu tarvaata vastaanu.", "I will come later.", "come"),
        L("ఇక్కడ ఆగండి.", "ikkaDa aaganDi.", "Please stop here.", "places"),
      ],
      questions: [
        { say: "నాకు బాగోలేదు.", answer: "sick", choices: ["sick", "well", "shop"] },
        { say: "డాక్టర్ కావాలి.", answer: "doctor", choices: ["doctor", "coffee", "bus"] },
        { say: "నేను తర్వాత వస్తాను.", answer: "come", choices: ["come", "rice", "song"] },
      ],
    },
    pattern: {
      frame: "నాకు ___ . నేను తర్వాత ___",
      roman: "naaku ___ . neenu tarvaata ___",
      tip: "Recycle not-well, doctor, and later in one turn.",
      items: [
        L("నాకు బాగోలేదు.", "naaku baagoleedu.", "I am not well.", "sick"),
        L("డాక్టర్ కావాలి.", "DaakTar kaavaali.", "I need a doctor.", "doctor"),
        L("నేను తర్వాత వస్తాను.", "neenu tarvaata vastaanu.", "I will come later.", "come"),
      ],
    },
    speak: {
      repeats: [L("నాకు బాగోలేదు. డాక్టర్ కావాలి.", "naaku baagoleedu. DaakTar kaavaali.", "I am not well. I need a doctor.")],
      prompt: "Say you are not well and that you need a doctor.",
      accept: ["naaku baagoleedu", "DaakTar kaavaali", "నాకు బాగోలేదు", "డాక్టర్ కావాలి"],
    },
    cards: [
      { id: "c-help-later", front: "audio", ...L("నేను తర్వాత వస్తాను", "neenu tarvaata vastaanu", "I will come later") },
    ],
    story: {
      lines: [
        L("ఎలా ఉన్నారు?", "elaa unnaaru?", "How are you?", "greet"),
        L("నాకు బాగోలేదు. డాక్టర్ కావాలి.", "naaku baagoleedu. DaakTar kaavaali.", "I am not well. I need a doctor.", "doctor"),
        L("ఇక్కడ ఆగండి.", "ikkaDa aaganDi.", "Please stop here.", "places"),
        L("నేను తర్వాత వస్తాను.", "neenu tarvaata vastaanu.", "I will come later.", "come"),
      ],
    },
    cando: {
      listen: "నాకు బాగోలేదు. డాక్టర్ కావాలి. నేను తర్వాత వస్తాను.",
      listenAnswer: "doctor",
      listenChoices: ["not well, needs a doctor, will come later", "buying coffee at a shop", "counting to five"],
      speakPrompt: "Say you are not well, ask for a doctor, and say you will come later.",
      speakAccept: [
        ["naaku baagoleedu", "naku bagoledu", "నాకు బాగోలేదు"],
        ["DaakTar kaavaali", "doctor kavali", "డాక్టర్ కావాలి"],
        ["tarvaata vastaanu", "tarvata vastanu", "తర్వాత వస్తాను", "నేను తర్వాత వస్తాను"],
      ],
    },
  }),
  ...moreUnits(lesson, L),
];

const FOLLOW_UPS = {
  l01: { ask: L("ఇది ఏమిటి?", "idi eemiTi?", "What is this?", "water"), prompt: "Answer: this is water.", accept: ["idi niillu", "idi nillu", "ఇది నీళ్ళు", "ఇది నీళ్లు"] },
  l02: { ask: L("అది ఏమిటి?", "adi eemiTi?", "What is that?", "song"), prompt: "Answer: that is a song.", accept: ["adi paaTa", "adi paaṭa", "అది పాట"] },
  l03: { ask: L("ఎలా ఉన్నారు?", "elaa unnaaru?", "How are you?", "greet"), prompt: "Answer that you are well.", accept: ["baagunnaanu", "bagunnanu", "బాగున్నాను"] },
  l04: { ask: L("అర్థం అయిందా?", "artham ayindaa?", "Did you understand?", "confused"), prompt: "Say that you did not understand.", accept: ["artham kaaledu", "ardham kaaledu", "అర్థం కాలేదు"] },
  l05: { ask: L("ఏం కావాలి?", "eem kaavaali?", "What do you want?", "water"), prompt: "Say that you want water.", accept: ["naaku niillu kaavaali", "naku nillu kavali", "నాకు నీళ్ళు కావాలి"] },
  l06: { ask: L("ఏం చేయాలి?", "eem ceeyaali?", "What should I do?", "sit"), prompt: "Ask them to please sit.", accept: ["kuurconDi", "kurchondi", "కూర్చోండి"] },
  l07: { ask: L("ఏం కావాలి?", "eem kaavaali?", "What do you want?", "water"), prompt: "Greet, then ask for water.", accept: ["naaku niillu kaavaali", "naku nillu kavali", "నాకు నీళ్ళు కావాలి"] },
  l08: { ask: L("ఇది ఎవరు?", "idi evaru?", "Who is this?", "mother"), prompt: "Answer: this is my mother.", accept: ["idi maa amma", "idi ma amma", "ఇది మా అమ్మ"] },
  l09: { ask: L("టీ కావాలా?", "Tii kaavaalaa?", "Do you want tea?", "tea"), prompt: "Say that you do not want tea.", accept: ["Tii vaddu", "tea vaddu", "టీ వద్దు", "నాకు టీ వద్దు"] },
  l10: { ask: L("బస్సు ఉందా?", "bassu undaa?", "Is there a bus?", "bus"), prompt: "Say that there is no bus.", accept: ["bassu leedu", "bus ledu", "బస్సు లేదు"] },
  l11: { ask: L("ఇది ఏమిటి?", "idi eemiTi?", "What is this?", "coffee"), prompt: "Answer: this is coffee.", accept: ["idi kaafii", "idi coffee", "ఇది కాఫీ"] },
  l12: { ask: L("కాఫీ ఉందా?", "kaafii undaa?", "Is there coffee?", "coffee"), prompt: "Say that there is no coffee.", accept: ["kaafii leedu", "coffee ledu", "కాఫీ లేదు"] },
  l13: { ask: L("మీరు ఎక్కడికి వెళ్తున్నారు?", "meeru ekkaDiki veLtunnaaru?", "Where are you going?", "home"), prompt: "Say that you are going home.", accept: ["neenu inTiki veLtaanu", "nenu intiki veltanu", "నేను ఇంటికి వెళ్తాను"] },
  l14: { ask: L("మీరు ఎక్కడికి వెళ్తున్నారు?", "meeru ekkaDiki veLtunnaaru?", "Where are you going?", "home"), prompt: "Say that you are going home.", accept: ["neenu inTiki veLtaanu", "nenu intiki veltanu", "నేను ఇంటికి వెళ్తాను"] },
  l15: { ask: L("ఏం తాగుతారు?", "eem taagutaaru?", "What do you drink?", "coffee"), prompt: "Say that you drink coffee.", accept: ["neenu kaafii taagutaanu", "nenu coffee tagutanu", "నేను కాఫీ తాగుతాను"] },
  l16: { ask: L("మీరు ఎక్కడికి వెళ్తున్నారు?", "meeru ekkaDiki veLtunnaaru?", "Where are you going?", "office"), prompt: "Say that you are going to the office.", accept: ["neenu aafiisuki veLtaanu", "nenu office ki veltanu", "నేను ఆఫీసుకి వెళ్తాను"] },
  l17: { ask: L("ఏం తిన్నారు?", "eem tinnaaru?", "What did you eat?", "rice"), prompt: "Say that you ate a meal.", accept: ["neenu annam tinnaanu", "nenu annam tinnanau", "నేను అన్నం తిన్నాను"] },
  l18: { ask: L("రేపు ఏం చేస్తారు?", "reepu eem ceestaaru?", "What will you do tomorrow?", "come"), prompt: "Say that you will come tomorrow.", accept: ["reepu neenu vastaanu", "repu nenu vastanu", "రేపు నేను వస్తాను"] },
  l19: { ask: L("మనం వెళ్దామా?", "manam veLdaamaa?", "Shall we go?", "we"), prompt: "Invite the other person: let's go.", accept: ["manam veLdaam", "manam veldam", "మనం వెళ్దాం"] },
  l20: { ask: L("ఏం కావాలి?", "eem kaavaali?", "What do you want?", "shop"), prompt: "Ask them to give this.", accept: ["idi ivvanDi", "idi ivvandi", "ఇది ఇవ్వండి"] },
  l21: { ask: L("ఎప్పుడు వస్తారు?", "eppuDu vastaaru?", "When will you come?", "come"), prompt: "Say that you will come now.", accept: ["neenu ippuDu vastaanu", "nenu ippudu vastanu", "నేను ఇప్పుడు వస్తాను"] },
  l22: { ask: L("ఏం కావాలి?", "eem kaavaali?", "What do you need?", "doctor"), prompt: "Say that you need a doctor.", accept: ["DaakTar kaavaali", "doctor kavali", "డాక్టర్ కావాలి"] },
  l23: { ask: L("ఎక్కడ ఆగాలి?", "ekkaDa aagaali?", "Where should I stop?", "places"), prompt: "Ask them to stop here.", accept: ["ikkaDa aaganDi", "ikkada agandi", "ఇక్కడ ఆగండి"] },
  l24: { ask: L("ఎప్పుడు వస్తారు?", "eppuDu vastaaru?", "When will you come?", "come"), prompt: "Say that you will come later.", accept: ["neenu tarvaata vastaanu", "nenu tarvata vastanu", "నేను తర్వాత వస్తాను"] },
  l25: { ask: L("ఎప్పుడు వస్తారు?", "eppuDu vastaaru?", "When will you come?", "come"), prompt: "Say that you will come later.", accept: ["neenu tarvaata vastaanu", "nenu tarvata vastanu", "నేను తర్వాత వస్తాను"] },
  ...MORE_FOLLOW_UPS,
};

const PICTURE_POOL = ["water", "rice", "coffee", "tea", "shirt", "song", "temple", "hello", "well", "yes", "no", "confused", "wait", "come", "sit", "mother", "father", "brother", "sister", "want", "seat", "bus", "home", "office", "go", "we", "shop", "auto", "numbers", "greet", "slow", "talk", "morning", "evening", "sick", "medicine", "doctor", "left", "right", "places", "phone", "kitchen", "bedroom", "bathroom", "door", "light", "window", "meal", "spicy", "sweet", "bank", "station", "train", "ticket", "lost"];

function addSceneQuestion(item, line) {
  if (!line?.image || item.scene.questions.some((q) => q.say === line.te)) return false;
  const distractors = PICTURE_POOL.filter((key) => key !== line.image).slice(0, 2);
  item.scene.questions.push({ say: line.te, answer: line.image, choices: [line.image, ...distractors] });
  return true;
}

function thickenLesson(item) {
  for (const line of item.scene.lines) {
    if (item.scene.questions.length >= 3) break;
    addSceneQuestion(item, line);
  }
  const storyTexts = new Set(item.story.lines.map((line) => line.te));
  const storyPool = [...item.scene.lines, ...item.pattern.items, ...item.speak.repeats];
  for (const line of storyPool) {
    if (item.story.lines.length >= 5) break;
    if (!line?.te || storyTexts.has(line.te)) continue;
    item.story.lines.push(line);
    storyTexts.add(line.te);
  }
  if (!item.speak.followUp && FOLLOW_UPS[item.id]) item.speak.followUp = FOLLOW_UPS[item.id];
}

lessons.forEach(thickenLesson);

const course = {
  title: "Telugu for PC",
  variety: "Spoken Standard Telugu",
  reviewStatus: "pending-native-review",
  units: [
    { id: "u1", title: "Sound and survival", cando: "Greet someone, ask for water, and say you did not understand." },
    { id: "u2", title: "People and wants", cando: "Name a family member, ask for something, and say it is not there." },
    { id: "u3", title: "Places and movement", cando: "Say where you are going and ask where someone is going." },
    { id: "u4", title: "Past, plans, and we", cando: "Buy one item, tell an auto where to go, and greet at home." },
    { id: "u5", title: "Time, health, and help", cando: "Say you are not well, ask for a doctor, and say when you will come." },
    { id: "u6", title: "Home and routine", cando: "Name a room, say you get up in the morning, and ask someone to open the door." },
    { id: "u7", title: "Food and meals", cando: "Say you are hungry, that the food is tasty, and ask for a little more." },
    { id: "u8", title: "Town and getting around", cando: "Ask where the station is, buy a ticket, and say you go by train." },
  ],
  lessons,
};

writeFileSync(join(root, "content", "course.json"), JSON.stringify(course, null, 2), "utf8");
console.log(`Wrote ${lessons.length} lessons`);
