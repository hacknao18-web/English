const sourceNotes = {
  voa: {
    guide: "voa",
    name: "VOA Learning English",
    url: "https://learningenglish.voanews.com/",
    note: "Source-guided lesson. Use VOA for slow-news style, level pacing, and topic selection; MVP text is newly written."
  },
  britishCouncil: {
    guide: "british-council",
    name: "British Council LearnEnglish",
    url: "https://learnenglish.britishcouncil.org/free-resources",
    note: "Pedagogy reference only. The lesson follows CEFR skill design patterns; text and exercises are newly written."
  },
  gutenberg: {
    guide: "gutenberg",
    name: "Project Gutenberg",
    url: "https://www.gutenberg.org/",
    note: "Reading model for public-domain literature. Check each ebook license before adding verbatim extracts."
  },
  nasa: {
    guide: "nasa",
    name: "NASA",
    url: "https://www.nasa.gov/",
    note: "Public science source for space and technology topics. MVP text is simplified and newly written."
  },
  nps: {
    guide: "nps",
    name: "National Park Service",
    url: "https://www.nps.gov/",
    note: "U.S. public-land source for nature, travel, and culture topics. MVP text is simplified and newly written."
  }
};

const grammarByLevel = {
  a1: {
    id: "source-a1-imperatives",
    title: "Simple instructions",
    formula: "Verb + object / Turn left / Listen again",
    explanation: "Use the base verb to give a short instruction or direction.",
    examples: [
      { english: "Turn left at the gate.", vietnamese: "Re trai o cong." },
      { english: "Listen again and repeat.", vietnamese: "Nghe lai va lap lai." }
    ],
    commonMistake: "Do not add 'to' before the verb in a direct instruction."
  },
  a2: {
    id: "source-a2-comparatives",
    title: "Comparatives",
    formula: "S + be + adjective-er / more + adjective + than...",
    explanation: "Use comparatives to describe changes, places, weather, and simple science facts.",
    examples: [
      { english: "The city is warmer than the mountain.", vietnamese: "Thanh pho am hon vung nui." },
      { english: "This app is more useful than the old one.", vietnamese: "Ung dung nay huu ich hon ung dung cu." }
    ],
    commonMistake: "Do not use both 'more' and '-er' together: say 'warmer', not 'more warmer'."
  },
  b1: {
    id: "source-b1-summary",
    title: "Summarising a source",
    formula: "The text says that... It explains... One example is...",
    explanation: "Use reporting phrases to summarise a reliable source without copying it word for word.",
    examples: [
      { english: "The report says that visitors should plan ahead.", vietnamese: "Ban tin noi rang du khach nen len ke hoach truoc." },
      { english: "One example is a trail that closes in winter.", vietnamese: "Mot vi du la mot duong mon dong vao mua dong." }
    ],
    commonMistake: "Avoid translating every sentence. First find the main idea, then paraphrase."
  },
  b2: {
    id: "source-b2-cautious-claims",
    title: "Cautious claims",
    formula: "This suggests that... / The evidence may show...",
    explanation: "At B2, use cautious language when analysing news, science, or literature.",
    examples: [
      { english: "This suggests that the change may affect local communities.", vietnamese: "Dieu nay cho thay su thay doi co the anh huong den cong dong dia phuong." },
      { english: "The evidence is useful, but it is limited.", vietnamese: "Bang chung huu ich, nhung con han che." }
    ],
    commonMistake: "Do not overstate a claim. Use may, might, appears to, and suggests when evidence is limited."
  },
  c1: {
    id: "source-c1-register",
    title: "Register and nuance",
    formula: "Although... nevertheless... / It is worth noting that...",
    explanation: "C1 learners need to control tone, nuance, and register in complex discussion.",
    examples: [
      { english: "Although the proposal is practical, it raises ethical questions.", vietnamese: "Du de xuat kha thuc te, no dat ra cau hoi dao duc." },
      { english: "It is worth noting that the effect is not evenly distributed.", vietnamese: "Can luu y rang tac dong khong duoc phan bo dong deu." }
    ],
    commonMistake: "Avoid sounding too casual in academic or formal contexts."
  },
  c2: {
    id: "source-c2-synthesis",
    title: "Synthesis",
    formula: "Taken together, these sources imply that...",
    explanation: "C2 tasks combine information from different sources and evaluate wording precisely.",
    examples: [
      { english: "Taken together, these sources imply that access matters as much as innovation.", vietnamese: "Tong hop lai, cac nguon nay ham y rang kha nang tiep can quan trong ngang voi doi moi." },
      { english: "The phrasing is concise without oversimplifying the issue.", vietnamese: "Cach dien dat ngan gon ma khong don gian hoa van de qua muc." }
    ],
    commonMistake: "Do not make a summary vague. Preserve the key contrast and the writer's stance."
  }
};

