import { Award, BookOpenCheck, Flame, GraduationCap } from "lucide-react";
import ProgressCard from "./ProgressCard";

export default function DashboardStats({ state, progress }) {
  const stats = [
    {
      title: "Tổng XP",
      value: state.xp,
      detail: "điểm",
      icon: Award,
      tone: "amber"
    },
    {
      title: "Streak",
      value: state.streak,
      detail: "ngày",
      icon: Flame,
      tone: "coral"
    },
    {
      title: "Bài hoàn thành",
      value: progress.completedLessons,
      detail: `${progress.totalLessons} bài`,
      icon: BookOpenCheck,
      tone: "green"
    },
    {
      title: "Cấp độ hiện tại",
      value: state.currentLevel.toUpperCase(),
      detail: "CEFR",
      icon: GraduationCap,
      tone: "blue"
    }
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.title} className="relative">
            <ProgressCard title={stat.title} value={stat.value} detail={stat.detail} tone={stat.tone} />
            <Icon className="absolute right-4 top-4 text-slate-300 dark:text-slate-700" size={22} />
          </div>
        );
      })}
    </div>
  );
}
