export default function GrammarBlock({ item }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-lg font-bold text-slate-950 dark:text-white">{item.title}</h3>
      <div className="mt-3 rounded-md bg-slate-100 p-3 font-mono text-sm font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
        {item.formula}
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.explanation}</p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {item.examples.map((example) => (
          <div key={example.english} className="rounded-md bg-blue-50 p-3 dark:bg-blue-950/40">
            <p className="font-semibold text-slate-950 dark:text-white">{example.english}</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{example.vietnamese}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
        {item.commonMistake}
      </p>
    </article>
  );
}
