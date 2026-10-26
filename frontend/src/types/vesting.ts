export type TokenAllocation = {
  walletAddress: string;
  totalAllocated: number;
  claimed: number;
  claimable: number;
  status: string;
};

export type VestingSummary = {
  totalAllocated: number;
  totalClaimed: number;
  totalClaimable: number;
};

export function formatTokens(value: number): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value);
}

export function shortenAddress(address: string): string {
  if (address.length < 12) {
    return address;
  }

  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}
