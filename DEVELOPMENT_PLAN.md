# Development Plan

Strictly sequential: a module closes only when its criteria pass with no errors.

**Reference documents:** [`PRODUCT_BRIEF.md`](PRODUCT_BRIEF.md) (scope) · [`ARCHITECTURE.md`](ARCHITECTURE.md) (technical decisions) · [`docs/DESIGN_SPEC.md`](docs/DESIGN_SPEC.md) (views, composition, states) · [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) (tokens, typography, components). The design phase is **closed**: decisions are consolidated in `DESIGN_SPEC.md` §14; reopen only with a written reason.

**Extended MVP (registered people, compatibility):** defined but **not scheduled until the owner approves D-13**. Reference: [`docs/COMPATIBILITY_MODEL.md`](docs/COMPATIBILITY_MODEL.md) (scoring), [`docs/ARCHITECTURE_EXTENSION.md`](docs/ARCHITECTURE_EXTENSION.md) (technical impact, proposed decisions X1–X12), [`PRODUCT_BRIEF_UPDATE.md`](PRODUCT_BRIEF_UPDATE.md) (merge-ready brief sections), `DESIGN_SPEC.md` Part II. Nothing in M10–M15 starts before the M1 verification gate is closed, and none of it changes the initial MVP scope (M0–M9).

| # | Module | Depends on | Status | Closing criteria |
|---|---|---|---|---|
| M0 | Base documentation | — | ✅ done | Four docs exist and agree |
| M1 | Environment & skeleton | M0 | ✅ done — **verification pending** (see gate below) | Backend and frontend checks pass locally and in GitHub Actions; PostgreSQL runs via Compose |
| M2 | Design system (tokens, fonts, base components, `/styleguide`) | M1 | ⏳ | Validated at the **nine widths** 320, 360, 375, 390, 768, 1024, 1280, 1440, 1920; every token pair in `DESIGN_SYSTEM.md` §2.3 re-verified (AA); reduced-motion honored; M2 components listed in `DESIGN_SYSTEM.md` §7 built with all states |
| M3 | Backend core: domain, EF Core, multi-tenancy, auth | M1 | ⏳ | Migration applied; login works; isolation tests green; the identity user carries an `AccountType` (OrganizationMember now, Adopter reserved) so the Extended MVP needs no identity migration |
| M4 | Backend: shelters, animals, photos | M3 | ⏳ | Protected CRUD with integration tests; animals include the **structured compatibility attributes** (data only, no scoring) |
| M5 | Backend: requests (3 flows) + public API | M4 | ⏳ | State machines tested; public catalog leaks nothing |
| M6 | Public frontend | M2, M5 | ⏳ | Full flows against the real API; all views P1–P10 of `DESIGN_SPEC.md` §5 |
| M7 | Admin frontend | M2, M5 | ⏳ | Inbox and management operational; views A1–A8 (A9 if D-1 approved) of `DESIGN_SPEC.md` §6 |
| M8 | Integration, security, e2e | M6, M7 | ⏳ | Playwright green; security review done |
| M9 | Release prep — **initial MVP** (README, demo seed, deploy) | M8 | ⏳ | Repo ready for GitHub; demo deployable; legal copy supplied (D-7) |
| M10 `[Ext]` | Person accounts: register, verify e-mail, sign in, reset password, profile basics, export/delete | M3 (+ D-10) | proposed | Account-type isolation tests green in both directions; rate limiting; verification and reset flows tested; SMTP adapter behind `IEmailSender` |
| M11 `[Ext]` | Compatibility: questionnaire storage and API, `CompatibilityCalculator` (model v1), member queries, favorites | M4, M10 | proposed | Golden and property tests green (`COMPATIBILITY_MODEL.md` §9); no field outside §2 read; model feature-flagged; D-12 review done before production |
| M12 `[Ext]` | Member frontend: account views, questionnaire, profile, `CompatibilityPanel` and extended components, favorites, Para ti, catalog integration, P11 | M2, M6, M10, M11 | proposed | All Part II views at the nine widths; meter accessible (role, labels, reduced motion); visitor flows unchanged |
| M13 `[Ext]` | Notifications: outbox + worker, API, in-app center, preferences, de-duplication | M10, M11, M5 | proposed | Dedup and idempotence tested; digest grouping; preferences honored; no retroactive bursts |
| M14 `[Ext]` | Request tracking and prefill: link requests to accounts, member-safe DTO, tracking UI, prefilled forms | M5, M10, M12 | proposed | Member never receives internal notes/status names/assignee; organizations see no affinity; prefill sends only submitted fields |
| M15 `[Ext]` | Extended integration: e2e, privacy review, isolation both ways, bias/wording review, a11y audit | M12–M14 | proposed | Playwright flows (register → questionnaire → favorite → request → notification); privacy checklist signed; extended release prep |

