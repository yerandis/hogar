# PRODUCT_BRIEF — update for the Extended MVP (merge-ready sections)

> **How to use:** `PRODUCT_BRIEF.md` was not part of the ZIP received during the design phase, so it was not edited blindly. These sections are written to be merged into it (replace *Actors*, *Scope* and *Out of scope*; add *Registered people*, *Compatibility* and *Non-goals*). When the complete repository is available, this file is merged and then deleted. Related documents: `docs/COMPATIBILITY_MODEL.md`, `docs/ARCHITECTURE_EXTENSION.md`, `docs/DESIGN_SPEC.md` Part II.

## Product statement (amended)
Hogar connects people interested in animals with organizations and shelters, and gives each side a tailored experience: **organizations** get a workspace to manage animals, shelters, team and requests; **people** can explore the catalog and submit requests **without an account**, and can optionally create an account to get an **orientative compatibility estimate**, favorites, recommendations, in-app notifications and request tracking. Hogar never automates adoption decisions and is not a marketplace or a social network.

## Actors
| Actor | Account | What they can do |
|---|---|---|
| **Visitor** | none | Browse the catalog, view animals and organizations, submit adoption, relocation and return requests, read information pages. **Never blocked by registration** |
| **Registered person (adopter)** `[Extended MVP]` | self-registered, e-mail verified | Everything a visitor can, plus: questionnaire and compatibility estimate, favorites, recommendations, in-app notifications, request tracking, prefilled forms, data export/deletion |
| **Organization member** | created by invitation only (no public org sign-up) | Manage their organization's animals, shelters, team, profile and requests |

## Scope tiers
| Tier | Contents | Modules |
|---|---|---|
| **Initial MVP** (unchanged) | Public portal (home, catalog, animal profile, three request forms, confirmation, how it works, for organizations, public organization profile, other-requests entry, legal and system pages) and organization workspace (sign-in, inbox, request detail with internal notes and status, animals with photos, shelters, team, organization profile). Animals carry **structured compatibility attributes** (data collection starts early) | M0–M9 |
| **Extended MVP** (new; needs owner approval, D-13) | Person accounts (register, verify e-mail, sign in, reset password); questionnaire and profile; compatibility model v1 and its visualization; favorites; "Para ti" recommendations; in-app notification center and preferences; request tracking and form prefill; privacy tools (export, delete) | M10–M15 |
| **Later** | Saved searches; compare 2–3 animals; withdraw a request; e-mail or push notifications; visitor "quick check" without an account; local favorites for visitors merged on sign-up; link past requests to a new account; organization-side aggregate insights; additional languages | — |

## Registered people — functional description
1. **Account:** register with name, e-mail, password; confirm adulthood and accept terms/privacy; verify e-mail (needs real e-mail delivery, D-10); sign in/out; reset password. Separate from organization accounts.
2. **Questionnaire (optional):** about home, time, lifestyle, experience, who lives with them, and preferences. Every question can be skipped ("prefiero no decirlo"); can be saved and resumed; editable and deletable at any time. Sensitive and protected attributes are never asked.
3. **Compatibility estimate:** for each animal, a 0–100 *approximate* score with category (alta / media / baja), reasons that help, points to consider, important differences, or "información insuficiente" when data is lacking. It is guidance, never a guarantee or a decision; organizations never see it (default, D-8).
4. **Favorites:** save animals; see availability changes.
5. **Recommendations:** a "Para ti" list of animals with high or medium estimated affinity, respecting the person's species preference.
6. **Notifications (in-app):** new compatible animals, changes to favorites, request updates, light reminders; configurable, de-duplicated, never urgent or pressuring.
7. **Request tracking:** requests sent while signed in appear in the person's space with a simplified, neutral status; internal organization notes and statuses are never shown.
8. **Prefill:** name and e-mail (and, on request, equivalent questionnaire answers) prefill request forms; the organization receives only what the person submits.
9. **Data control:** download my data; delete my compatibility answers; delete my account (requests already received by organizations stay with them, unlinked — retention rule D-11).

## Evaluated additional functionality
Adopted into the Extended MVP: form prefill, request tracking, data export/deletion (privacy-driven). Deferred: saved searches, comparison, withdrawing a request. Rejected: social profiles, public wish lists, reviews or ratings of organizations or people, chat, organization-visible scores, gamification (points, streaks, badges for profile completion).

## Non-goals (additions)
No adoption decision or applicant ranking by software; no sharing of questionnaire answers or scores with organizations by default; no use of breed, size or age alone as a verdict; no sensitive or protected data in compatibility; no payments, no e-mail or push marketing, no urgency or scarcity messaging, no social features, no public registration of organizations.

## Success criteria (qualitative, no invented metrics)
A visitor can still adopt without registering; a registered person can understand *why* an animal is or is not a good fit; organizations keep full responsibility and see no additional burden; no data from one account type is reachable by the other; the visual identity (Humane Editorial) is preserved.

## Open product decisions
D-8 data sharing with organizations · D-9 what a person sees of their request status · D-10 real e-mail delivery · D-11 retention/deletion policy · D-12 approval and validation of model v1 · D-13 scope tiers and release order · D-14 visitors do not see affinity. Defaults are in `docs/DESIGN_SPEC.md` §13.
