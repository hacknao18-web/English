import VocabularyCard from "../components/VocabularyCard";
import { lessons } from "../data";

export default function VocabularyPage() {
  const words = lessons.flatMap((lesson) => lesson.vocabulary);

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-semibold text-ocean">Từ vựng theo chủ đề</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">A1: Chào hỏi và giới thiệu</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Danh sách từ vựng mẫu có IPA, nghĩa tiếng Việt, ví dụ và phát âm bằng Web Speech API.
        </p>
      </section>
      <div className="grid gap-3">
        {words.map((word, index) => (
          <VocabularyCard key={word.id} item={word} index={index} />
        ))}
      </div>
    </div>
  );
}
