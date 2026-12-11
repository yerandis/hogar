# Architecture Extension — registered people, compatibility, favorites, notifications

**Status:** Proposed (technical analysis for the Extended MVP, modules M10–M15). **Nothing here changes decisions A1–A16** in `ARCHITECTURE.md`; it extends them. After the product owner approves the functional decisions in `DESIGN_SPEC.md` §13 (D-8 … D-14), the accepted items are merged into `ARCHITECTURE.md` as decisions X1–X12. Nothing is implemented before the M1 verification gate.

## 1. Impact summary
| Area | Impact | Verdict |
|---|---|---|
| Monolith, shared DB/schema (A1–A2) | Unchanged | No new services, no broker, no cache server |
| Tenancy (A2–A7) | Adopters are **not tenants**; they own user-scoped data | Add a second, explicit scoping rule (user-owned data); tenant filters keep failing closed |
| Auth (A9) | Second account type on the same Identity store and cookie scheme | Reuse; add account-type claim and policies |
| Email (A15: logging only) | Registration verification and password reset need real delivery | **Conflict → D-10** (SMTP adapter behind the existing `IEmailSender`) |
| Frontend | New `features/account/` tree + public header states | Lazy-loaded; existing admin tree untouched |
| Background work | Notification generation after animal changes | One in-process `BackgroundService` + DB outbox; no external queue |
| Animals (M4) | Structured compatibility attributes | Added in M4 (data collection starts early); scoring waits for M11 |

## 2. Decisions (technical, ordinary — decided here)
| # | Decision | Rationale |
|---|---|---|
| X1 | **Single ASP.NET Identity store**; `ApplicationUser.AccountType` ∈ {`OrganizationMember`, `Adopter`}. Members additionally have `OrganizationMembership` (tenant). Adopters have none | One credential system, one cookie; no duplicate security code |
| X2 | Auth cookie claims: `account_type` always; `org_id` + role **only** for members. Authorization policies `OrgMember`, `Adopter` | Tenant still comes only from the session (A3) |
| X3 | **Separate route groups and sign-in endpoints:** `/api/auth/*` (organizations), `/api/account/*` (people), `/api/me/*` (adopter data), `/api/admin/*` (org). Each endpoint rejects the other account type with the **same** generic error | Prevents confusion and cross-use; no enumeration of account types |
| X4 | Same email cannot be both a member and an adopter in the MVP | Avoids dual-role edge cases; revisit later |
| X5 | **User-scoped data** (profile, answers, favorites, notifications, preferences) carries `UserId` and is filtered by an EF global query filter on `IUserOwned` using the current user id. Entities that are tenant-owned keep `OrganizationId`; **adopter requests never read tenant-owned tables without the dedicated query services** | Same "forgetting a Where cannot leak" guarantee as A4 |
| X6 | Cross-tenant reads for adopters live in `MemberQueries` (like `PublicCatalogQueries`, A6): explicit `IgnoreQueryFilters()`, projection to DTOs, **published animals only**, no internal fields | One auditable place |
| X7 | **Compatibility is a pure domain service** (`CompatibilityCalculator` in `Hogar.Domain`): deterministic, no I/O, versioned (`modelVersion`), table-driven tests | Explainability and testability |
| X8 | **Compute on read; persist only what change detection needs.** Catalog sort/recommendations compute in memory over published animals (MVP scale: hundreds). A `MatchSnapshot` (user, animal, category, modelVersion, computedAt) is stored only for **favorites and notified animals** | Avoids a results table and invalidation machinery that nothing needs yet; add caching only when measured |
| X9 | Questionnaire answers stored as **typed JSON** (`ToJson()` owned type) with `answersSchemaVersion` and `Revision`; animal attributes as typed columns (owned type `AnimalCompatibility`) | Questionnaire evolves with model versions; animal data benefits from typed columns and later filtering |
| X10 | **Notifications:** `Notification` table (UserId, Type, optional AnimalId/RequestId, small JSON params, CreatedAt, ReadAt, `DedupKey` unique). Generation through a transactional **outbox** (`NotificationWork`) written in the same `SaveChanges` as the triggering change, processed by a hosted service | No lost events; no slow admin requests; no broker |
| X11 | **Requests ↔ people:** `Request.AdopterUserId` nullable FK. Organizations see requests via the tenant filter exactly as today; the adopter sees theirs via `MemberRequestQueries` projecting a **member-safe DTO** (no internal notes, no assignee, no internal status names) | Request privacy preserved both ways |
| X12 | Native ASP.NET rate limiting on register, sign-in, forgot-password, favorite toggles and the questionnaire save; antiforgery on all unsafe methods | Same stack as A13, no new dependency |

