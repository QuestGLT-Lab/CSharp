import type { TokenAllocation, VestingSummary } from "../types/vesting";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5080";

async function getJson<T>(path: string): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`);
  } catch {
    throw new Error("Cannot reach the API. Start the backend on http://localhost:5080.");
  }

  if (response.status === 501) {
    throw new Error("GET /api/vesting/summary is not implemented yet.");
  }

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}).`);
  }

  return response.json() as Promise<T>;
}

export function fetchAllocations(): Promise<TokenAllocation[]> {
  return getJson<TokenAllocation[]>("/api/vesting/allocations");
}

export function fetchSummary(): Promise<VestingSummary> {
  return getJson<VestingSummary>("/api/vesting/summary");
}
