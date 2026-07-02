import { levels } from "../data";

export default function LevelTabs({ activeLevel, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
      {levels.map((level) => {
        const active = level.id === activeLevel;
        return (
          <button
            key={level.id}
            type="button"
            onClick={() => onChange(level.id)}
            className={`min-w-16 rounded-md px-4 py-2 text-sm font-semibold transition ${
              active
                ? "bg-ocean text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            {level.label}
          </button>
        );
      })}
    </div>
  );
}