## 3. Data model additions
All adopter tables are **not** tenant-owned (no `OrganizationId`).
| Entity | Key fields | Notes |
|---|---|---|
| `AdopterProfile` | `UserId` (PK/FK), `DisplayName`, `Answers` (JSON), `AnswersSchemaVersion`, `Revision`, `CompatibilityConsentAt`, timestamps | Only the owner can read/write; no admin or organization endpoint exists |
| `Favorite` | `UserId`, `AnimalId`, `CreatedAt`, `LastSeenAvailability`, `LastSeenPublished` | Unique (`UserId`,`AnimalId`); animal may later become unavailable — the row stays, UI shows the state |
| `MatchSnapshot` | `UserId`, `AnimalId`, `Category`, `ModelVersion`, `ComputedAt` | Only for favorites and notified animals |
| `Notification` | see X10 | Retention 90 days (configurable) |
| `NotificationPreference` | `UserId`, settings JSON (per type: enabled, frequency, match threshold) | Defaults defined in `DESIGN_SPEC.md` §21 |
| `NotificationWork` (outbox) | `Id`, `Kind`, `AnimalId`/`UserId`, `CreatedAt`, `ProcessedAt` | Internal |
| `Animal.Compatibility` (owned) | fields from `COMPATIBILITY_MODEL.md` §2.2 + `CompatibilityRevision` | Organization-owned (tenant filter applies) |
| `Request.AdopterUserId` | nullable FK + index | Visitors stay `null` |
Account deletion: delete `AdopterProfile`, `Favorite`, `MatchSnapshot`, `Notification`, `NotificationPreference`; **unlink** `Request.AdopterUserId` (the request already belongs to the organization; retention rule → D-11).

## 4. Flows
- **Recompute triggers:** person's answers change (`Revision`++) → next read recomputes; animal published / availability changed / compatibility fields or size/age changed (`CompatibilityRevision`++) → outbox work item. A model-version change invalidates snapshots.
- **New-match notification:** on *animal published* or *becomes Disponible*, the worker evaluates it for adopters who have notifications enabled, species filter satisfied, a sufficiently reliable score and category ≥ their threshold; creates at most one notification per (user, animal, type) via `DedupKey`; groups same-day matches into one digest notification updated in place.
- **Favorite changes:** when a favorite's availability or publication changes, one notification per change (dedup by animal + new state).
- **Request updates:** when a request moves to a state with a member-visible meaning (see D-9), one notification for the linked adopter. Visitors receive nothing.
- **Reminders (max one each, user-configurable):** complete the questionnaire (once, after 7 days without completion); review answers (after 12 months).
- **No retroactive bursts:** completing or editing the questionnaire never creates a flood; at most one summary notification after the *first* completion.

## 5. Privacy and security
Data minimization (collected fields are exactly `COMPATIBILITY_MODEL.md` §2.1); explicit consent step before the questionnaire; the questionnaire is optional and every question allows "prefiero no decirlo"; owner-only access; logs and telemetry never contain answers; export (JSON) and deletion endpoints; separate deletion of *only* the questionnaire; no sharing of answers or scores with organizations (D-8 default); no third-party analytics on member pages; accounts require adults (confirmation at registration); verification email and reset tokens single-use with short expiry; generic errors on sign-in/forgot-password (no account enumeration).

## 6. Tests (added to the existing strategy A16)
Isolation integration tests on real PostgreSQL: org staff ↔ adopter data (both directions); adopter A never reads B's profile, favorites, notifications, requests; public/member DTOs contain no internal fields; adopter tokens cannot call `/api/admin/*`, member tokens cannot call `/api/me/*`; deletion removes all user-scoped rows and unlinks requests; notification dedup; outbox processing idempotence; calculator golden/property tests (`COMPATIBILITY_MODEL.md` §9).

## 7. Explicitly not built
Message queue/broker, search engine, ML or recommendation service, results cache server, push/e-mail notification channels (in-app only; e-mail only for account verification/reset), social graph, chat, organization-side analytics on favorites or matches, per-user ranking visible to organizations.

## 8. Risks and mitigations
| Risk | Mitigation |
|---|---|
| Score read as a promise or used to pre-filter applicants | Wording rules, rounding, category-first UI, D-8 default (organizations never see it), limitations text |
| Sparse animal data → mostly "insufficient" | Animal form shows completeness; M4 adds the fields before M11 so data accumulates; sort/recommendations only use scored results |
| Account spam / abuse | Rate limiting, email verification (D-10), honeypot on registration |
| Scope creep into a social product | Non-goals list in `PRODUCT_BRIEF_UPDATE.md` |
| Cross-account leaks | X5/X6 query rules + isolation tests in both directions |
