export function moreUnits(lesson, L) {
  return [
    lesson({
      id: "l26",
      unitId: "u6",
      title: "Rooms in the house",
      goal: "Name the kitchen, bedroom, and bathroom.",
      image: "home",
      ear: {
        contrast: "short-long-vowel",
        prompt: "Same or different?",
        trials: [
          { a: "గది", b: "గది", same: true, hint: "gadi" },
          { a: "కల", b: "కాలు", same: false, hint: "kala / kaalu" },
        ],
      },
      scene: {
        intro: "A house with three rooms. Listen, then tap.",
        lines: [
          L("ఇది వంటగది.", "idi vaNTagadi.", "This is the kitchen.", "kitchen"),
          L("ఇది పడకగది.", "idi paDakagadi.", "This is the bedroom.", "bedroom"),
          L("ఇది స్నానాల గది.", "idi snaanaala gadi.", "This is the bathroom.", "bathroom"),
          L("వంటగది ఎక్కడ ఉంది?", "vaNTagadi ekkaDa undi?", "Where is the kitchen?", "kitchen"),
        ],
        questions: [
          { say: "ఇది వంటగది.", answer: "kitchen", choices: ["kitchen", "bedroom", "bathroom"] },
          { say: "ఇది పడకగది.", answer: "bedroom", choices: ["bedroom", "kitchen", "home"] },
          { say: "ఇది స్నానాల గది.", answer: "bathroom", choices: ["bathroom", "kitchen", "shop"] },
        ],
      },
      pattern: {
        frame: "ఇది ___",
        roman: "idi ___",
        tip: "గది = room. వంటగది = kitchen. పడకగది = bedroom.",
        items: [
          L("ఇది వంటగది.", "idi vaNTagadi.", "This is the kitchen.", "kitchen"),
          L("ఇది పడకగది.", "idi paDakagadi.", "This is the bedroom.", "bedroom"),
          L("ఇది స్నానాల గది.", "idi snaanaala gadi.", "This is the bathroom.", "bathroom"),
        ],
      },
      speak: {
        repeats: [L("ఇది వంటగది.", "idi vaNTagadi.", "This is the kitchen.")],
        prompt: "Say: this is the kitchen.",
        accept: ["idi vaNTagadi", "idi vantagadi", "ఇది వంటగది"],
      },
      cards: [
        { id: "c-vaNTagadi", front: "picture", ...L("వంటగది", "vaNTagadi", "kitchen", "kitchen") },
        { id: "c-paDakagadi", front: "picture", ...L("పడకగది", "paDakagadi", "bedroom", "bedroom") },
        { id: "c-snaanam", front: "picture", ...L("స్నానాల గది", "snaanaala gadi", "bathroom", "bathroom") },
      ],
      story: {
        lines: [
          L("ఇది మా ఇల్లు.", "idi maa illu.", "This is our house.", "home"),
          L("ఇది వంటగది.", "idi vaNTagadi.", "This is the kitchen.", "kitchen"),
          L("ఇది పడకగది.", "idi paDakagadi.", "This is the bedroom.", "bedroom"),
          L("ఇది స్నానాల గది.", "idi snaanaala gadi.", "This is the bathroom.", "bathroom"),
        ],
      },
    }),
    lesson({
      id: "l27",
      unitId: "u6",
      title: "Morning routine",
      goal: "Say that you get up, bathe, and go to sleep.",
      image: "morning",
      ear: {
        contrast: "dental-retroflex",
        prompt: "Same or different?",
        trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
      },
      scene: {
        intro: "A morning at home.",
        lines: [
          L("నేను ఉదయం లేస్తాను.", "neenu udayam leestaanu.", "I get up in the morning.", "morning"),
          L("నేను స్నానం చేస్తాను.", "neenu snaanam ceestaanu.", "I take a bath.", "bathroom"),
          L("నేను కాఫీ తాగుతాను.", "neenu kaafii taagutaanu.", "I drink coffee.", "coffee"),
          L("నేను రాత్రి పడుకుంటాను.", "neenu raatri paDukunTaanu.", "I go to sleep at night.", "bedroom"),
        ],
        questions: [
          { say: "నేను ఉదయం లేస్తాను.", answer: "morning", choices: ["morning", "bedroom", "shop"] },
          { say: "నేను స్నానం చేస్తాను.", answer: "bathroom", choices: ["bathroom", "coffee", "bus"] },
          { say: "నేను రాత్రి పడుకుంటాను.", answer: "bedroom", choices: ["bedroom", "kitchen", "song"] },
        ],
      },
      pattern: {
        frame: "నేను ___",
        roman: "neenu ___",
        tip: "లేస్తాను = I get up. స్నానం చేస్తాను = I bathe. పడుకుంటాను = I go to sleep.",
        items: [
          L("నేను ఉదయం లేస్తాను.", "neenu udayam leestaanu.", "I get up in the morning.", "morning"),
          L("నేను స్నానం చేస్తాను.", "neenu snaanam ceestaanu.", "I take a bath.", "bathroom"),
          L("నేను రాత్రి పడుకుంటాను.", "neenu raatri paDukunTaanu.", "I go to sleep at night.", "bedroom"),
        ],
      },
      speak: {
        repeats: [L("నేను ఉదయం లేస్తాను.", "neenu udayam leestaanu.", "I get up in the morning.")],
        prompt: "Say that you get up in the morning.",
        accept: ["neenu udayam leestaanu", "nenu udayam lestanu", "నేను ఉదయం లేస్తాను"],
      },
      cards: [
        { id: "c-leestaanu", front: "audio", ...L("లేస్తాను", "leestaanu", "I get up") },
        { id: "c-snaanam-cees", front: "audio", ...L("స్నానం చేస్తాను", "snaanam ceestaanu", "I take a bath") },
        { id: "c-paDukunTaanu", front: "picture", ...L("పడుకుంటాను", "paDukunTaanu", "I go to sleep", "bedroom") },
      ],
      story: {
        lines: [
          L("ఇప్పుడు ఉదయం.", "ippuDu udayam.", "It is morning now.", "morning"),
          L("నేను ఉదయం లేస్తాను.", "neenu udayam leestaanu.", "I get up in the morning.", "morning"),
          L("నేను స్నానం చేస్తాను.", "neenu snaanam ceestaanu.", "I take a bath.", "bathroom"),
          L("నేను కాఫీ తాగుతాను.", "neenu kaafii taagutaanu.", "I drink coffee.", "coffee"),
        ],
      },
    }),
    lesson({
      id: "l28",
      unitId: "u6",
      title: "Door, light, window",
      goal: "Ask someone to open the door, turn on the light, or close the window.",
      image: "door",
      ear: {
        contrast: "short-long-vowel",
        prompt: "Same or different?",
        trials: [{ a: "పులి", b: "పూలు", same: false, hint: "puli / puulu" }],
      },
      scene: {
        intro: "Small requests inside the house.",
        lines: [
          L("తలుపు తెరవండి.", "talupu teravanDi.", "Please open the door.", "door"),
          L("లైట్ వేయండి.", "laiT veeyanDi.", "Please turn on the light.", "light"),
          L("కిటికీ మూయండి.", "kiTikii muuyanDi.", "Please close the window.", "window"),
          L("తలుపు మూయండి.", "talupu muuyanDi.", "Please close the door.", "door"),
        ],
        questions: [
          { say: "తలుపు తెరవండి.", answer: "door", choices: ["door", "light", "window"] },
          { say: "లైట్ వేయండి.", answer: "light", choices: ["light", "door", "coffee"] },
          { say: "కిటికీ మూయండి.", answer: "window", choices: ["window", "door", "bus"] },
        ],
      },
      pattern: {
        frame: "___ తెరవండి / మూయండి",
        roman: "___ teravanDi / muuyanDi",
        tip: "తెరవండి = please open. మూయండి = please close. వేయండి = please put / turn on.",
        items: [
          L("తలుపు తెరవండి.", "talupu teravanDi.", "Please open the door.", "door"),
          L("కిటికీ మూయండి.", "kiTikii muuyanDi.", "Please close the window.", "window"),
          L("లైట్ వేయండి.", "laiT veeyanDi.", "Please turn on the light.", "light"),
        ],
      },
      speak: {
        repeats: [L("తలుపు తెరవండి.", "talupu teravanDi.", "Please open the door.")],
        prompt: "Ask someone to open the door.",
        accept: ["talupu teravanDi", "talupu teravandi", "తలుపు తెరవండి"],
      },
      cards: [
        { id: "c-talupu", front: "picture", ...L("తలుపు", "talupu", "door", "door") },
        { id: "c-laiT", front: "picture", ...L("లైట్", "laiT", "light", "light") },
        { id: "c-kiTikii", front: "picture", ...L("కిటికీ", "kiTikii", "window", "window") },
      ],
      story: {
        lines: [
          L("రండి.", "ranDi.", "Please come.", "come"),
          L("తలుపు తెరవండి.", "talupu teravanDi.", "Please open the door.", "door"),
          L("లైట్ వేయండి.", "laiT veeyanDi.", "Please turn on the light.", "light"),
          L("కూర్చోండి.", "kuurconDi.", "Please sit.", "sit"),
        ],
      },
    }),
    lesson({
      id: "l29",
      unitId: "u6",
      title: "House work",
      goal: "Say that you clean the house and wash clothes.",
      image: "home",
      ear: {
        contrast: "dental-retroflex",
        prompt: "Same or different?",
        trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
      },
      scene: {
        intro: "Work around the house.",
        lines: [
          L("నేను ఇల్లు శుభ్రం చేస్తాను.", "neenu illu shubhram ceestaanu.", "I clean the house.", "home"),
          L("నేను బట్టలు ఉతుకుతాను.", "neenu baTTalu utukutaanu.", "I wash clothes.", "shirt"),
          L("అమ్మ వంట చేస్తుంది.", "amma vaNTa ceestundi.", "Mother cooks.", "kitchen"),
          L("నేను సాయం చేస్తాను.", "neenu saayam ceestaanu.", "I help.", "want"),
        ],
        questions: [
          { say: "నేను ఇల్లు శుభ్రం చేస్తాను.", answer: "home", choices: ["home", "shop", "bus"] },
          { say: "నేను బట్టలు ఉతుకుతాను.", answer: "shirt", choices: ["shirt", "rice", "song"] },
          { say: "అమ్మ వంట చేస్తుంది.", answer: "kitchen", choices: ["kitchen", "bedroom", "auto"] },
        ],
      },
      pattern: {
        frame: "నేను ___ చేస్తాను",
        roman: "neenu ___ ceestaanu",
        tip: "చేస్తాను = I do. శుభ్రం చేస్తాను = I clean.",
        items: [
          L("నేను ఇల్లు శుభ్రం చేస్తాను.", "neenu illu shubhram ceestaanu.", "I clean the house.", "home"),
          L("నేను సాయం చేస్తాను.", "neenu saayam ceestaanu.", "I help.", "want"),
          L("అమ్మ వంట చేస్తుంది.", "amma vaNTa ceestundi.", "Mother cooks.", "kitchen"),
        ],
      },
      speak: {
        repeats: [L("నేను ఇల్లు శుభ్రం చేస్తాను.", "neenu illu shubhram ceestaanu.", "I clean the house.")],
        prompt: "Say that you clean the house.",
        accept: ["neenu illu shubhram ceestaanu", "nenu illu subram cestanu", "నేను ఇల్లు శుభ్రం చేస్తాను"],
      },
      cards: [
        { id: "c-shubhram", front: "audio", ...L("శుభ్రం చేస్తాను", "shubhram ceestaanu", "I clean") },
        { id: "c-utukutaanu", front: "picture", ...L("ఉతుకుతాను", "utukutaanu", "I wash clothes", "shirt") },
      ],
      story: {
        lines: [
          L("ఇది మా ఇల్లు.", "idi maa illu.", "This is our house.", "home"),
          L("అమ్మ వంట చేస్తుంది.", "amma vaNTa ceestundi.", "Mother cooks.", "kitchen"),
          L("నేను సాయం చేస్తాను.", "neenu saayam ceestaanu.", "I help.", "want"),
          L("నేను ఇల్లు శుభ్రం చేస్తాను.", "neenu illu shubhram ceestaanu.", "I clean the house.", "home"),
        ],
      },
    }),
    lesson({
      id: "l30",
      unitId: "u6",
      title: "Home check",
      goal: "Name a room, say your morning routine, and ask someone to open the door.",
      image: "home",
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
        intro: "A short home scene. Listen, then tap.",
        lines: [
          L("ఇది వంటగది.", "idi vaNTagadi.", "This is the kitchen.", "kitchen"),
          L("నేను ఉదయం లేస్తాను.", "neenu udayam leestaanu.", "I get up in the morning.", "morning"),
          L("తలుపు తెరవండి.", "talupu teravanDi.", "Please open the door.", "door"),
          L("నేను ఇల్లు శుభ్రం చేస్తాను.", "neenu illu shubhram ceestaanu.", "I clean the house.", "home"),
        ],
        questions: [
          { say: "ఇది వంటగది.", answer: "kitchen", choices: ["kitchen", "shop", "bus"] },
          { say: "తలుపు తెరవండి.", answer: "door", choices: ["door", "coffee", "song"] },
          { say: "నేను ఉదయం లేస్తాను.", answer: "morning", choices: ["morning", "auto", "rice"] },
        ],
      },
      pattern: {
        frame: "ఇది ___ . నేను ___",
        roman: "idi ___ . neenu ___",
        tip: "Recycle room names and home verbs in one turn.",
        items: [
          L("ఇది వంటగది.", "idi vaNTagadi.", "This is the kitchen.", "kitchen"),
          L("నేను ఉదయం లేస్తాను.", "neenu udayam leestaanu.", "I get up in the morning.", "morning"),
          L("తలుపు తెరవండి.", "talupu teravanDi.", "Please open the door.", "door"),
        ],
      },
      speak: {
        repeats: [L("ఇది వంటగది. తలుపు తెరవండి.", "idi vaNTagadi. talupu teravanDi.", "This is the kitchen. Please open the door.")],
        prompt: "Name the kitchen, then ask someone to open the door.",
        accept: ["idi vaNTagadi", "talupu teravanDi", "ఇది వంటగది", "తలుపు తెరవండి"],
      },
      cards: [{ id: "c-home-check", front: "audio", ...L("తలుపు తెరవండి", "talupu teravanDi", "please open the door") }],
      story: {
        lines: [
          L("నమస్కారం. రండి.", "namaskaaram. ranDi.", "Hello. Please come.", "greet"),
          L("తలుపు తెరవండి.", "talupu teravanDi.", "Please open the door.", "door"),
          L("ఇది వంటగది.", "idi vaNTagadi.", "This is the kitchen.", "kitchen"),
          L("నేను ఉదయం లేస్తాను.", "neenu udayam leestaanu.", "I get up in the morning.", "morning"),
        ],
      },
      cando: {
        listen: "ఇది వంటగది. నేను ఉదయం లేస్తాను. తలుపు తెరవండి.",
        listenAnswer: "kitchen",
        listenChoices: ["names the kitchen, gets up in the morning, asks to open the door", "buys a train ticket", "counts old shirts"],
        speakPrompt: "Name the kitchen, say you get up in the morning, and ask someone to open the door.",
        speakAccept: [
          ["idi vaNTagadi", "vaNTagadi", "ఇది వంటగది", "వంటగది"],
          ["udayam leestaanu", "ఉదయం లేస్తాను", "నేను ఉదయం లేస్తాను"],
          ["talupu teravanDi", "talupu teravandi", "తలుపు తెరవండి"],
        ],
      },
    }),
    lesson({
      id: "l31",
      unitId: "u7",
      title: "Hungry and meals",
      goal: "Say you are hungry and name breakfast or a meal.",
      image: "meal",
      ear: {
        contrast: "short-long-vowel",
        prompt: "Same or different?",
        trials: [{ a: "కల", b: "కాలు", same: false, hint: "kala / kaalu" }],
      },
      scene: {
        intro: "Meal time at home.",
        lines: [
          L("నాకు ఆకలిగా ఉంది.", "naaku aakaligaa undi.", "I am hungry.", "meal"),
          L("టిఫిన్ చేద్దాం.", "Tifin ceddaam.", "Let's have breakfast.", "meal"),
          L("భోజనం రెడీ.", "bhojanam reDii.", "The meal is ready.", "rice"),
          L("నేను అన్నం తింటాను.", "neenu annam tinTaanu.", "I eat a meal.", "rice"),
        ],
        questions: [
          { say: "నాకు ఆకలిగా ఉంది.", answer: "meal", choices: ["meal", "bus", "song"] },
          { say: "భోజనం రెడీ.", answer: "rice", choices: ["rice", "shop", "door"] },
          { say: "టిఫిన్ చేద్దాం.", answer: "meal", choices: ["meal", "auto", "temple"] },
        ],
      },
      pattern: {
        frame: "నాకు ___ ఉంది",
        roman: "naaku ___ undi",
        tip: "ఆకలిగా ఉంది = is hungry. భోజనం = a meal. టిఫిన్ = breakfast / snack.",
        items: [
          L("నాకు ఆకలిగా ఉంది.", "naaku aakaligaa undi.", "I am hungry.", "meal"),
          L("భోజనం రెడీ.", "bhojanam reDii.", "The meal is ready.", "rice"),
          L("టిఫిన్ చేద్దాం.", "Tifin ceddaam.", "Let's have breakfast.", "meal"),
        ],
      },
      speak: {
        repeats: [L("నాకు ఆకలిగా ఉంది.", "naaku aakaligaa undi.", "I am hungry.")],
        prompt: "Say that you are hungry.",
        accept: ["naaku aakaligaa undi", "naku akaliga undi", "నాకు ఆకలిగా ఉంది"],
      },
      cards: [
        { id: "c-aakali", front: "audio", ...L("ఆకలిగా ఉంది", "aakaligaa undi", "hungry") },
        { id: "c-bhojanam", front: "picture", ...L("భోజనం", "bhojanam", "meal", "rice") },
        { id: "c-Tifin", front: "picture", ...L("టిఫిన్", "Tifin", "breakfast", "meal") },
      ],
      story: {
        lines: [
          L("నమస్కారం.", "namaskaaram.", "Hello.", "greet"),
          L("నాకు ఆకలిగా ఉంది.", "naaku aakaligaa undi.", "I am hungry.", "meal"),
          L("భోజనం రెడీ.", "bhojanam reDii.", "The meal is ready.", "rice"),
          L("నేను అన్నం తింటాను.", "neenu annam tinTaanu.", "I eat a meal.", "rice"),
        ],
      },
    }),
    lesson({
      id: "l32",
      unitId: "u7",
      title: "Taste",
      goal: "Say that food is tasty, spicy, or sweet.",
      image: "food",
      ear: {
        contrast: "dental-retroflex",
        prompt: "Same or different?",
        trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
      },
      scene: {
        intro: "Tasting food.",
        lines: [
          L("ఇది రుచిగా ఉంది.", "idi rucigaa undi.", "This is tasty.", "food"),
          L("ఇది కారంగా ఉంది.", "idi kaaramgaa undi.", "This is spicy.", "spicy"),
          L("ఇది తీపిగా ఉంది.", "idi tiipigaa undi.", "This is sweet.", "sweet"),
          L("కారం తక్కువ వేయండి.", "kaaram takkuva veeyanDi.", "Please put less chili.", "spicy"),
        ],
        questions: [
          { say: "ఇది రుచిగా ఉంది.", answer: "food", choices: ["food", "bus", "door"] },
          { say: "ఇది కారంగా ఉంది.", answer: "spicy", choices: ["spicy", "sweet", "coffee"] },
          { say: "ఇది తీపిగా ఉంది.", answer: "sweet", choices: ["sweet", "spicy", "shop"] },
        ],
      },
      pattern: {
        frame: "ఇది ___ ఉంది",
        roman: "idi ___ undi",
        tip: "రుచిగా = tasty. కారంగా = spicy. తీపిగా = sweet.",
        items: [
          L("ఇది రుచిగా ఉంది.", "idi rucigaa undi.", "This is tasty.", "food"),
          L("ఇది కారంగా ఉంది.", "idi kaaramgaa undi.", "This is spicy.", "spicy"),
          L("ఇది తీపిగా ఉంది.", "idi tiipigaa undi.", "This is sweet.", "sweet"),
        ],
      },
      speak: {
        repeats: [L("ఇది రుచిగా ఉంది.", "idi rucigaa undi.", "This is tasty.")],
        prompt: "Say that this is tasty.",
        accept: ["idi rucigaa undi", "idi ruchiga undi", "ఇది రుచిగా ఉంది"],
      },
      cards: [
        { id: "c-ruci", front: "audio", ...L("రుచిగా ఉంది", "rucigaa undi", "tasty") },
        { id: "c-kaaram", front: "picture", ...L("కారంగా ఉంది", "kaaramgaa undi", "spicy", "spicy") },
        { id: "c-tiipi", front: "picture", ...L("తీపిగా ఉంది", "tiipigaa undi", "sweet", "sweet") },
      ],
      story: {
        lines: [
          L("భోజనం రెడీ.", "bhojanam reDii.", "The meal is ready.", "rice"),
          L("ఇది రుచిగా ఉంది.", "idi rucigaa undi.", "This is tasty.", "food"),
          L("ఇది కారంగా ఉంది.", "idi kaaramgaa undi.", "This is spicy.", "spicy"),
          L("కారం తక్కువ వేయండి.", "kaaram takkuva veeyanDi.", "Please put less chili.", "spicy"),
        ],
      },
    }),
    lesson({
      id: "l33",
      unitId: "u7",
      title: "At the table",
      goal: "Ask for a little more, or say that is enough.",
      image: "meal",
      ear: {
        contrast: "short-long-vowel",
        prompt: "Same or different?",
        trials: [{ a: "పులి", b: "పూలు", same: false, hint: "puli / puulu" }],
      },
      scene: {
        intro: "Someone is serving food.",
        lines: [
          L("ఇంకొంచెం వేయండి.", "inkoncem veeyanDi.", "Please serve a little more.", "rice"),
          L("చాలు.", "caalu.", "That is enough.", "yes"),
          L("నీళ్ళు ఇవ్వండి.", "niillu ivvanDi.", "Please give water.", "water"),
          L("కూర్చోండి. తినండి.", "kuurconDi. tinanDi.", "Please sit. Please eat.", "sit"),
        ],
        questions: [
          { say: "ఇంకొంచెం వేయండి.", answer: "rice", choices: ["rice", "bus", "door"] },
          { say: "చాలు.", answer: "yes", choices: ["yes", "no", "shop"] },
          { say: "నీళ్ళు ఇవ్వండి.", answer: "water", choices: ["water", "coffee", "song"] },
        ],
      },
      pattern: {
        frame: "___ వేయండి / ఇవ్వండి",
        roman: "___ veeyanDi / ivvanDi",
        tip: "ఇంకొంచెం = a little more. చాలు = enough.",
        items: [
          L("ఇంకొంచెం వేయండి.", "inkoncem veeyanDi.", "Please serve a little more.", "rice"),
          L("నీళ్ళు ఇవ్వండి.", "niillu ivvanDi.", "Please give water.", "water"),
          L("చాలు.", "caalu.", "That is enough.", "yes"),
        ],
      },
      speak: {
        repeats: [L("ఇంకొంచెం వేయండి.", "inkoncem veeyanDi.", "Please serve a little more.")],
        prompt: "Ask them to serve a little more.",
        accept: ["inkoncem veeyanDi", "inkoncham veyandi", "ఇంకొంచెం వేయండి"],
      },
      cards: [
        { id: "c-inkoncem", front: "audio", ...L("ఇంకొంచెం", "inkoncem", "a little more") },
        { id: "c-caalu", front: "audio", ...L("చాలు", "caalu", "enough") },
      ],
      story: {
        lines: [
          L("కూర్చోండి. తినండి.", "kuurconDi. tinanDi.", "Please sit. Please eat.", "sit"),
          L("ఇంకొంచెం వేయండి.", "inkoncem veeyanDi.", "Please serve a little more.", "rice"),
          L("నీళ్ళు ఇవ్వండి.", "niillu ivvanDi.", "Please give water.", "water"),
          L("చాలు. ధన్యవాదాలు.", "caalu. dhanyavaadaalu.", "Enough. Thank you.", "yes"),
        ],
      },
    }),
    lesson({
      id: "l34",
      unitId: "u7",
      title: "I like this",
      goal: "Say what you like and what you do not like.",
      image: "want",
      ear: {
        contrast: "dental-retroflex",
        prompt: "Same or different?",
        trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
      },
      scene: {
        intro: "Talking about food you like.",
        lines: [
          L("నాకు ఇది ఇష్టం.", "naaku idi iShTam.", "I like this.", "want"),
          L("నాకు కారం ఇష్టం లేదు.", "naaku kaaram iShTam leedu.", "I do not like chili.", "spicy"),
          L("నాకు టీ ఇష్టం.", "naaku Tii iShTam.", "I like tea.", "tea"),
          L("మీకు ఏం ఇష్టం?", "miiku eem iShTam?", "What do you like?", "what"),
        ],
        questions: [
          { say: "నాకు ఇది ఇష్టం.", answer: "want", choices: ["want", "no", "bus"] },
          { say: "నాకు కారం ఇష్టం లేదు.", answer: "spicy", choices: ["spicy", "tea", "door"] },
          { say: "నాకు టీ ఇష్టం.", answer: "tea", choices: ["tea", "coffee", "shop"] },
        ],
      },
      pattern: {
        frame: "నాకు ___ ఇష్టం",
        roman: "naaku ___ iShTam",
        tip: "ఇష్టం = liked. ఇష్టం లేదు = not liked.",
        items: [
          L("నాకు ఇది ఇష్టం.", "naaku idi iShTam.", "I like this.", "want"),
          L("నాకు టీ ఇష్టం.", "naaku Tii iShTam.", "I like tea.", "tea"),
          L("నాకు కారం ఇష్టం లేదు.", "naaku kaaram iShTam leedu.", "I do not like chili.", "spicy"),
        ],
      },
      speak: {
        repeats: [L("నాకు ఇది ఇష్టం.", "naaku idi iShTam.", "I like this.")],
        prompt: "Say that you like this.",
        accept: ["naaku idi iShTam", "naku idi ishtam", "నాకు ఇది ఇష్టం"],
      },
      cards: [
        { id: "c-iShTam", front: "audio", ...L("ఇష్టం", "iShTam", "like") },
        { id: "c-iShTam-leedu", front: "audio", ...L("ఇష్టం లేదు", "iShTam leedu", "do not like") },
      ],
      story: {
        lines: [
          L("మీకు ఏం ఇష్టం?", "miiku eem iShTam?", "What do you like?", "what"),
          L("నాకు టీ ఇష్టం.", "naaku Tii iShTam.", "I like tea.", "tea"),
          L("నాకు కారం ఇష్టం లేదు.", "naaku kaaram iShTam leedu.", "I do not like chili.", "spicy"),
          L("ఇది రుచిగా ఉంది.", "idi rucigaa undi.", "This is tasty.", "food"),
        ],
      },
    }),
    lesson({
      id: "l35",
      unitId: "u7",
      title: "Meal check",
      goal: "Say you are hungry, that the food is tasty, and ask for a little more.",
      image: "meal",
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
        intro: "A short meal scene.",
        lines: [
          L("నాకు ఆకలిగా ఉంది.", "naaku aakaligaa undi.", "I am hungry.", "meal"),
          L("ఇది రుచిగా ఉంది.", "idi rucigaa undi.", "This is tasty.", "food"),
          L("ఇంకొంచెం వేయండి.", "inkoncem veeyanDi.", "Please serve a little more.", "rice"),
          L("నాకు ఇది ఇష్టం.", "naaku idi iShTam.", "I like this.", "want"),
        ],
        questions: [
          { say: "నాకు ఆకలిగా ఉంది.", answer: "meal", choices: ["meal", "bus", "door"] },
          { say: "ఇది రుచిగా ఉంది.", answer: "food", choices: ["food", "shop", "song"] },
          { say: "ఇంకొంచెం వేయండి.", answer: "rice", choices: ["rice", "auto", "light"] },
        ],
      },
      pattern: {
        frame: "నాకు ___ . ఇది ___",
        roman: "naaku ___ . idi ___",
        tip: "Recycle hungry, tasty, and a little more.",
        items: [
          L("నాకు ఆకలిగా ఉంది.", "naaku aakaligaa undi.", "I am hungry.", "meal"),
          L("ఇది రుచిగా ఉంది.", "idi rucigaa undi.", "This is tasty.", "food"),
          L("ఇంకొంచెం వేయండి.", "inkoncem veeyanDi.", "Please serve a little more.", "rice"),
        ],
      },
      speak: {
        repeats: [L("నాకు ఆకలిగా ఉంది. ఇది రుచిగా ఉంది.", "naaku aakaligaa undi. idi rucigaa undi.", "I am hungry. This is tasty.")],
        prompt: "Say you are hungry and that this is tasty.",
        accept: ["naaku aakaligaa undi", "idi rucigaa undi", "నాకు ఆకలిగా ఉంది", "ఇది రుచిగా ఉంది"],
      },
      cards: [{ id: "c-meal-check", front: "audio", ...L("ఇంకొంచెం వేయండి", "inkoncem veeyanDi", "please serve a little more") }],
      story: {
        lines: [
          L("నాకు ఆకలిగా ఉంది.", "naaku aakaligaa undi.", "I am hungry.", "meal"),
          L("భోజనం రెడీ.", "bhojanam reDii.", "The meal is ready.", "rice"),
          L("ఇది రుచిగా ఉంది.", "idi rucigaa undi.", "This is tasty.", "food"),
          L("ఇంకొంచెం వేయండి.", "inkoncem veeyanDi.", "Please serve a little more.", "rice"),
        ],
      },
      cando: {
        listen: "నాకు ఆకలిగా ఉంది. ఇది రుచిగా ఉంది. ఇంకొంచెం వేయండి.",
        listenAnswer: "hungry",
        listenChoices: ["hungry, says the food is tasty, asks for a little more", "asks where the station is", "names a bedroom"],
        speakPrompt: "Say you are hungry, say this is tasty, and ask for a little more.",
        speakAccept: [
          ["aakaligaa undi", "ఆకలిగా ఉంది", "నాకు ఆకలిగా ఉంది"],
          ["rucigaa undi", "రుచిగా ఉంది", "ఇది రుచిగా ఉంది"],
          ["inkoncem veeyanDi", "inkoncham veyandi", "ఇంకొంచెం వేయండి"],
        ],
      },
    }),
    lesson({
      id: "l36",
      unitId: "u8",
      title: "Where is it?",
      goal: "Ask where the bank or station is.",
      image: "places",
      ear: {
        contrast: "short-long-vowel",
        prompt: "Same or different?",
        trials: [{ a: "కల", b: "కాలు", same: false, hint: "kala / kaalu" }],
      },
      scene: {
        intro: "Asking for a place in town.",
        lines: [
          L("బ్యాంకు ఎక్కడ ఉంది?", "byaanku ekkaDa undi?", "Where is the bank?", "bank"),
          L("స్టేషన్ ఎక్కడ ఉంది?", "sTeshan ekkaDa undi?", "Where is the station?", "station"),
          L("బ్యాంకు అక్కడ ఉంది.", "byaanku akkaDa undi.", "The bank is there.", "bank"),
          L("స్టేషన్ దగ్గర ఉంది.", "sTeshan daggara undi.", "The station is nearby.", "station"),
        ],
        questions: [
          { say: "బ్యాంకు ఎక్కడ ఉంది?", answer: "bank", choices: ["bank", "station", "home"] },
          { say: "స్టేషన్ ఎక్కడ ఉంది?", answer: "station", choices: ["station", "bank", "shop"] },
          { say: "బ్యాంకు అక్కడ ఉంది.", answer: "bank", choices: ["bank", "bus", "rice"] },
        ],
      },
      pattern: {
        frame: "___ ఎక్కడ ఉంది?",
        roman: "___ ekkaDa undi?",
        tip: "ఎక్కడ ఉంది? = where is it? అక్కడ = there. దగ్గర = nearby.",
        items: [
          L("బ్యాంకు ఎక్కడ ఉంది?", "byaanku ekkaDa undi?", "Where is the bank?", "bank"),
          L("స్టేషన్ ఎక్కడ ఉంది?", "sTeshan ekkaDa undi?", "Where is the station?", "station"),
          L("బ్యాంకు అక్కడ ఉంది.", "byaanku akkaDa undi.", "The bank is there.", "bank"),
        ],
      },
      speak: {
        repeats: [L("స్టేషన్ ఎక్కడ ఉంది?", "sTeshan ekkaDa undi?", "Where is the station?")],
        prompt: "Ask where the station is.",
        accept: ["sTeshan ekkaDa undi", "station ekkada undi", "స్టేషన్ ఎక్కడ ఉంది"],
      },
      cards: [
        { id: "c-byaanku", front: "picture", ...L("బ్యాంకు", "byaanku", "bank", "bank") },
        { id: "c-sTeshan", front: "picture", ...L("స్టేషన్", "sTeshan", "station", "station") },
        { id: "c-ekkaDa", front: "audio", ...L("ఎక్కడ ఉంది?", "ekkaDa undi?", "where is it?") },
      ],
      story: {
        lines: [
          L("నమస్కారం.", "namaskaaram.", "Hello.", "greet"),
          L("స్టేషన్ ఎక్కడ ఉంది?", "sTeshan ekkaDa undi?", "Where is the station?", "station"),
          L("స్టేషన్ దగ్గర ఉంది.", "sTeshan daggara undi.", "The station is nearby.", "station"),
          L("ధన్యవాదాలు.", "dhanyavaadaalu.", "Thank you.", "greet"),
        ],
      },
    }),
    lesson({
      id: "l37",
      unitId: "u8",
      title: "Bus, train, walk",
      goal: "Say whether you go by bus, by train, or on foot.",
      image: "bus",
      ear: {
        contrast: "dental-retroflex",
        prompt: "Same or different?",
        trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
      },
      scene: {
        intro: "Ways to get across town.",
        lines: [
          L("నేను బస్సులో వెళ్తాను.", "neenu bassuloo veLtaanu.", "I go by bus.", "bus"),
          L("నేను రైలులో వెళ్తాను.", "neenu railuloo veLtaanu.", "I go by train.", "train"),
          L("నేను నడిచి వెళ్తాను.", "neenu naDici veLtaanu.", "I go on foot.", "go"),
          L("బస్సు ఎప్పుడు వస్తుంది?", "bassu eppuDu vastundi?", "When does the bus come?", "bus"),
        ],
        questions: [
          { say: "నేను బస్సులో వెళ్తాను.", answer: "bus", choices: ["bus", "train", "home"] },
          { say: "నేను రైలులో వెళ్తాను.", answer: "train", choices: ["train", "bus", "shop"] },
          { say: "నేను నడిచి వెళ్తాను.", answer: "go", choices: ["go", "sit", "rice"] },
        ],
      },
      pattern: {
        frame: "నేను ___ లో వెళ్తాను",
        roman: "neenu ___ loo veLtaanu",
        tip: "లో = in / by. నడిచి = walking.",
        items: [
          L("నేను బస్సులో వెళ్తాను.", "neenu bassuloo veLtaanu.", "I go by bus.", "bus"),
          L("నేను రైలులో వెళ్తాను.", "neenu railuloo veLtaanu.", "I go by train.", "train"),
          L("నేను నడిచి వెళ్తాను.", "neenu naDici veLtaanu.", "I go on foot.", "go"),
        ],
      },
      speak: {
        repeats: [L("నేను రైలులో వెళ్తాను.", "neenu railuloo veLtaanu.", "I go by train.")],
        prompt: "Say that you go by train.",
        accept: ["neenu railuloo veLtaanu", "nenu railulo veltanu", "నేను రైలులో వెళ్తాను"],
      },
      cards: [
        { id: "c-railu", front: "picture", ...L("రైలు", "railu", "train", "train") },
        { id: "c-naDici", front: "audio", ...L("నడిచి వెళ్తాను", "naDici veLtaanu", "I go on foot") },
      ],
      story: {
        lines: [
          L("స్టేషన్ ఎక్కడ ఉంది?", "sTeshan ekkaDa undi?", "Where is the station?", "station"),
          L("నేను నడిచి వెళ్తాను.", "neenu naDici veLtaanu.", "I go on foot.", "go"),
          L("తర్వాత రైలులో వెళ్తాను.", "tarvaata railuloo veLtaanu.", "Later I go by train.", "train"),
          L("బస్సు ఎప్పుడు వస్తుంది?", "bassu eppuDu vastundi?", "When does the bus come?", "bus"),
        ],
      },
    }),
    lesson({
      id: "l38",
      unitId: "u8",
      title: "Tickets",
      goal: "Ask for a ticket and ask how far it is.",
      image: "ticket",
      ear: {
        contrast: "short-long-vowel",
        prompt: "Same or different?",
        trials: [{ a: "పులి", b: "పూలు", same: false, hint: "puli / puulu" }],
      },
      scene: {
        intro: "At a ticket window.",
        lines: [
          L("టికెట్ కావాలి.", "TikeT kaavaali.", "I need a ticket.", "ticket"),
          L("ఒక టికెట్ ఇవ్వండి.", "oka TikeT ivvanDi.", "Please give one ticket.", "ticket"),
          L("ఎంత దూరం?", "enta duuram?", "How far is it?", "places"),
          L("ఇది ఎంత?", "idi enta?", "How much is this?", "shop"),
        ],
        questions: [
          { say: "టికెట్ కావాలి.", answer: "ticket", choices: ["ticket", "rice", "door"] },
          { say: "ఒక టికెట్ ఇవ్వండి.", answer: "ticket", choices: ["ticket", "bus", "coffee"] },
          { say: "ఎంత దూరం?", answer: "places", choices: ["places", "song", "meal"] },
        ],
      },
      pattern: {
        frame: "___ కావాలి / ఇవ్వండి",
        roman: "___ kaavaali / ivvanDi",
        tip: "టికెట్ కావాలి = I need a ticket. ఎంత దూరం? = how far?",
        items: [
          L("టికెట్ కావాలి.", "TikeT kaavaali.", "I need a ticket.", "ticket"),
          L("ఒక టికెట్ ఇవ్వండి.", "oka TikeT ivvanDi.", "Please give one ticket.", "ticket"),
          L("ఎంత దూరం?", "enta duuram?", "How far is it?", "places"),
        ],
      },
      speak: {
        repeats: [L("ఒక టికెట్ ఇవ్వండి.", "oka TikeT ivvanDi.", "Please give one ticket.")],
        prompt: "Ask for one ticket.",
        accept: ["oka TikeT ivvanDi", "oka ticket ivvandi", "ఒక టికెట్ ఇవ్వండి"],
      },
      cards: [
        { id: "c-TikeT", front: "picture", ...L("టికెట్", "TikeT", "ticket", "ticket") },
        { id: "c-duuram", front: "audio", ...L("ఎంత దూరం?", "enta duuram?", "how far?") },
      ],
      story: {
        lines: [
          L("నమస్కారం.", "namaskaaram.", "Hello.", "greet"),
          L("టికెట్ కావాలి.", "TikeT kaavaali.", "I need a ticket.", "ticket"),
          L("ఒక టికెట్ ఇవ్వండి.", "oka TikeT ivvanDi.", "Please give one ticket.", "ticket"),
          L("ఎంత దూరం?", "enta duuram?", "How far is it?", "station"),
        ],
      },
    }),
    lesson({
      id: "l39",
      unitId: "u8",
      title: "I am lost",
      goal: "Say you are lost and ask where an address is.",
      image: "lost",
      ear: {
        contrast: "dental-retroflex",
        prompt: "Same or different?",
        trials: [{ a: "పాత", b: "పాట", same: false, hint: "paata / paaTa" }],
      },
      scene: {
        intro: "You need help finding a place.",
        lines: [
          L("నేను తప్పిపోయాను.", "neenu tappipooyaanu.", "I am lost.", "lost"),
          L("ఈ చిరునామా ఎక్కడ ఉంది?", "ii chirunaamaa ekkaDa undi?", "Where is this address?", "places"),
          L("సాయం చేయండి.", "saayam ceeyanDi.", "Please help.", "want"),
          L("నాకు అర్థం కాలేదు.", "naaku artham kaaledu.", "I did not understand.", "confused"),
        ],
        questions: [
          { say: "నేను తప్పిపోయాను.", answer: "lost", choices: ["lost", "well", "shop"] },
          { say: "ఈ చిరునామా ఎక్కడ ఉంది?", answer: "places", choices: ["places", "rice", "song"] },
          { say: "సాయం చేయండి.", answer: "want", choices: ["want", "bus", "door"] },
        ],
      },
      pattern: {
        frame: "___ ఎక్కడ ఉంది? సాయం ___",
        roman: "___ ekkaDa undi? saayam ___",
        tip: "తప్పిపోయాను = I got lost. చిరునామా = address. సాయం చేయండి = please help.",
        items: [
          L("నేను తప్పిపోయాను.", "neenu tappipooyaanu.", "I am lost.", "lost"),
          L("ఈ చిరునామా ఎక్కడ ఉంది?", "ii chirunaamaa ekkaDa undi?", "Where is this address?", "places"),
          L("సాయం చేయండి.", "saayam ceeyanDi.", "Please help.", "want"),
        ],
      },
      speak: {
        repeats: [L("నేను తప్పిపోయాను. సాయం చేయండి.", "neenu tappipooyaanu. saayam ceeyanDi.", "I am lost. Please help.")],
        prompt: "Say you are lost and ask for help.",
        accept: ["tappipooyaanu", "saayam ceeyanDi", "తప్పిపోయాను", "సాయం చేయండి", "నేను తప్పిపోయాను"],
      },
      cards: [
        { id: "c-tappi", front: "picture", ...L("తప్పిపోయాను", "tappipooyaanu", "I am lost", "lost") },
        { id: "c-chirunaamaa", front: "audio", ...L("చిరునామా", "chirunaamaa", "address") },
      ],
      story: {
        lines: [
          L("నమస్కారం.", "namaskaaram.", "Hello.", "greet"),
          L("నేను తప్పిపోయాను.", "neenu tappipooyaanu.", "I am lost.", "lost"),
          L("ఈ చిరునామా ఎక్కడ ఉంది?", "ii chirunaamaa ekkaDa undi?", "Where is this address?", "places"),
          L("సాయం చేయండి.", "saayam ceeyanDi.", "Please help.", "want"),
        ],
      },
    }),
    lesson({
      id: "l40",
      unitId: "u8",
      title: "Town check",
      goal: "Ask where the station is, buy a ticket, and say you go by train.",
      image: "station",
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
        intro: "A short trip across town.",
        lines: [
          L("స్టేషన్ ఎక్కడ ఉంది?", "sTeshan ekkaDa undi?", "Where is the station?", "station"),
          L("ఒక టికెట్ ఇవ్వండి.", "oka TikeT ivvanDi.", "Please give one ticket.", "ticket"),
          L("నేను రైలులో వెళ్తాను.", "neenu railuloo veLtaanu.", "I go by train.", "train"),
          L("నేను తప్పిపోయాను.", "neenu tappipooyaanu.", "I am lost.", "lost"),
        ],
        questions: [
          { say: "స్టేషన్ ఎక్కడ ఉంది?", answer: "station", choices: ["station", "bank", "home"] },
          { say: "ఒక టికెట్ ఇవ్వండి.", answer: "ticket", choices: ["ticket", "rice", "door"] },
          { say: "నేను రైలులో వెళ్తాను.", answer: "train", choices: ["train", "bus", "shop"] },
        ],
      },
      pattern: {
        frame: "___ ఎక్కడ ఉంది? ___ ఇవ్వండి",
        roman: "___ ekkaDa undi? ___ ivvanDi",
        tip: "Recycle where, ticket, and train in one trip.",
        items: [
          L("స్టేషన్ ఎక్కడ ఉంది?", "sTeshan ekkaDa undi?", "Where is the station?", "station"),
          L("ఒక టికెట్ ఇవ్వండి.", "oka TikeT ivvanDi.", "Please give one ticket.", "ticket"),
          L("నేను రైలులో వెళ్తాను.", "neenu railuloo veLtaanu.", "I go by train.", "train"),
        ],
      },
      speak: {
        repeats: [L("స్టేషన్ ఎక్కడ ఉంది? ఒక టికెట్ ఇవ్వండి.", "sTeshan ekkaDa undi? oka TikeT ivvanDi.", "Where is the station? Please give one ticket.")],
        prompt: "Ask where the station is, then ask for one ticket.",
        accept: ["sTeshan ekkaDa undi", "oka TikeT ivvanDi", "స్టేషన్ ఎక్కడ ఉంది", "ఒక టికెట్ ఇవ్వండి"],
      },
      cards: [{ id: "c-town-check", front: "audio", ...L("స్టేషన్ ఎక్కడ ఉంది?", "sTeshan ekkaDa undi?", "where is the station?") }],
      story: {
        lines: [
          L("నేను తప్పిపోయాను.", "neenu tappipooyaanu.", "I am lost.", "lost"),
          L("స్టేషన్ ఎక్కడ ఉంది?", "sTeshan ekkaDa undi?", "Where is the station?", "station"),
          L("ఒక టికెట్ ఇవ్వండి.", "oka TikeT ivvanDi.", "Please give one ticket.", "ticket"),
          L("నేను రైలులో వెళ్తాను.", "neenu railuloo veLtaanu.", "I go by train.", "train"),
        ],
      },
      cando: {
        listen: "స్టేషన్ ఎక్కడ ఉంది? ఒక టికెట్ ఇవ్వండి. నేను రైలులో వెళ్తాను.",
        listenAnswer: "station",
        listenChoices: ["asks for the station, buys a ticket, and goes by train", "orders coffee at home", "names a spicy meal"],
        speakPrompt: "Ask where the station is, ask for one ticket, and say you go by train.",
        speakAccept: [
          ["sTeshan ekkaDa undi", "station ekkada undi", "స్టేషన్ ఎక్కడ ఉంది"],
          ["TikeT ivvanDi", "ticket ivvandi", "టికెట్ ఇవ్వండి", "ఒక టికెట్ ఇవ్వండి"],
          ["railuloo veLtaanu", "railulo veltanu", "రైలులో వెళ్తాను", "నేను రైలులో వెళ్తాను"],
        ],
      },
    }),
  ];
}

