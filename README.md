# Hogar

Animal adoption platform for organizations and shelters (multi-organization SaaS, B2B2C). Work in progress.

See `PRODUCT_BRIEF.md`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `DEVELOPMENT_PLAN.md`.

## Quick start
```bash
docker compose up -d db            # PostgreSQL
bash scripts/bootstrap-backend.sh  # one-time: creates the .NET solution (M1)
dotnet run --project src/Hogar.Api # API on http://localhost:5080
cd web && npm install && npm run dev
```
