export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
            Developer Assessment
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Token Vesting Tracker
          </h1>
        </div>
        <p className="max-w-sm text-sm text-slate-600">
          Sample ERC-20 vesting allocations. Balances come from the local API.
        </p>
      </div>
    </header>
  );
}
