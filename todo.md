# Token Vesting Tracker — 10-minute assessment

You have 10 minutes to complete both tasks below.

Work in the existing project. Keep the code readable, preserve behavior that already works, and do not add a database, external API, wallet connection, or blockchain deployment. You do not need to change the React frontend.

Run the tests if time permits:

```bash
dotnet test
```

Some tests fail until both tasks are finished. That is expected.

## Task A — Implement the summary endpoint

Implement:

```http
GET /api/vesting/summary
```

Return the aggregate totals across all current token allocations:

- total allocated tokens
- total claimed tokens
- total claimable tokens

Example shape only. The zeros are not the expected totals:

```json
{
  "totalAllocated": 0,
  "totalClaimed": 0,
  "totalClaimable": 0
}
```

Start in `VestingController.GetSummary` and `VestingService.GetSummary`. Calculate the totals from the sample allocations. Do not hardcode them.

## Task B — Fix the claimable-token calculation

The claimable balance calculated by `ClaimCalculator.GetClaimable` is incorrect.

Fix that calculation. Invalid amounts should follow the rules already described on `ClaimCalculator` and covered by the unit tests.
