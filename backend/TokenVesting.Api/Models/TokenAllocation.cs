namespace TokenVesting.Api.Models;

public sealed class TokenAllocation
{
    public required string WalletAddress { get; init; }

    public decimal TotalAllocated { get; init; }

    public decimal Claimed { get; init; }

    public decimal Claimable { get; init; }

    public required string Status { get; init; }
}
