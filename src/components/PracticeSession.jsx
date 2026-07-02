import { CheckCircle2, RotateCcw, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";
import { lessons } from "../data";
import { addPracticeResult } from "../utils/storage";
import { gradeQuestion, makeTenQuestionSet, summarizeWeakSkills } from "../utils/quiz";
import { speak } from "../utils/speech";

const levelQuestionMap = ["a1", "a2", "b1", "b2", "c1", "c2"].reduce((acc, level) => {
  acc[level] = lessons
    .filter((lesson) => lesson.level === level)
    .flatMap((lesson) =>
      lesson.exercises.map((question) => ({
        ...question,
        id: `${lesson.id}-${question.id}`,
        prompt: `[${lesson.level.toUpperCase()}] ${question.prompt}`
      }))
    );
  return acc;
}, {});

export default function PracticeSession() {
  const [level, setLevel] = useState("a1");
  const [seed, setSeed] = useState(1);
  const questions = useMemo(() => {
    const availableQuestions = levelQuestionMap[level]?.length
      ? levelQuestionMap[level]
      : levelQuestionMap.b2;
    return makeTenQuestionSet(availableQuestions ?? []);
  }, [level, seed]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const results = questions.map((question) => ({
    ...question,
    correct: gradeQuestion(question, answers[question.id] ?? "")
  }));
  const score = results.filter((result) => result.correct).length;
  const weakSkills = submitted ? summarizeWeakSkills(results) : [];

  function submit() {
    const currentWeakSkills = summarizeWeakSkills(results);
    setSubmitted(true);
    addPracticeResult({
      level,
      score,
      total: questions.length,
      weakSkills: currentWeakSkills,
      xpEarned: Math.max(5, score * 2)
    });
  }

  function retry() {
    setAnswers({});
    setSubmitted(false);
    setSeed((value) => value + 1);
  }

  return (
    <section className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="practice-level">
          Chọn cấp độ
        </label>
        <select
          id="practice-level"
          value={level}
          onChange={(event) => {
            setLevel(event.target.value);
            retry();
          }}
          className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950"
        >
          {["a1", "a2", "b1", "b2", "c1", "c2"].map((item) => (
            <option key={item} value={item}>
              {item.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {submitted ? (
        <div className="rounded-lg bg-blue-50 p-4 text-blue-900 dark:bg-blue-950/40 dark:text-blue-100">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-bold">
              Bạn đúng {score}/{questions.length}. Kỹ năng cần ôn:{" "}
              {weakSkills.length ? weakSkills.join(", ") : "rất ổn"}
            </p>
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-blue-800 dark:bg-slate-900 dark:text-blue-100"
            >
              <RotateCcw size={16} /> Luyện lượt mới
            </button>
          </div>
        </div>
      ) : null}

      {questions.map((question, index) => (
        <article
          key={question.id}
          className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase text-ocean">Câu {index + 1} - {question.skill}</p>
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
                <button
                  key={choice}
                  type="button"
                  disabled={submitted}
                  onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: choice }))}
                  className={`rounded-md border p-3 text-left text-sm font-medium ${
                    answers[question.id] === choice
                      ? "border-ocean bg-blue-50 text-ocean dark:bg-blue-950/40"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  }`}
                >
                  {choice}
                </button>
              ))}
            </div>
          ) : (
            <input
              value={answers[question.id] ?? ""}
              onChange={(event) => setAnswers((prev) => ({ ...prev, [question.id]: event.target.value }))}
              disabled={submitted}
              className="mt-4 w-full rounded-md border border-slate-300 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950"
              placeholder="Nhập câu trả lời..."
            />
          )}

          {submitted ? (
            <p className="mt-4 rounded-md bg-slate-100 p-3 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Đáp án: <strong>{question.answer}</strong>. {question.explanation}
            </p>
          ) : null}
        </article>
      ))}

      {!submitted ? (
        <button
          type="button"
          onClick={submit}
          className="inline-flex items-center gap-2 rounded-md bg-ocean px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          <CheckCircle2 size={18} /> Chấm điểm ngay
        </button>
      ) : null}
    </section>
  );
}
