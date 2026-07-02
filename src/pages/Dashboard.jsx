import { ArrowRight, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";
import DashboardStats from "../components/DashboardStats";
import LessonCard from "../components/LessonCard";
import ProgressBar from "../components/ProgressBar";
import { lessons, levels } from "../data";
import { useLearningState } from "../hooks/useLearningState";
import { getOverallProgress } from "../utils/progress";

export default function Dashboard() {
  const state = useLearningState();
  const progress = getOverallProgress(state.completedLessons);
  const userName = state.user?.name ?? "Minh Anh";
  const currentLevel = levels.find((level) => level.id === state.currentLevel) ?? levels[0];
  const nextLesson =
    lessons.find((lesson) => !state.completedLessons.includes(lesson.id)) ?? lessons[0];
  const recentLessons = state.recentLessons
    .map((id) => lessons.find((lesson) => lesson.id === id))
    .filter(Boolean);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold text-ocean">Xin chào, {userName}</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">
              Tiếp tục học tiếng Anh hôm nay
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
              Từ vựng có phát âm, ngữ pháp tiếng Việt, hội thoại thực tế - mỗi ngày 15 phút.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to={`/lessons/${nextLesson.id}`}
                className="inline-flex items-center gap-2 rounded-md bg-ocean px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                <PlayCircle size={18} /> Tiếp tục học
              </Link>
              <Link
                to="/roadmap"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Xem lộ trình <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 p-5 dark:bg-slate-950">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Cấp độ hiện tại</p>
                <p className="text-2xl font-black text-slate-950 dark:text-white">
                  {currentLevel.label} - {currentLevel.viName}
                </p>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200">
                {progress.percent}%
              </span>
            </div>
            <div className="mt-5">
              <ProgressBar value={progress.percent} height="h-3" />
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              {progress.completedLessons}/{progress.totalLessons} bài, {progress.completedTopics}/
              {progress.totalTopics} chủ đề.
            </p>
          </div>
        </div>
      </section>

      <DashboardStats state={state} progress={progress} />

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-950 dark:text-white">Gợi ý bài học tiếp theo</h2>
            <Link to="/practice" className="text-sm font-semibold text-ocean hover:underline">
              Luyện tập tổng hợp
            </Link>
          </div>
          <LessonCard lesson={nextLesson} completed={state.completedLessons.includes(nextLesson.id)} />
        </div>
        <aside className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-slate-950 dark:text-white">Bài học gần đây</h2>
          <div className="mt-4 space-y-3">
            {recentLessons.length ? (
              recentLessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  to={`/lessons/${lesson.id}`}
                  className="block rounded-md bg-slate-50 p-3 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800"
                >
                  <p className="font-semibold text-slate-950 dark:text-white">{lesson.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{lesson.estimatedMinutes} phút</p>
                </Link>
              ))
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Bắt đầu bài đầu tiên để lịch sử học xuất hiện tại đây.
              </p>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}
