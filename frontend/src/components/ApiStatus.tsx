import { API_BASE_URL } from "../services/api";

type ApiStatusProps = {
  loading: boolean;
  connected: boolean;
};

export function ApiStatus({ loading, connected }: ApiStatusProps) {
  const label = loading ? "Checking backend…" : connected ? "Backend connected" : "Backend unavailable";
  const dotClass = loading ? "bg-amber-400" : connected ? "bg-emerald-500" : "bg-rose-500";

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700">
      <span className={`h-2 w-2 rounded-full ${dotClass}`} />
      <span>{label}</span>
      <span className="hidden text-slate-400 sm:inline">{API_BASE_URL}</span>
    </div>
  );
}