## Verification gate before M2
M1 is **not** re-opened or reduced. The ZIP used during the design phase was an incomplete copy of the repository (it lacked, among others, the solution file, `tests/`, `.github/`, `docs/`, `.editorconfig`, `Directory.Build.props`, `PRODUCT_BRIEF.md`, `.env.example` and `scripts/`, all of which the README lists). Before starting M2, verify M1 against a **complete** copy: `dotnet build`, `dotnet test` (including the `/api/health` test), `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `docker compose up -d db` healthy, and the CI workflow green. Record the result here.

## Module notes derived from the design phase
- **M2** — scope: tokens, fonts (Fontsource, self-hosted), the arch utility, M2-priority components from `DESIGN_SYSTEM.md` §7 (Button, IconButton, Input, Select, Textarea, Checkbox/Radio, SelectableRow, FormField, Badge family, AnimalCard, OrganizationCard, Breadcrumb, EmptyState, Dialog, Pagination, Tabs, Table/CardList, Avatar, Toast, Skeleton, NavigationShell), and `/styleguide`. Suggested order: tokens/type → base form components → badges/cards → navigation shells → styleguide verification.
- **M3** — add `AccountType` to the identity user from the start (value `OrganizationMember`); keep tenant filters failing closed for users without an organization claim.
- **M4** — the animal form gets Block 4 *Compatibilidad y cuidados* (`DESIGN_SPEC.md` §22) and the schema stores the attributes of `COMPATIBILITY_MODEL.md` §2.2 as typed columns (owned type); the public profile's "Convivencia y cuidados" list reads from them. No scoring in M4.
- **M5** — must expose what the views need: public animal list/detail with availability and organization summary (public DTOs only), public organization list/detail (only fields flagged public), request creation for the three processes (adoption linked to an animal; relocation and return with an organization identifier — see D-2), a rule for the home hero's featured animal.
- **M6** — adds views not in the original set: Other requests (P4), Public organization profile (P9), For organizations (P8), legal and system pages (P10).
- **M7** — inbox tabs with counts (*Por atender / En evaluación / Resueltas / Todas*); request detail with process-specific answer groups; the animals list with grid/table toggle and two distinct badge forms; A9 only if D-1 is approved.

## Extended MVP — proposed order and dependencies
M10 → M11 (needs M4 data) → M12 (needs M2, M6) → M13 → M14 → M15. M12–M14 may overlap once M11's API is stable. **Release strategy (D-13):** tag the initial MVP after M9; ship the Extended MVP after M15. Technical impact is assessed in `docs/ARCHITECTURE_EXTENSION.md`: no new services; one hosted worker plus a DB outbox; user-scoped data filtered by user id; adopters are not tenants. After approval, accepted decisions X1–X12 are merged into `ARCHITECTURE.md` (A15 is superseded for account e-mails by D-10).

## Open product decisions (defaults documented in `DESIGN_SPEC.md` §13)
Initial MVP: D-1 team invitations and the *Accept invitation* view · D-2 organization selection for relocation/return · D-3 status model and applicant notification · D-4 shelter deactivation with animals · D-5 adoption requests for animals *En proceso* · D-6 publish requirements · D-7 public contact address and legal/editorial copy.
Extended MVP: D-8 sharing with organizations · D-9 request status visible to people · D-10 real e-mail delivery · D-11 retention and deletion · D-12 approval/validation of model v1 · D-13 scope tiers and release order · D-14 visitors and affinity.

## Known configuration inconsistencies (documented, not changed)
Verified against the files in the received copy; resolve during the M1 verification gate against the full repository.

| # | Finding | Evidence | Proposed resolution |
|---|---|---|---|
| 1 | **API dev port.** `ARCHITECTURE.md` says `http://localhost:5080`; the rest says **5067**. | `launchSettings.json` (`http` profile 5067; `https` profile 7262 + 5067), `web/vite.config.ts` proxy target 5067, `README.md` 5067, this plan 5067 | Real configuration = **5067**; `ARCHITECTURE.md` line is stale. Update that one line after the verification gate |
| 2 | **PostgreSQL port.** Compose default is 5432; the local `.env` sets 5433. | `docker-compose.yml` (`${POSTGRES_PORT:-5432}`), `.env` (5433, gitignored), README says to change `POSTGRES_PORT` if 5432 is busy | Not a conflict (local override). The M3 connection string must read the same variables; `.env.example` should hold the documented default |
| 3 | **HTTPS redirection vs HTTP proxy.** `Program.cs` calls `UseHttpsRedirection()` while the Vite proxy targets `http://localhost:5067`; the `https` launch profile defines port 7262. | `Program.cs`, `launchSettings.json`, `vite.config.ts` | Check behavior in the M1 gate; if proxied requests are redirected, restrict redirection to non-Development environments. Do not change before verifying |
| 4 | **Scalar.** `Scalar.AspNetCore` is referenced but not mapped; the plan lists OpenAPI only for M1 while the master prompt expects Scalar in Development. | `Hogar.Api.csproj`, `Program.cs` | Decide in the gate: map Scalar in Development or drop the reference |
| 5 | **Leftover template code** (commented block) at the end of `Program.cs`. | `Program.cs` | Remove during the gate (no behavior change) |
| 6 | **README vs received ZIP.** README lists `.github/`, `docs/`, `scripts/`, `tests/Hogar.Api.Tests`, `Hogar.slnx`, `.env.example`, `PRODUCT_BRIEF.md`. | README project-structure and documentation sections | Treated as an incomplete copy, not as missing work |
| 7 | **Validation widths.** The old design doc listed eight widths while this plan said nine. | previous `DESIGN_SYSTEM.md`, this plan | **Resolved:** nine widths defined (see M2 row and `DESIGN_SPEC.md` §3.2) |
| 8 | **Dependency versions.** `web/package.json` pins very recent majors (TypeScript ~7.0, Vite 8, Vitest 5, React 19.3). | `web/package.json` | Confirm `npm ci` and CI pass in the gate; no change otherwise |

## M1 checklist
- [x] Repo: `.gitignore`, `.editorconfig`, `Directory.Build.props`
- [x] Solution with 4 projects + 1 test project, references per ARCHITECTURE.md
- [x] API: `/api/health`, ProblemDetails, OpenAPI (Development), port 5067
- [x] Integration test for `/api/health`
- [x] `docker-compose.yml` with PostgreSQL 17 and healthcheck
- [x] Web: Vite + React + TS + Tailwind v4 + Vitest, proxy `/api`
- [x] CI workflow (backend + web)
- [ ] Verified against a complete copy of the repository (gate above)
