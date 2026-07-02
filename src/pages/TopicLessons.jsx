import { Link, useParams } from "react-router-dom";
import LessonCard from "../components/LessonCard";
import PlaceholderPage from "../components/PlaceholderPage";
import { lessons, topics } from "../data";
import { useLearningState } from "../hooks/useLearningState";

export default function TopicLessons() {
  const { topicId } = useParams();
  const state = useLearningState();
  const topic = topics.find((item) => item.id === topicId);
  const topicLessons = lessons.filter((lesson) => lesson.topicId === topicId);

  if (!topic) {
    return <PlaceholderPage title="Không tìm thấy chủ đề" description="Chủ đề này chưa có trong dữ liệu mẫu." />;
  }

  if (!topicLessons.length) {
    return (
      <PlaceholderPage
        title={topic.viTitle}
        description="Chủ đề này đã có trong lộ trình và sẽ được bổ sung bài học chi tiết ở các phiên bản sau."
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <Link to="/roadmap" className="text-sm font-semibold text-ocean hover:underline">
          Về lộ trình
        </Link>
        <h1 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">{topic.title}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">{topic.viTitle}</p>
      </div>
      <div className="grid gap-4">
        {topicLessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            completed={state.completedLessons.includes(lesson.id)}
          />
        ))}
      </div>
    </div>
  );
}
