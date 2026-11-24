# Product Brief — Hogar (working name)

> Conventions: code, entities, commits and docs in **English**; UI copy in **Spanish**, centralized in `web/src/i18n`.

## Problem
Small and mid-size shelters manage animals and adoption requests with spreadsheets, WhatsApp and social media. Information is scattered and animals have little visibility. Adopters must search shelter by shelter.

## Value proposition
- **Organizations:** one place to publish animals and run adoption, rehoming and re-entry requests with an orderly flow.
- **Public:** a free, warm, photo-first portal to discover animals from many shelters and apply without creating an account.
- **Differentiator:** the three processes are **human coordination**, not a marketplace. No automatic publishing, no transactions.

## Business model
- Public portal is free. People never pay to browse or apply.
- Future (not in MVP): organization subscriptions, plans by capabilities/shelter count, sponsorships, donations.
- No billing, subscriptions or automated onboarding in v1.

## Users
| User | Account | Responsibility |
|---|---|---|
| Visitor / applicant | No (MVP) | Browse, submit requests with contact data |
| Organization staff | Yes | Manage animals and requests of their organization |
| Organization admin | Yes | Staff capabilities + shelters, team, organization profile |
| Platform operator | No UI | Organizations are created by seed/script in MVP |

A user belongs to **one** organization in the MVP.

## Domain
**Organization → Shelter → Animal.** Every organization is born with a default shelter; the UI hides the shelter selector when there is only one.

## The three processes
All use a single `Request` entity (type, status, shared contact data; rehoming details as an owned type). Each request targets **one specific organization**.

| Process | Applicant action | Status flow | Animal side effects |
|---|---|---|---|
| **Adoption** | Picks a published animal | `New → InReview → Approved → Completed` (or `Rejected`/`Withdrawn`) | Approved → `Reserved`; Completed → `Adopted`; Rejected/Withdrawn → `Available` |
| **Rehoming** | Picks an organization, describes their animal | `New → InReview → Accepted → Completed` (or `Declined`) | On completion, staff registers the animal as `Draft`, linked to the request |
| **Re-entry** | Picks an organization, gives the public code (or name) of the adopted animal | Same as rehoming | On completion the animal becomes `Draft` until staff republishes |

Animal statuses: `Draft`, `Available`, `Reserved`, `Adopted`, `Unavailable`. Only `Available` and `Reserved` are public.

## Scope
**MVP**
- Public: home, catalog (filters: species, size, age, shelter), animal profile, three request forms, confirmation, "how it works".
- Admin: login, inbox of requests with statuses and internal notes, request detail, animals (list + editor + photos), shelters, team, organization profile.
- Multi-organization isolation proven by tests. Demo seed data.

**Post-MVP (valuable)**: real email sending, public shelter/organization pages, applicant status link, organization self-signup, local favorites.

**Future (do not build)**: veterinary history, vaccines, treatments, appointments, post-adoption follow-up, volunteers, donations, analytics, recommendations, billing, users in several organizations.

## Rules
Anything outside the MVP requires an explicit decision from the owner before being built.