function vocab(id, items) {
  return items.map(([word, ipa, partOfSpeech, meaning, example], index) => ({
    id: `${id}-${index + 1}`,
    word,
    ipa,
    partOfSpeech,
    meaning,
    example,
    translation: `Vi du nay giup ghi nho nghia: ${meaning}.`
  }));
}

function dialogue(topic) {
  return [
    {
      speaker: "Learner",
      text: `I read a short source about ${topic}.`,
      pronunciation: "Read a short source links read-a-short naturally.",
      translation: `Toi da doc mot nguon ngan ve ${topic}.`
    },
    {
      speaker: "Tutor",
      text: "Good. Tell me the main idea in your own words.",
      pronunciation: "Stress main idea and own words.",
      translation: "Tot. Hay noi y chinh bang loi cua ban."
    },
    {
      speaker: "Learner",
      text: "I will give one key point and one example.",
      pronunciation: "Keep one key point and one example clear.",
      translation: "Toi se dua ra mot y chinh va mot vi du."
    }
  ];
}

function exercises(id, level, word, answer) {
  return [
    {
      id: `${id}-q1`,
      type: "multiple-choice",
      skill: "vocabulary",
      prompt: `What does "${word.word}" mean?`,
      choices: [word.meaning, "mot loai thoi tiet", "mot loi sai", "mot con so"],
      answer: word.meaning,
      explanation: `"${word.word}" is used in this lesson with the meaning "${word.meaning}".`
    },
    {
      id: `${id}-q2`,
      type: "fill-blank",
      skill: "grammar",
      prompt:
        level === "b2" || level === "c1" || level === "c2"
          ? "This ___ that the evidence is useful but limited."
          : level === "b1"
            ? "The text ___ that visitors should plan ahead."
            : level === "a2"
              ? "The mountain is ___ than the city."
              : "___ left at the gate.",
      answer,
      explanation: "This checks the grammar focus for the source-guided lesson."
    },
    {
      id: `${id}-q3`,
      type: "listening",
      skill: "listening",
      prompt: "Listen and type: I can explain the main idea.",
      speakText: "I can explain the main idea.",
      answer: "i can explain the main idea",
      explanation: "Shadow the sentence first, then type it from memory."
    },
    {
      id: `${id}-q4`,
      type: "translation",
      skill: "translation",
      prompt: "Translate to English: Toi co the tom tat nguon nay.",
      answer: "i can summarise this source",
      explanation: "Use 'summarise this source' for reporting a reading or listening source."
    }
  ];
}

function lesson(config) {
  const vocabulary = vocab(config.id, config.words);
  return {
    id: config.id,
    level: config.level,
    topicId: config.topicId,
    title: config.title,
    slug: config.id,
    description: config.description,
    estimatedMinutes: config.minutes,
    source: sourceNotes[config.source],
    vocabulary,
    grammarPoints: [grammarByLevel[config.level]],
    dialogue: dialogue(config.topic),
    listening: {
      title: `${config.title} - listening task`,
      sourceGuide: sourceNotes[config.source].guide,
      sourceName: sourceNotes[config.source].name,
      sourceUrl: sourceNotes[config.source].url,
      transcript: config.listening,
      tasks: [
        "Listen once for the main idea.",
        "Listen again and write three key words.",
        "Say a one-sentence summary aloud."
      ]
    },
    reading: {
      title: `${config.title} - reading task`,
      sourceGuide: sourceNotes[config.source].guide,
      sourceName: sourceNotes[config.source].name,
      sourceUrl: sourceNotes[config.source].url,
      text: config.reading,
      tasks: [
        "Underline the source's main point.",
        "Find one useful phrase.",
        "Paraphrase the final sentence."
      ]
    },
    exercises: exercises(config.id, config.level, vocabulary[0], config.answer)
  };
}

