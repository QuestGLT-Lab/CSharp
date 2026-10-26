using TokenVesting.Api.Models;

namespace TokenVesting.Api.Services;

public sealed class VestingService
{
    private readonly ClaimCalculator _calculator;

    private static readonly (string Wallet, decimal Allocated, decimal Claimed)[] SampleAllocations =
    [
        ("0xA11CE0A11CE0A11CE0A11CE0A11CE0A11CE0A11C", 1000m, 250m),
        ("0xB0B0B0B0B0B0B0B0B0B0B0B0B0B0B0B0B0B0B0B0", 500m, 500m),
        ("0xC0FFEEC0FFEEC0FFEEC0FFEEC0FFEEC0FFEEC0FF", 2000m, 0m),
        ("0xD00DD00DD00DD00DD00DD00DD00DD00DD00DD00D", 800m, 200m),
    ];

    public VestingService(ClaimCalculator calculator)
    {
        _calculator = calculator;
    }

    public IReadOnlyList<TokenAllocation> GetAllocations()
    {
        return SampleAllocations
            .Select(item => new TokenAllocation
            {
                WalletAddress = item.Wallet,
                TotalAllocated = item.Allocated,
                Claimed = item.Claimed,
                Claimable = _calculator.GetClaimable(item.Allocated, item.Claimed),
                Status = GetStatus(item.Allocated, item.Claimed),
            })
            .ToList();
    }

    public VestingSummary GetSummary()
    {
        // TODO: Task A — sum allocated, claimed, and claimable amounts
        // from the current allocations. Do not hardcode the totals.
        throw new NotImplementedException();
    }

    public static string GetStatus(decimal allocated, decimal claimed)
    {
        if (claimed == 0)
        {
            return "Not Started";
        }

        if (claimed == allocated)
        {
            return "Fully Claimed";
        }

        return "Vesting";
    }
}
