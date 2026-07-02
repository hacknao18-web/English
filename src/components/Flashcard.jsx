import { RotateCcw, ThumbsDown, ThumbsUp, Volume2 } from "lucide-react";
import { useState } from "react";
import { saveFlashcardStatus } from "../utils/storage";
import { speak } from "../utils/speech";

export default function Flashcard({ cards }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const current = cards[index];

  if (!cards.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-500 dark:border-slate-700">
        Bài này chưa có flashcard.
      </div>
    );
  }

  function rate(status) {
    saveFlashcardStatus(current.id, status);
    setFlipped(false);
    setIndex((index + 1) % cards.length);
  }

  return (
    <section className="mx-auto max-w-2xl">
      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        className="min-h-72 w-full rounded-lg border border-slate-200 bg-white p-8 text-left shadow-soft transition hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900"
      >
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          Thẻ {index + 1}/{cards.length}
        </p>
        {!flipped ? (
          <div className="mt-8">
            <div className="flex items-center gap-3">
              <h2 className="text-4xl font-bold text-slate-950 dark:text-white">{current.word}</h2>
              <span className="text-slate-500">{current.ipa}</span>
            </div>
            <p className="mt-4 text-slate-500 dark:text-slate-400">Chạm để xem nghĩa và ví dụ.</p>
          </div>
        ) : (
          <div className="mt-8">
            <h2 className="text-3xl font-bold text-mint dark:text-emerald-300">{current.meaning}</h2>
            <p className="mt-5 text-lg font-semibold text-slate-950 dark:text-white">{current.example}</p>
            <p className="mt-2 text-slate-600 dark:text-slate-300">{current.translation}</p>
          </div>
        )}
      </button>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => speak(current.word)}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <Volume2 size={16} /> Nghe
        </button>
        <button
          type="button"
          onClick={() => rate("known")}
          className="inline-flex items-center gap-2 rounded-md bg-mint px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          <ThumbsUp size={16} /> Biết rồi
        </button>
        <button
          type="button"
          onClick={() => rate("review")}
          className="inline-flex items-center gap-2 rounded-md bg-amber px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600"
        >
          <RotateCcw size={16} /> Học lại
        </button>
        <button
          type="button"
          onClick={() => rate("forgot")}
          className="inline-flex items-center gap-2 rounded-md bg-coral px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
        >
          <ThumbsDown size={16} /> Chưa nhớ
        </button>
      </div>
    </section>
  );
}
