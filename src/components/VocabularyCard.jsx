import { Volume2 } from "lucide-react";
import { speak } from "../utils/speech";

export default function VocabularyCard({ item, index }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-ocean dark:bg-blue-950 dark:text-blue-200">
          {index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-lg font-bold text-slate-950 dark:text-white">{item.word}</h4>
            <span className="text-sm text-slate-500">{item.ipa}</span>
            <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {item.partOfSpeech}
            </span>
            <button
              type="button"
              onClick={() => speak(item.word)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-ocean text-white hover:bg-blue-700"
              title="Nghe phát âm"
            >
              <Volume2 size={16} />
            </button>
          </div>
          <p className="mt-2 font-semibold text-mint dark:text-emerald-300">{item.meaning}</p>
          <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">{item.example}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.translation}</p>
        </div>
      </div>
    </article>
  );
}
