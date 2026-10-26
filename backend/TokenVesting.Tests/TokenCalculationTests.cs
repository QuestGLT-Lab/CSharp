using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using TokenVesting.Api.Models;
using TokenVesting.Api.Services;
using Xunit;

namespace TokenVesting.Tests;

public class TokenCalculationTests
{
    private readonly ClaimCalculator _calculator = new();

    [Theory]
    [InlineData(1000, 350, 650)]
    [InlineData(800, 200, 600)]
    public void GetClaimable_ReturnsRemainingTokens(int allocated, int claimed, int expected)
    {
        var claimable = _calculator.GetClaimable(allocated, claimed);

        Assert.Equal((decimal)expected, claimable);
    }

    [Fact]
    public void GetClaimable_WhenNothingHasBeenClaimed_ReturnsFullAllocation()
    {
        var claimable = _calculator.GetClaimable(2000, 0);

        Assert.Equal(2000m, claimable);
    }

    [Fact]
    public void GetClaimable_WhenAllocationIsFullyClaimed_ReturnsZero()
    {
        var claimable = _calculator.GetClaimable(500, 500);

        Assert.Equal(0m, claimable);
    }

    [Fact]
    public void GetClaimable_NegativeAllocated_Throws()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => _calculator.GetClaimable(-1, 0));
    }

    [Fact]
    public void GetClaimable_NegativeClaimed_Throws()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => _calculator.GetClaimable(100, -5));
    }

    [Fact]
    public void GetClaimable_ClaimedExceedsAllocation_Throws()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => _calculator.GetClaimable(100, 101));
    }

    [Theory]
    [InlineData(0, 1000, "Not Started")]
    [InlineData(500, 500, "Fully Claimed")]
    [InlineData(250, 1000, "Vesting")]
    public void GetStatus_ReflectsClaimProgress(int claimed, int allocated, string expected)
    {
        var status = VestingService.GetStatus(allocated, claimed);

        Assert.Equal(expected, status);
    }
}

public class VestingApiTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public VestingApiTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task Allocations_ReturnsSampleWalletsAndStatuses()
    {
        var response = await _client.GetAsync("/api/vesting/allocations");

        response.EnsureSuccessStatusCode();
        var allocations = await response.Content.ReadFromJsonAsync<List<TokenAllocation>>();

        Assert.NotNull(allocations);
        Assert.Equal(4, allocations.Count);
        Assert.Contains(allocations, allocation => allocation.Status == "Not Started");
        Assert.Contains(allocations, allocation => allocation.Status == "Vesting");
        Assert.Contains(allocations, allocation => allocation.Status == "Fully Claimed");
    }

    [Fact]
    public async Task FullyClaimedAllocation_HasNothingLeftToClaim()
    {
        var response = await _client.GetAsync("/api/vesting/allocations");

        response.EnsureSuccessStatusCode();
        var allocations = await response.Content.ReadFromJsonAsync<List<TokenAllocation>>();
        var fullyClaimed = Assert.Single(allocations!, allocation => allocation.Status == "Fully Claimed");

        Assert.Equal(0m, fullyClaimed.Claimable);
    }

    [Fact]
    public async Task Summary_ReturnsAggregateTotals()
    {
        var response = await _client.GetAsync("/api/vesting/summary");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var summary = await response.Content.ReadFromJsonAsync<VestingSummary>();

        Assert.NotNull(summary);
        Assert.Equal(4300m, summary.TotalAllocated);
        Assert.Equal(950m, summary.TotalClaimed);
        Assert.Equal(3350m, summary.TotalClaimable);
    }
}
