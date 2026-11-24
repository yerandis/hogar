# Development Plan

Strictly sequential: a module closes only when its criteria pass with no errors.

| # | Module | Depends on | Status | Closing criteria |
|---|---|---|---|---|
| M0 | Base documentation | — | ✅ done | Four docs exist and agree |
| M1 | Environment & skeleton | M0 | 🔄 in verification | Backend builds, health test green; web lint/typecheck/test/build green; PostgreSQL up via Compose; CI file present |
| M2 | Design system (tokens, fonts, base components, `/styleguide`) | M1 | ⏳ | Validated at 9 widths; AA contrast; reduced-motion honored |
| M3 | Backend core: domain, EF Core, multi-tenancy, auth | M1 | ⏳ | Migration applied; login works; isolation tests green |
| M4 | Backend: shelters, animals, photos | M3 | ⏳ | Protected CRUD with integration tests |
| M5 | Backend: requests (3 flows) + public API | M4 | ⏳ | State machines tested; public catalog leaks nothing |
| M6 | Public frontend | M2, M5 | ⏳ | Full flows against the real API |
| M7 | Admin frontend | M2, M5 | ⏳ | Inbox and management operational |
| M8 | Integration, security, e2e | M6, M7 | ⏳ | Playwright green; security review done |
| M9 | Release prep (README, demo seed, deploy) | M8 | ⏳ | Repo ready for GitHub; demo deployable |

## M1 checklist
- [ ] Repo: `.gitignore`, `.editorconfig`, `Directory.Build.props`
- [ ] Solution with 4 projects + 1 test project, references per ARCHITECTURE.md
- [ ] API: `/api/health`, ProblemDetails, OpenAPI + Scalar (dev), port 5080
- [ ] Integration test for `/api/health`
- [ ] `docker-compose.yml` with PostgreSQL 17 and healthcheck
- [ ] Web: Vite + React + TS + Tailwind v4 + Vitest, proxy `/api`
- [ ] CI workflow (backend + web)
