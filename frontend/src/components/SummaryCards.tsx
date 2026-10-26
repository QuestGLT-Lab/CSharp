import type { VestingSummary } from "../types/vesting";
import { formatTokens } from "../types/vesting";

type SummaryCardsProps = {
  loading: boolean;
  summary: VestingSummary | null;
  error: string | null;
};

const cards = [
  { key: "totalAllocated", label: "Total Allocated", caption: "Tokens assigned to wallets" },
  { key: "totalClaimed", label: "Total Claimed", caption: "Tokens already claimed" },
  { key: "totalClaimable", label: "Total Claimable", caption: "Tokens still available to claim" },
] as const;

export function SummaryCards({ loading, summary, error }: SummaryCardsProps) {
  if (loading) {
    return (
      <section className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.key} className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        ))}
      </section>
    );
  }

  if (error || !summary) {
    return (
      <section className="rounded-2xl border border-dashed border-violet-300 bg-violet-50 px-5 py-6">
        <h2 className="text-sm font-semibold text-violet-900">Summary unavailable</h2>
        <p className="mt-1 text-sm text-violet-800">
          {error ?? "The summary endpoint did not return totals."}
        </p>
      </section>
    );
  }

  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <article key={card.key} className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <p className="text-sm font-medium text-slate-500">{card.label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            {formatTokens(summary[card.key])}
          </p>
          <p className="mt-2 text-sm text-slate-500">{card.caption}</p>
        </article>
      ))}
    </section>
  );
}
