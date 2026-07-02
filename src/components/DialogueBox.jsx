import { Volume2 } from "lucide-react";
import { speak } from "../utils/speech";

export default function DialogueBox({ lines }) {
  return (
    <div className="space-y-3">
      {lines.map((line, index) => (
        <article
          key={`${line.speaker}-${index}`}
          className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-ocean">{line.speaker}</p>
              <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white">{line.text}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{line.pronunciation}</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{line.translation}</p>
            </div>
            <button
              type="button"
              onClick={() => speak(line.text)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-ocean text-white hover:bg-blue-700"
              title="Nghe câu thoại"
            >
              <Volume2 size={17} />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