export const sourcedLessons = [
  lesson({
    id: "source-a1-park-directions",
    level: "a1",
    topicId: "a1-travel",
    title: "Park Directions",
    topic: "park directions",
    minutes: 10,
    source: "nps",
    answer: "turn",
    description: "A1 travel lesson inspired by visitor information from public park sources.",
    words: [
      ["trail", "/treɪl/", "noun", "duong mon", "The trail is near the visitor center."],
      ["gate", "/ɡeɪt/", "noun", "cong", "Meet me at the gate."],
      ["map", "/mæp/", "noun", "ban do", "Please look at the map."],
      ["turn", "/tɜːrn/", "verb", "re", "Turn left after the bridge."],
      ["safe", "/seɪf/", "adjective", "an toan", "Stay on the safe path."]
    ],
    listening: "A visitor asks for the trail. The guide says to look at the map, turn left at the gate, and stay on the safe path.",
    reading: "This short visitor note explains simple directions in a park. It uses clear verbs such as look, turn, and stay."
  }),
  lesson({
    id: "source-a2-space-weather",
    level: "a2",
    topicId: "a2-technology",
    title: "Weather from Space",
    topic: "weather and satellites",
    minutes: 12,
    source: "nasa",
    answer: "warmer",
    description: "A2 science lesson inspired by NASA-style public science communication.",
    words: [
      ["satellite", "/ˈsætəlaɪt/", "noun", "ve tinh", "A satellite can watch clouds from space."],
      ["cloud", "/klaʊd/", "noun", "dam may", "Dark clouds are moving over the city."],
      ["storm", "/stɔːrm/", "noun", "con bao", "The storm is near the coast."],
      ["warmer", "/ˈwɔːrmər/", "adjective", "am hon", "Today is warmer than yesterday."],
      ["forecast", "/ˈfɔːrkæst/", "noun", "du bao", "The forecast says it will rain."]
    ],
    listening: "A short science report explains that satellites help people see clouds, storms, and changes in weather.",
    reading: "Satellites are useful because they can observe large areas. Their images help people prepare for storms and understand weather changes."
  }),
  lesson({
    id: "source-b1-national-parks",
    level: "b1",
    topicId: "b1-environment",
    title: "Protecting National Parks",
    topic: "national parks",
    minutes: 16,
    source: "nps",
    answer: "says",
    description: "B1 environment lesson using national parks as a practical public-information theme.",
    words: [
      ["preserve", "/prɪˈzɜːrv/", "verb", "bao ton", "Parks preserve nature and history."],
      ["visitor", "/ˈvɪzɪtər/", "noun", "du khach", "Every visitor should follow the rules."],
      ["wildlife", "/ˈwaɪldlaɪf/", "noun", "dong vat hoang da", "Wildlife needs quiet space."],
      ["resource", "/ˈriːsɔːrs/", "noun", "tai nguyen", "Water is an important resource."],
      ["protect", "/prəˈtekt/", "verb", "bao ve", "We protect the trail by staying on it."]
    ],
    listening: "The report says that national parks protect wildlife, history, and natural resources. Visitors can help by planning ahead and respecting signs.",
    reading: "National parks are more than beautiful places. They protect resources and teach visitors how people can share public spaces responsibly."
  }),
  lesson({
    id: "source-b1-voa-health",
    level: "b1",
    topicId: "b1-news",
    title: "A Slow Health Report",
    topic: "health news",
    minutes: 16,
    source: "voa",
    answer: "says",
    description: "B1 listening lesson modelled on slow-news structure for health and lifestyle topics.",
    words: [
      ["researcher", "/rɪˈsɜːrtʃər/", "noun", "nha nghien cuu", "A researcher explains the study."],
      ["habit", "/ˈhæbɪt/", "noun", "thoi quen", "Walking is a healthy habit."],
      ["reduce", "/rɪˈduːs/", "verb", "giam", "Good sleep can reduce stress."],
      ["risk", "/rɪsk/", "noun", "nguy co", "Exercise may lower the risk."],
      ["recommend", "/ˌrekəˈmend/", "verb", "khuyen nghi", "Doctors recommend more rest."]
    ],
    listening: "A slow report explains a health habit. It gives the main idea first, then one study detail and one recommendation.",
    reading: "Health reports often use careful language. They may say a habit can help, but they do not promise the same result for every person."
  }),
  lesson({
    id: "source-b2-space-briefing",
    level: "b2",
    topicId: "b2-science",
    title: "Space Mission Briefing",
    topic: "space missions",
    minutes: 20,
    source: "nasa",
    answer: "suggests",
    description: "B2 science-and-technology lesson for analysing mission goals, evidence, and limitations.",
    words: [
      ["mission", "/ˈmɪʃn/", "noun", "su menh", "The mission will collect new data."],
      ["orbit", "/ˈɔːrbɪt/", "noun", "quy dao", "The spacecraft entered orbit."],
      ["evidence", "/ˈevɪdəns/", "noun", "bang chung", "The evidence supports the claim."],
      ["limitation", "/ˌlɪmɪˈteɪʃn/", "noun", "han che", "Every method has a limitation."],
      ["suggest", "/səˈdʒest/", "verb", "cho thay", "The data suggest a pattern."]
    ],
    listening: "A mission briefing explains the goal, the expected data, and the limits of the current evidence.",
    reading: "A clear science briefing separates what is known from what is still uncertain. This helps readers understand both promise and limitation."
  }),
  lesson({
    id: "source-b2-gutenberg-point-of-view",
    level: "b2",
    topicId: "b2-literature",
    title: "Point of View in Classic Fiction",
    topic: "classic fiction",
    minutes: 20,
    source: "gutenberg",
    answer: "suggests",
    description: "B2 literature lesson for discussing narrator, tone, and implied meaning.",
    words: [
      ["narrator", "/nəˈreɪtər/", "noun", "nguoi ke chuyen", "The narrator describes the room carefully."],
      ["tone", "/toʊn/", "noun", "giong van", "The tone is calm but serious."],
      ["imply", "/ɪmˈplaɪ/", "verb", "ham y", "The writer implies a problem."],
      ["contrast", "/ˈkɑːntræst/", "noun", "su tuong phan", "The contrast makes the scene stronger."],
      ["interpret", "/ɪnˈtɜːrprət/", "verb", "dien giai", "Readers interpret the ending differently."]
    ],
    listening: "The speaker explains how a narrator can shape a reader's opinion without saying everything directly.",
    reading: "In classic fiction, point of view matters. A narrator may describe events clearly, but tone and selection can suggest a deeper meaning."
  }),
  lesson({
    id: "source-c1-climate-brief",
    level: "c1",
    topicId: "c1-advanced-discourse",
    title: "Climate Adaptation Brief",
    topic: "climate adaptation",
    minutes: 24,
    source: "nasa",
    answer: "suggests",
    description: "C1 discussion lesson for interpreting cautious claims and policy implications.",
    words: [
      ["adaptation", "/ˌædæpˈteɪʃn/", "noun", "su thich ung", "Adaptation requires planning."],
      ["resilience", "/rɪˈzɪliəns/", "noun", "kha nang chong chiu", "Resilience is important for communities."],
      ["projection", "/prəˈdʒekʃn/", "noun", "du bao", "The projection is based on several models."],
      ["uneven", "/ʌnˈiːvn/", "adjective", "khong dong deu", "The effects are uneven across regions."],
      ["implication", "/ˌɪmplɪˈkeɪʃn/", "noun", "ham y", "The implication is serious for planning."]
    ],
    listening: "A climate brief presents projections cautiously and explains why local adaptation depends on risk, resources, and timing.",
    reading: "A strong C1 response should identify uncertainty without ignoring urgency. The best summary preserves both the evidence and the limitation."
  }),
  lesson({
    id: "source-c2-synthesis-public-sources",
    level: "c2",
    topicId: "c2-synthesis",
    title: "Synthesising Public Sources",
    topic: "source synthesis",
    minutes: 26,
    source: "britishCouncil",
    answer: "suggests",
    description: "C2 synthesis lesson for combining multiple reliable sources with precise register.",
    words: [
      ["synthesis", "/ˈsɪnθəsɪs/", "noun", "su tong hop", "A synthesis combines several sources."],
      ["stance", "/stæns/", "noun", "lap truong", "The writer's stance is cautious."],
      ["constraint", "/kənˈstreɪnt/", "noun", "rang buoc", "Each source has a constraint."],
      ["nuance", "/ˈnuːɑːns/", "noun", "sac thai", "Nuance changes the meaning."],
      ["precision", "/prɪˈsɪʒn/", "noun", "do chinh xac", "Precision matters in a final summary."]
    ],
    listening: "The speaker compares several sources and explains how to preserve nuance when writing a concise synthesis.",
    reading: "A C2 synthesis is not a list of summaries. It selects, compares, and evaluates sources while keeping the language precise and natural."
  })
];