export const MORE_FOLLOW_UPS = {
  l26: { ask: { te: "ఇది ఏమిటి?", roman: "idi eemiTi?", en: "What is this?", image: "kitchen" }, prompt: "Answer: this is the kitchen.", accept: ["idi vaNTagadi", "idi vantagadi", "ఇది వంటగది"] },
  l27: { ask: { te: "మీరు ఉదయం ఏం చేస్తారు?", roman: "miiru udayam eem ceestaaru?", en: "What do you do in the morning?", image: "morning" }, prompt: "Say that you get up in the morning.", accept: ["neenu udayam leestaanu", "nenu udayam lestanu", "నేను ఉదయం లేస్తాను"] },
  l28: { ask: { te: "ఏం చేయాలి?", roman: "eem ceeyaali?", en: "What should I do?", image: "door" }, prompt: "Ask them to open the door.", accept: ["talupu teravanDi", "talupu teravandi", "తలుపు తెరవండి"] },
  l29: { ask: { te: "మీరు ఏం చేస్తారు?", roman: "miiru eem ceestaaru?", en: "What do you do?", image: "home" }, prompt: "Say that you clean the house.", accept: ["neenu illu shubhram ceestaanu", "నేను ఇల్లు శుభ్రం చేస్తాను"] },
  l30: { ask: { te: "ఏం చేయాలి?", roman: "eem ceeyaali?", en: "What should I do?", image: "door" }, prompt: "Ask them to open the door.", accept: ["talupu teravanDi", "talupu teravandi", "తలుపు తెరవండి"] },
  l31: { ask: { te: "ఏమైంది?", roman: "eemaindi?", en: "What happened?", image: "meal" }, prompt: "Say that you are hungry.", accept: ["naaku aakaligaa undi", "నాకు ఆకలిగా ఉంది"] },
  l32: { ask: { te: "ఎలా ఉంది?", roman: "elaa undi?", en: "How is it?", image: "food" }, prompt: "Say that this is tasty.", accept: ["idi rucigaa undi", "ఇది రుచిగా ఉంది"] },
  l33: { ask: { te: "ఇంకా కావాలా?", roman: "inkaa kaavaalaa?", en: "Do you want more?", image: "rice" }, prompt: "Ask them to serve a little more.", accept: ["inkoncem veeyanDi", "ఇంకొంచెం వేయండి"] },
  l34: { ask: { te: "మీకు ఏం ఇష్టం?", roman: "miiku eem iShTam?", en: "What do you like?", image: "tea" }, prompt: "Say that you like tea.", accept: ["naaku Tii iShTam", "నాకు టీ ఇష్టం"] },
  l35: { ask: { te: "ఇంకా కావాలా?", roman: "inkaa kaavaalaa?", en: "Do you want more?", image: "rice" }, prompt: "Ask them to serve a little more.", accept: ["inkoncem veeyanDi", "ఇంకొంచెం వేయండి"] },
  l36: { ask: { te: "ఏం కావాలి?", roman: "eem kaavaali?", en: "What do you need?", image: "station" }, prompt: "Ask where the station is.", accept: ["sTeshan ekkaDa undi", "స్టేషన్ ఎక్కడ ఉంది"] },
  l37: { ask: { te: "మీరు ఎలా వెళ్తారు?", roman: "miiru elaa veLtaaru?", en: "How will you go?", image: "train" }, prompt: "Say that you go by train.", accept: ["neenu railuloo veLtaanu", "నేను రైలులో వెళ్తాను"] },
  l38: { ask: { te: "ఏం కావాలి?", roman: "eem kaavaali?", en: "What do you need?", image: "ticket" }, prompt: "Ask for one ticket.", accept: ["oka TikeT ivvanDi", "ఒక టికెట్ ఇవ్వండి"] },
  l39: { ask: { te: "ఏమైంది?", roman: "eemaindi?", en: "What happened?", image: "lost" }, prompt: "Say that you are lost.", accept: ["neenu tappipooyaanu", "tappipooyaanu", "నేను తప్పిపోయాను"] },
  l40: { ask: { te: "ఏం కావాలి?", roman: "eem kaavaali?", en: "What do you need?", image: "ticket" }, prompt: "Ask for one ticket.", accept: ["oka TikeT ivvanDi", "ఒక టికెట్ ఇవ్వండి"] },
};
