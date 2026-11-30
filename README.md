# Customer-MasterData

HTTP-triggered Azure Functions (Node.js, v4 model) for CRUD on customer records keyed by `customerNumber`, backed by in-memory mocked data (C1001–C1003).

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/customers` | List |
| GET | `/api/customers/{customerNumber}` | Read |
| POST | `/api/customers` | Create (body requires `customerNumber`) |
| PUT | `/api/customers/{customerNumber}` | Update |
| DELETE | `/api/customers/{customerNumber}` | Delete |

Run: `npm install && npm test`; locally `cp local.settings.sample.json local.settings.json && func start`.

## Deploy
`./deploy.sh <dev|test|prod> <resource-group> [location]` deploys `infra/main.bicep` (Storage, Log Analytics, App Insights, Consumption plan, Function App) and publishes the code.

## Branching strategy
- `main` = production; `dev` is created from `main`.
- Feature branches are created from `dev` and merged into `dev` via PR.
- `dev` is deployed to TEST (after the feature is merged into dev).
- Only `dev` may be merged into `main` (production release). Feature branches must never target `main` — enforced by `.github/workflows/branch-policy.yml`; also configure branch protection on `main` requiring the "Branch policy" check.

## Backlog (GitHub Project)
See [docs/backlog.md](docs/backlog.md) for the Features and sub-tasks to load into a GitHub Project.
