import { Lock, PlayCircle } from "lucide-react";
import ProgressBar from "./ProgressBar";

const statusLabels = {
  "not-started": "Chưa học",
  "in-progress": "Đang học",
  completed: "Đã hoàn thành"
};

export default function TopicCard({ topic, completed, locked, status, onOpen }) {
  const percent = Math.round((completed / topic.lessonCount) * 100);

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-950 dark:text-white">{topic.title}</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{topic.viTitle}</p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            status === "completed"
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200"
              : status === "in-progress"
                ? "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-200"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          }`}
        >
          {statusLabels[status]}
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
        <span>{completed}/{topic.lessonCount} bài</span>
        <span>{percent}%</span>
      </div>
      <div className="mt-2">
        <ProgressBar value={percent} />
      </div>
      <button
        type="button"
        onClick={onOpen}
        disabled={locked}
        className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition ${
          locked
            ? "cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800"
            : "bg-ink text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950"
        }`}
      >
        {locked ? <Lock size={16} /> : <PlayCircle size={16} />}
        {locked ? "Đang khóa" : topic.placeholder ? "Xem lộ trình" : "Bắt đầu học"}
      </button>
    </article>
  );
}
