export function speak(text, lang = "en-US") {
  if (!("speechSynthesis" in window)) {
    alert("Trình duyệt của bạn chưa hỗ trợ Web Speech API.");
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}
