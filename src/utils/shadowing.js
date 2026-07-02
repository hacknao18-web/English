import { normalizeAnswer } from "./storage";

export function compareSpeech(sampleText, spokenText) {
  const sampleWords = tokenize(sampleText);
  const spokenWords = tokenize(spokenText);

  if (!sampleWords.length || !spokenWords.length) {
    return {
      score: 0,
      matchedWords: [],
      missingWords: sampleWords,
      extraWords: spokenWords,
      feedback: "Chua co du lieu nhan dang. Hay thu ghi am lai hoac nhap thu cong cau ban da noi."
    };
  }

  const matchedWords = [];
  const missingWords = [];
  const remainingSpoken = [...spokenWords];

  sampleWords.forEach((word) => {
    const index = remainingSpoken.indexOf(word);
    if (index >= 0) {
      matchedWords.push(word);
      remainingSpoken.splice(index, 1);
    } else {
      missingWords.push(word);
    }
  });

  const coverage = matchedWords.length / sampleWords.length;
  const penalty = Math.min(0.25, remainingSpoken.length / Math.max(sampleWords.length, 1) / 2);
  const score = Math.max(0, Math.round((coverage - penalty) * 100));

  return {
    score,
    matchedWords,
    missingWords,
    extraWords: remainingSpoken,
    feedback: makeFeedback(score, missingWords)
  };
}

export function tokenize(text) {
  return normalizeAnswer(text)
    .split(" ")
    .map((word) => word.trim())
    .filter(Boolean);
}

function makeFeedback(score, missingWords) {
  if (score >= 90) return "Rat tot. Cau noi cua ban gan voi cau mau.";
  if (score >= 75) return "Tot. Hay luyen them nhip cau va noi am de tu nhien hon.";
  if (score >= 55) {
    return `Kha on, nhung can chu y cac tu: ${missingWords.slice(0, 4).join(", ")}.`;
  }
  return "Ban nen nghe cham, chia cau thanh cum nho va thu lai.";
}
