import { useEffect, useState } from "react";
import { AllocationsTable } from "./components/AllocationsTable";
import { ApiStatus } from "./components/ApiStatus";
import { AssessmentTasks } from "./components/AssessmentTasks";
import { Header } from "./components/Header";
import { SummaryCards } from "./components/SummaryCards";
import { fetchAllocations, fetchSummary } from "./services/api";
import type { TokenAllocation, VestingSummary } from "./types/vesting";

export default function App() {
  const [allocations, setAllocations] = useState<TokenAllocation[] | null>(null);
  const [summary, setSummary] = useState<VestingSummary | null>(null);
  const [allocationsError, setAllocationsError] = useState<string | null>(null);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);

      try {
        const rows = await fetchAllocations();
        if (!cancelled) {
          setAllocations(rows);
          setAllocationsError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setAllocations(null);
          setAllocationsError(error instanceof Error ? error.message : "Failed to load allocations.");
        }
      }

      try {
        const totals = await fetchSummary();
        if (!cancelled) {
          setSummary(totals);
          setSummaryError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setSummary(null);
          setSummaryError(error instanceof Error ? error.message : "Failed to load summary.");
        }
      }

      if (!cancelled) {
        setLoading(false);
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Vesting overview</h2>
            <p className="mt-1 text-sm text-slate-600">
              Four sample allocations. Summary totals load from the vesting API.
            </p>
          </div>
          <ApiStatus loading={loading} connected={!loading && allocationsError === null} />
        </div>
        <SummaryCards loading={loading} summary={summary} error={summaryError} />
        <AllocationsTable loading={loading} allocations={allocations} error={allocationsError} />
        <AssessmentTasks />
      </main>
    </div>
  );
}
