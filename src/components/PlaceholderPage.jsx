import { Sparkles } from "lucide-react";

export default function PlaceholderPage({ title, description }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-ocean dark:bg-blue-950 dark:text-blue-200">
          <Sparkles size={16} /> Sắp ra mắt
        </span>
        <h1 className="mt-5 text-3xl font-bold text-slate-950 dark:text-white">{title}</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">{description}</p>
      </div>
    </section>
  );
}
