export function speakText(text, rate = 1, lang = "en-US") {
  if (!("speechSynthesis" in window)) {
    alert("Trinh duyet cua ban chua ho tro Web Speech API.");
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const englishVoice = voices.find((voice) => voice.lang?.toLowerCase().startsWith("en"));
  if (englishVoice) utterance.voice = englishVoice;

  window.speechSynthesis.speak(utterance);
}

export function speak(text, lang = "en-US") {
  speakText(text, 0.9, lang);
}
