import { Link, useParams } from "react-router-dom";
import Quiz from "../components/Quiz";
import PlaceholderPage from "../components/PlaceholderPage";
import { lessons } from "../data";

export default function QuizPage() {
  const { lessonId } = useParams();
  const lesson = lessons.find((item) => item.id === lessonId);

  if (!lesson) {
    return <PlaceholderPage title="Không tìm thấy quiz" description="Bài học này chưa có trong dữ liệu mẫu." />;
  }

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <Link to={`/lessons/${lesson.id}`} className="text-sm font-semibold text-ocean hover:underline">
          Về bài học
        </Link>
        <h1 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">Quiz: {lesson.title}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          10 câu mỗi lượt, trộn ngẫu nhiên, đạt từ 7/10 để tự đánh dấu hoàn thành.
        </p>
      </div>
      <Quiz lesson={lesson} />
    </div>
  );
}
