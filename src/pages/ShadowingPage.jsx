import { Clock, PlayCircle, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import { shadowingLessons } from "../data";
import { useLearningState } from "../hooks/useLearningState";

const levels = ["a1", "a2", "b1", "b2", "c1", "c2"];

export default function ShadowingPage() {
  const [activeLevel, setActiveLevel] = useState("a1");
  const state = useLearningState();
  const lessons = useMemo(
    () => shadowingLessons.filter((lesson) => lesson.level === activeLevel),
    [activeLevel]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-semibold text-ocean">Shadowing Practice</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">
          Nghe, nhại lại và cải thiện phát âm tiếng Anh mỗi ngày.
        </h1>
        <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-300">
          Chọn cấp độ, nghe câu mẫu, ghi âm giọng của bạn, nghe lại và nhận điểm tham khảo ngay trên trình duyệt.
        </p>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
          <SlidersHorizontal size={17} />
          Bộ lọc cấp độ
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {levels.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setActiveLevel(level)}
              className={`min-w-16 rounded-md px-4 py-2 text-sm font-bold uppercase transition ${
                activeLevel === level
                  ? "bg-ocean text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {lessons.map((lesson) => (
          <ShadowingCard
            key={lesson.id}
            lesson={lesson}
            progress={state.shadowingProgress[lesson.id]}
          />
        ))}
      </div>
    </div>
  );
}

function ShadowingCard({ lesson, progress }) {
  const completedCount = progress?.completedSentenceIds?.length ?? 0;
  const percent = Math.round((completedCount / lesson.sentences.length) * 100);
  const status = progress?.completed
    ? "Đã hoàn thành"
    : completedCount > 0
      ? "Đang học"
      : "Chưa học";

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase text-ocean dark:bg-blue-950 dark:text-blue-200">
            {lesson.level}
          </span>
          <h2 className="mt-3 text-xl font-bold text-slate-950 dark:text-white">{lesson.title}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{lesson.viTopic}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {status}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-2">
          <Clock size={16} /> {lesson.estimatedMinutes} phút
        </span>
        <span>{lesson.sentences.length} câu luyện tập</span>
        <span className="col-span-2">Chủ đề: {lesson.topic}</span>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
        <span>{completedCount}/{lesson.sentences.length} câu</span>
        <span>{progress?.averageScore ?? 0} điểm TB</span>
      </div>
      <div className="mt-2">
        <ProgressBar value={percent} />
      </div>

      <Link
        to={`/shadowing/${lesson.id}`}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-ocean px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
      >
        <PlayCircle size={16} /> Bắt đầu luyện
      </Link>
    </article>
  );
}
