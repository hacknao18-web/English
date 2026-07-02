import { CheckCircle2, RotateCcw, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";
import { addQuizResult, markLessonComplete } from "../utils/storage";
import { gradeQuestion, makeTenQuestionSet } from "../utils/quiz";
import { speak } from "../utils/speech";

export default function Quiz({ lesson, onComplete }) {
  const [round, setRound] = useState(1);
  const questions = useMemo(() => makeTenQuestionSet(lesson.exercises), [lesson.exercises, round]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!lesson.exercises.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-500 dark:border-slate-700">
        Quiz của bài này đang được chuẩn bị.
      </div>
    );
  }

  const results = questions.map((question) => ({
    id: question.id,
    skill: question.skill,
    correct: gradeQuestion(question, answers[question.id] ?? "")
  }));
  const score = results.filter((result) => result.correct).length;
  const xpEarned = submitted ? Math.max(5, score * 3) : 0;

  function submit() {
    setSubmitted(true);
    addQuizResult({
      lessonId: lesson.id,
      score,
      total: questions.length,
      xpEarned: Math.max(5, score * 3)
    });
    if (score >= 7) {
      markLessonComplete(lesson.id, 20);
      onComplete?.();
    }
  }

  function retry() {
    setAnswers({});
    setSubmitted(false);
    setRound((value) => value + 1);
  }

  return (
    <section className="space-y-4">
      {submitted ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-bold">
              Kết quả: {score}/{questions.length} câu đúng, +{xpEarned} XP
            </p>
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 dark:bg-slate-900 dark:text-emerald-100"
            >
              <RotateCcw size={16} /> Làm lại
            </button>
          </div>
        </div>
      ) : null}

      {questions.map((question, index) => {
        const currentValue = answers[question.id] ?? "";
        const correct = submitted ? gradeQuestion(question, currentValue) : null;
        return (
          <article
            key={question.id}
            className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase text-ocean">Câu {index + 1}</p>
                <h3 className="mt-1 font-semibold text-slate-950 dark:text-white">{question.prompt}</h3>
              </div>
              {question.type === "listening" ? (
                <button
                  type="button"
                  onClick={() => speak(question.speakText)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-ocean text-white"
                  title="Nghe câu"
                >
                  <Volume2 size={16} />
                </button>
              ) : null}
            </div>

            {question.type === "multiple-choice" ? (
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {question.choices.map((choice) => (
                  <label
                    key={choice}
                    className={`cursor-pointer rounded-md border p-3 text-sm font-medium ${
                      currentValue === choice
                        ? "border-ocean bg-blue-50 text-ocean dark:bg-blue-950/40"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    <input
                      type="radio"
                      className="sr-only"
                      name={question.id}
                      value={choice}
                      checked={currentValue === choice}
                      onChange={() => setAnswers((prev) => ({ ...prev, [question.id]: choice }))}
                      disabled={submitted}
                    />
                    {choice}
                  </label>
                ))}
              </div>
            ) : (
              <input
                value={currentValue}
                onChange={(event) =>
                  setAnswers((prev) => ({ ...prev, [question.id]: event.target.value }))
                }
                disabled={submitted}
                className="mt-4 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-950 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                placeholder="Nhập câu trả lời..."
              />
            )}

            {submitted ? (
              <div
                className={`mt-4 rounded-md p-3 text-sm ${
                  correct
                    ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100"
                    : "bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-100"
                }`}
              >
                <p className="font-semibold">
                  {correct ? "Đúng" : `Chưa đúng. Đáp án: ${question.answer}`}
                </p>
                <p className="mt-1">{question.explanation}</p>
              </div>
            ) : null}
          </article>
        );
      })}

      {!submitted ? (
        <button
          type="button"
          onClick={submit}
          className="inline-flex items-center gap-2 rounded-md bg-ocean px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          <CheckCircle2 size={18} /> Chấm điểm
        </button>
      ) : null}
    </section>
  );
}
