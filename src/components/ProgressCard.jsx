import ProgressBar from "./ProgressBar";

export default function ProgressCard({ title, value, detail, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-200",
    green: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200",
    amber: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-200",
    coral: "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-200"
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">{value}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
          {detail}
        </span>
      </div>
      {typeof value === "number" && value <= 100 ? (
        <div className="mt-4">
          <ProgressBar value={value} />
        </div>
      ) : null}
    </section>
  );
}
