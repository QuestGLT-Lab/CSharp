using Microsoft.AspNetCore.Mvc;
using TokenVesting.Api.Models;
using TokenVesting.Api.Services;

namespace TokenVesting.Api.Controllers;

[ApiController]
[Route("api/vesting")]
public class VestingController : ControllerBase
{
    private readonly VestingService _vestingService;

    public VestingController(VestingService vestingService)
    {
        _vestingService = vestingService;
    }

    [HttpGet("allocations")]
    public ActionResult<IReadOnlyList<TokenAllocation>> GetAllocations()
    {
        return Ok(_vestingService.GetAllocations());
    }

    [HttpGet("summary")]
    public ActionResult<VestingSummary> GetSummary()
    {
        // TODO: Task A — return aggregate totals across all allocations:
        // totalAllocated, totalClaimed, and totalClaimable.
        // Use VestingService.GetSummary and the existing claimable calculation.
        // Do not hardcode the totals.
        return StatusCode(StatusCodes.Status501NotImplemented);
    }
}
