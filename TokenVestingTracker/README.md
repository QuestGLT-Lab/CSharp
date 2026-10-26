# Token Vesting Tracker

A small token-vesting dashboard for a C# developer screening test. It shows sample ERC-20 style allocations, how much each wallet has already claimed, and how much the API currently reports as claimable.

The timed work is described in [todo.md](todo.md). The app runs locally with in-memory sample data. No database, wallet, testnet, or private key is required.

The starter project is runnable. The two assessment tasks are deliberately unfinished, so some unit tests fail until those tasks are complete.

## Prerequisites

Install these before you start:

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js 20 or later](https://nodejs.org/) (npm is included)

Check the installs:

```bash
dotnet --version
node --version
```

`dotnet --version` should report an 8.x SDK, or a newer SDK that can target `net8.0`.

## Run the backend

From the repository root:

```bash
dotnet run --project backend/TokenVesting.Api
```

The API listens on:

```text
http://localhost:5080
```

Useful checks:

- http://localhost:5080/api/vesting/allocations
- http://localhost:5080/api/vesting/summary

`/api/vesting/summary` is assessment Task A. Until it is implemented, that route responds with HTTP 501 and the dashboard shows a summary error. The allocations route still works.

## Run the frontend

In a second terminal, from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

The page loads allocations from the API. Claimable balances are calculated by the backend, not in React.

To point the UI at a different API origin, set `VITE_API_BASE_URL` before starting Vite:

```bash
# macOS and Linux
VITE_API_BASE_URL=http://localhost:5080 npm run dev
```

```powershell
# Windows PowerShell
$env:VITE_API_BASE_URL="http://localhost:5080"
npm run dev
```

The default is already `http://localhost:5080`, so this is only needed if you change the API port.

## Run the tests

From the repository root:

```bash
dotnet test
```

On Windows, macOS, and Linux the command is the same.

## Ports and CORS

| App | URL |
| --- | --- |
| API | http://localhost:5080 |
| Frontend | http://localhost:5173 |

The API allows browser calls from `http://localhost:5173` and `http://127.0.0.1:5173`. The policy is in `backend/TokenVesting.Api/Program.cs`.

If a page says the backend is unavailable:

1. Confirm the API process is running.
2. Open http://localhost:5080/api/vesting/allocations directly. You should get a JSON array.
3. Use `localhost` in both the API and the browser. `localhost` and `127.0.0.1` are different CORS origins.
4. If port 5080 is already in use, change `applicationUrl` in `backend/TokenVesting.Api/Properties/launchSettings.json` and start the frontend with the same origin in `VITE_API_BASE_URL`.
5. If you change the Vite port, add that exact origin to the CORS policy.

This project uses HTTP so you do not need a local HTTPS development certificate.

Vite cannot start when `#` or `?` appears anywhere in the project path. `npm run dev` and `npm run build` detect that and run Vite from a temporary copy. A folder named `C#` is the usual cause. Moving the repository to a path without those characters also works.
