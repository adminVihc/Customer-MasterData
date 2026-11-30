# Backlog (to import into a new GitHub Project)

## Feature 1: Customer CRUD Azure Functions
- [ ] Create customer (POST /customers)
- [ ] Read single customer by customerNumber (GET /customers/{customerNumber})
- [ ] List customers (GET /customers)
- [ ] Update customer (PUT /customers/{customerNumber})
- [ ] Delete customer (DELETE /customers/{customerNumber})
- [ ] Add mocked seed data
- [ ] Unit tests

## Feature 2: Infrastructure as Code (Bicep)
- [ ] Storage account, Log Analytics, App Insights
- [ ] Consumption plan and Function App
- [ ] Per-environment parameter files (dev/test/prod)
- [ ] Deployment script

## Feature 3: CI/CD and branching strategy
- [ ] Create `dev` branch from `main`
- [ ] Branch policy workflow (only dev -> main)
- [ ] Branch protection rules on main and dev
- [ ] Deploy dev -> TEST pipeline
- [ ] Deploy main -> PRODUCTION pipeline
