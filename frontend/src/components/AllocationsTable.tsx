import type { TokenAllocation } from "../types/vesting";
import { formatTokens, shortenAddress } from "../types/vesting";

type AllocationsTableProps = {
  loading: boolean;
  allocations: TokenAllocation[] | null;
  error: string | null;
};

function statusClass(status: string): string {
  if (status === "Fully Claimed") {
    return "bg-emerald-50 text-emerald-700";
  }

  if (status === "Vesting") {
    return "bg-violet-50 text-violet-700";
  }

  return "bg-slate-100 text-slate-600";
}

export function AllocationsTable({ loading, allocations, error }: AllocationsTableProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-base font-semibold text-slate-900">Allocations</h2>
        <p className="mt-1 text-sm text-slate-500">Claimable amounts are returned by the API.</p>
      </div>

      {loading ? <p className="px-5 py-8 text-sm text-slate-500">Loading allocations…</p> : null}

      {!loading && error ? (
        <p className="px-5 py-8 text-sm text-rose-700">{error}</p>
      ) : null}

      {!loading && !error && allocations ? (
        <div className="overflow-x-auto">
          <table className="w-max min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="whitespace-nowrap px-5 py-3 font-medium">Wallet</th>
                <th className="whitespace-nowrap px-5 py-3 font-medium">Allocated</th>
                <th className="whitespace-nowrap px-5 py-3 font-medium">Claimed</th>
                <th className="whitespace-nowrap px-5 py-3 font-medium">Claimable</th>
                <th className="whitespace-nowrap px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {allocations.map((allocation) => (
                <tr key={allocation.walletAddress} className="border-t border-slate-100">
                  <td className="whitespace-nowrap px-5 py-3 font-mono text-slate-800" title={allocation.walletAddress}>
                    {shortenAddress(allocation.walletAddress)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-slate-800">{formatTokens(allocation.totalAllocated)}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-slate-800">{formatTokens(allocation.claimed)}</td>
                  <td className="whitespace-nowrap px-5 py-3 font-medium text-slate-900">{formatTokens(allocation.claimable)}</td>
                  <td className="whitespace-nowrap px-5 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClass(allocation.status)}`}>
                      {allocation.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}
