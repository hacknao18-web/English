import {
  AlertCircle,
  ArrowRight,
  Mic,
  RotateCcw,
  Square,
  Volume2,
  Waves
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PlaceholderPage from "../components/PlaceholderPage";
import ProgressBar from "../components/ProgressBar";
import { shadowingLessons } from "../data";
import { useLearningState } from "../hooks/useLearningState";
import { compareSpeech } from "../utils/shadowing";
import { speakText } from "../utils/speech";
import { saveShadowingAttempt } from "../utils/storage";

export default function ShadowingLessonPage() {
  const { lessonId } = useParams();
  const lesson = shadowingLessons.find((item) => item.id === lessonId);
  const state = useLearningState();
  const [index, setIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");
  const [error, setError] = useState("");
  const [recognizedText, setRecognizedText] = useState("");
  const [manualText, setManualText] = useState("");
  const [result, setResult] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const streamRef = useRef(null);
  const recognitionRef = useRef(null);

  const progress = lesson ? state.shadowingProgress[lesson.id] : null;
  const sentence = lesson?.sentences[index];
  const completedCount = progress?.completedSentenceIds?.length ?? 0;
  const percent = lesson ? Math.round((completedCount / lesson.sentences.length) * 100) : 0;
  const transcriptForScore = manualText || recognizedText;
  const speechRecognitionSupported = useMemo(
    () => typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window),
    []
  );

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      streamRef.current?.getTracks().forEach((track) => track.stop());
      recognitionRef.current?.stop?.();
    };
  }, [audioUrl]);

  if (!lesson) {
    return <PlaceholderPage title="Không tìm thấy bài Shadowing" description="Bài luyện này chưa có trong dữ liệu." />;
  }

  async function startRecording() {
    setError("");
    setResult(null);
    setRecognizedText("");
    setManualText("");
    chunksRef.current = [];

    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError("Trình duyệt chưa hỗ trợ MediaRecorder hoặc microphone.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((track) => track.stop());
        stopRecognition();
      };

      startRecognition();
      recorder.start();
      setIsRecording(true);
    } catch {
      setError("Không thể truy cập microphone. Hãy kiểm tra quyền ghi âm của trình duyệt.");
    }
  }

  function stopRecording() {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  }

  function startRecognition() {
    if (!speechRecognitionSupported) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      const text = Array.from(event.results)
        .map((item) => item[0]?.transcript ?? "")
        .join(" ");
      setRecognizedText(text.trim());
    };
    recognition.onerror = () => {
      setError("Nhận dạng giọng nói không ổn định. Bạn vẫn có thể nghe lại ghi âm và nhập thủ công câu đã nói.");
    };
    recognitionRef.current = recognition;
    recognition.start();
  }

  function stopRecognition() {
    recognitionRef.current?.stop?.();
  }

  function gradeAttempt() {
    const nextResult = compareSpeech(sentence.text, transcriptForScore);
    setResult(nextResult);
    saveShadowingAttempt({
      lessonId: lesson.id,
      sentenceId: sentence.id,
      score: nextResult.score,
      transcript: transcriptForScore,
      sentenceCount: lesson.sentences.length
    });
  }

  function resetSentence() {
    setAudioUrl("");
    setRecognizedText("");
    setManualText("");
    setResult(null);
    setError("");
  }

  function nextSentence() {
    resetSentence();
    setIndex((value) => Math.min(value + 1, lesson.sentences.length - 1));
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <Link to="/shadowing" className="text-sm font-semibold text-ocean hover:underline">
          Về danh sách Shadowing
        </Link>
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase text-ocean dark:bg-blue-950 dark:text-blue-200">
              {lesson.level}
            </span>
            <h1 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">{lesson.title}</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              {lesson.viTopic} - {lesson.sentences.length} câu - {lesson.estimatedMinutes} phút
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
            <p className="text-sm text-slate-500 dark:text-slate-400">Tổng điểm trung bình</p>
            <p className="text-2xl font-black text-slate-950 dark:text-white">{progress?.averageScore ?? 0}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">XP nhận được: {progress?.xpEarned ?? 0}</p>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
          <span>
            Tiến độ câu: {completedCount}/{lesson.sentences.length}
          </span>
          <span>{percent}%</span>
        </div>
        <div className="mt-2">
          <ProgressBar value={percent} height="h-3" />
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-ocean">
              Câu {index + 1}/{lesson.sentences.length}
            </p>
            <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">{sentence.text}</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">{sentence.translation}</p>
            <p className="mt-3 rounded-md bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
              {sentence.pronunciationTip}
            </p>
          </div>
          {result ? (
            <div className="rounded-lg bg-blue-50 p-4 text-blue-900 dark:bg-blue-950/40 dark:text-blue-100">
              <p className="text-sm font-semibold">Điểm tham khảo</p>
              <p className="text-4xl font-black">{result.score}</p>
              <p className="mt-1 text-sm">{result.feedback}</p>
            </div>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => speakText(sentence.text, 1)}
            className="inline-flex items-center gap-2 rounded-md bg-ocean px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Volume2 size={16} /> Nghe mẫu
          </button>
          <button
            type="button"
            onClick={() => speakText(sentence.text, 0.7)}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Waves size={16} /> Nghe chậm
          </button>
          <button
            type="button"
            onClick={startRecording}
            disabled={isRecording}
            className="inline-flex items-center gap-2 rounded-md bg-mint px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Mic size={16} /> Ghi âm
          </button>
          <button
            type="button"
            onClick={stopRecording}
            disabled={!isRecording}
            className="inline-flex items-center gap-2 rounded-md bg-coral px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Square size={16} /> Dừng ghi
          </button>
          <button
            type="button"
            onClick={resetSentence}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw size={16} /> Thử lại
          </button>
          <button
            type="button"
            onClick={nextSentence}
            disabled={index === lesson.sentences.length - 1}
            className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-950"
          >
            Câu tiếp theo <ArrowRight size={16} />
          </button>
        </div>

        {audioUrl ? (
          <div className="mt-5 rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
            <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-200">Nghe lại giọng của bạn</p>
            <audio src={audioUrl} controls className="w-full" />
          </div>
        ) : null}

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="recognized-text">
              Nhận dạng giọng nói
            </label>
            <textarea
              id="recognized-text"
              value={recognizedText}
              readOnly
              className="mt-2 min-h-28 w-full rounded-md border border-slate-300 bg-slate-50 px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-950"
              placeholder={
                speechRecognitionSupported
                  ? "Kết quả nhận dạng sẽ xuất hiện sau khi bạn nói..."
                  : "Trình duyệt chưa hỗ trợ SpeechRecognition."
              }
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="manual-text">
              Nhập thủ công nếu cần
            </label>
            <textarea
              id="manual-text"
              value={manualText}
              onChange={(event) => setManualText(event.target.value)}
              className="mt-2 min-h-28 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-950"
              placeholder="Nếu nhận dạng chưa đúng, nhập câu bạn đã nói để hệ thống so sánh."
            />
          </div>
        </div>

        <button
          type="button"
          onClick={gradeAttempt}
          disabled={!transcriptForScore.trim()}
          className="mt-5 rounded-md bg-ocean px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Chấm điểm tham khảo
        </button>

        {error ? (
          <p className="mt-4 inline-flex items-start gap-2 rounded-md bg-rose-50 p-3 text-sm text-rose-800 dark:bg-rose-950/40 dark:text-rose-100">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            {error}
          </p>
        ) : null}
      </section>
    </div>
  );
}
