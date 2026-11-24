# Architecture

## Decisions (resolved — do not re-open without reason)
| # | Decision | Why |
|---|---|---|
| A1 | Modular **monolith**, one deployable | Small team, no distributed-systems need |
| A2 | **Shared DB + shared schema** with `OrganizationId` | Public catalog queries cross organizations; DB/schema-per-tenant would make them painful. Lowest complexity |
| A3 | Tenant comes **only** from the auth session claim | Never trust client-supplied tenant ids |
| A4 | EF Core **global query filters** on tenant-owned entities | Forgetting a `Where` cannot leak data |
| A5 | `SaveChanges` stamps `OrganizationId` and rejects cross-tenant writes | Write-side isolation |
| A6 | Public reads live in `PublicCatalogQueries`, use explicit `IgnoreQueryFilters()` and project to public DTOs only | One auditable place for cross-tenant reads |
| A7 | Isolation integration tests (org A never sees/modifies org B) | Verification, not trust |
| A8 | Optional later: PostgreSQL Row-Level Security | Defense in depth |
| A9 | Auth: ASP.NET Core Identity + **HttpOnly cookie** + antiforgery | Safer for a SPA than JWT in JS storage |
| A10 | Dev: Vite proxy (`/api` → API) so SPA and API are same-origin; prod: same site | Cookies work identically in both |
| A11 | No MediatR / AutoMapper / generic repositories / CQRS | Simple application services + explicit mapping |
| A12 | Validation with DataAnnotations; errors as `ProblemDetails` | Built-in, enough |
| A13 | Native rate limiting + honeypot on public forms | Spam control without dependencies |
| A14 | `IImageStorage` (disk in dev, object storage later); server-side resize and EXIF stripping | Safe, responsive images |
| A15 | `IEmailSender` with a logging implementation in MVP | Real email is post-MVP |
| A16 | Tests: xUnit + Testcontainers (real PostgreSQL); Vitest + Testing Library; a few Playwright flows at the end | Filters/constraints must be tested on the real DB |

## Backend layout
```
src/
  Hogar.Domain          entities, enums, state-machine rules (no dependencies)
  Hogar.Application     use-case services, DTOs, abstractions (IImageStorage, IEmailSender, ICurrentUser)
  Hogar.Infrastructure  EF Core, Identity, storage, email implementations
  Hogar.Api             controllers, auth wiring, rate limiting, OpenAPI (Scalar in dev)
tests/
  Hogar.Api.Tests       integration tests (WebApplicationFactory; Testcontainers from M3)
```
Dependencies: `Application → Domain`, `Infrastructure → Application`, `Api → Application + Infrastructure`.
Feature folders inside projects: `Animals`, `Shelters`, `Requests`, `Auth`, `Public`.

## Frontend layout (`web/`)
Vite + React + TypeScript + Tailwind v4 (design tokens as CSS variables).
Added only when needed: React Router (public + lazy admin trees), TanStack Query, React Hook Form + Zod, Motion (shared photo transitions / page entry only), Fontsource fonts.
```
web/src/
  i18n/        all UI copy (es)
  design/      tokens + base components (M2)
  features/    public/, admin/ (M6, M7)
  lib/         api client
```

## Security baseline
Cookie auth + antiforgery · tenant from claims only · global filters · public DTO projection · rate limiting · image re-encoding and EXIF removal · minimal personal data in public routes · ProblemDetails without stack traces.

## Environment
- .NET 10 SDK, Node 22+, PostgreSQL 17 via Docker Compose.
- API dev URL `http://localhost:5080`, SPA `http://localhost:5173`.
