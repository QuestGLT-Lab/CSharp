const tasks = [
  {
    id: "A",
    title: "Implement summary endpoint",
    detail: "GET /api/vesting/summary",
  },
  {
    id: "B",
    title: "Fix claimable calculation",
    detail: "ClaimCalculator.GetClaimable",
  },
];

export function AssessmentTasks() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 className="text-base font-semibold text-slate-900">Assessment tasks</h2>
        <p className="text-sm text-slate-500">Informational only. This page does not grade the work.</p>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {tasks.map((task) => (
          <li key={task.id} className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">Task {task.id}</p>
            <p className="mt-1 text-sm font-medium text-slate-900">{task.title}</p>
            <p className="mt-1 font-mono text-xs text-slate-500">{task.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
