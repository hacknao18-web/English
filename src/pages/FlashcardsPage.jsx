import { Link, useParams } from "react-router-dom";
import Flashcard from "../components/Flashcard";
import PlaceholderPage from "../components/PlaceholderPage";
import { lessons } from "../data";
import { useState } from "react";

const levels = ["a2", "b1", "b2"];

export default function FlashcardsPage() {
  const { lessonId } = useParams();
  const [selectedLevel, setSelectedLevel] = useState("a2");
  const lesson = lessonId ? lessons.find((item) => item.id === lessonId) : undefined;

  if (lessonId && !lesson) {
    return <PlaceholderPage title="Không tìm thấy flashcard" description="Bài học này chưa có trong dữ liệu mẫu." />;
  }

  if (!lessonId) {
    const levelLessons = lessons.filter((item) => item.level === selectedLevel);
    const cards = levelLessons.flatMap((item) =>
      item.vocabulary.map((word) => ({
        ...word,
        id: `${item.id}-${word.id}`
      }))
    );

    return (
      <div className="space-y-5">
        <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-semibold text-ocean">Flashcard A2 - B2</p>
          <h1 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">Luyện từ vựng bằng flashcard</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            Chọn cấp độ để ôn toàn bộ từ vựng trong các bài học. Bấm vào thẻ để lật nghĩa, dùng nút nghe để luyện phát âm.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {levels.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setSelectedLevel(level)}
                className={`rounded-md px-4 py-2 text-sm font-bold uppercase transition ${
                  selectedLevel === level
                    ? "bg-ocean text-white"
                    : "border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm font-semibold text-slate-500 dark:text-slate-400">
            {cards.length} thẻ từ {levelLessons.length} bài học {selectedLevel.toUpperCase()}
          </p>
        </div>
        <Flashcard cards={cards} />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <Link to={`/lessons/${lesson.id}`} className="text-sm font-semibold text-ocean hover:underline">
          Về bài học
        </Link>
        <h1 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">Flashcard: {lesson.title}</h1>
      </div>
      <Flashcard cards={lesson.vocabulary} />
    </div>
  );
}
