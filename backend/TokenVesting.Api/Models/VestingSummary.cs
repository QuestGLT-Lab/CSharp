namespace TokenVesting.Api.Models;

public sealed class VestingSummary
{
    public decimal TotalAllocated { get; init; }

    public decimal TotalClaimed { get; init; }

    public decimal TotalClaimable { get; init; }
}
