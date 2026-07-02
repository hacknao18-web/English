import { Clock, ListChecks, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";
import ProgressBar from "./ProgressBar";

export default function LessonCard({ lesson, completed }) {
  const progress = completed ? 100 : 0;

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-ocean">{lesson.level}</p>
          <h3 className="mt-1 text-lg font-bold text-slate-950 dark:text-white">{lesson.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
            {lesson.description}
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {completed ? "Đã hoàn thành" : "Sẵn sàng"}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-4">
        <span className="inline-flex items-center gap-2">
          <Clock size={16} /> {lesson.estimatedMinutes} phút
        </span>
        <span>{lesson.vocabulary.length} từ vựng</span>
        <span>{lesson.grammarPoints.length} ngữ pháp</span>
        <span>{lesson.dialogue.length} câu thoại</span>
      </div>
      <div className="mt-4">
        <ProgressBar value={progress} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          to={`/lessons/${lesson.id}`}
          className="inline-flex items-center gap-2 rounded-md bg-ocean px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <PlayCircle size={16} />
          Bắt đầu học
        </Link>
        <Link
          to={`/lessons/${lesson.id}/quiz`}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ListChecks size={16} />
          Làm quiz
        </Link>
      </div>
    </article>
  );
}
