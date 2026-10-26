namespace TokenVesting.Api.Services;

/// <summary>
/// Calculates how many allocated tokens a wallet can still claim.
/// Amounts cannot be negative, and claimed tokens cannot exceed the allocation.
/// Invalid values throw <see cref="ArgumentOutOfRangeException"/>.
/// </summary>
public sealed class ClaimCalculator
{
    public decimal GetClaimable(decimal allocated, decimal claimed)
    {
        // TODO: Task B — this claimable-token calculation is incorrect.
        return allocated + claimed;
    }
}
