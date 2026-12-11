# Design System — HUMANE EDITORIAL

**Scope.** This document owns the **reusable foundations**: principles, color tokens, typography, shape/spacing, motion, iconography, component anatomy and accessibility rules. **View composition and behavior** (what each page looks like) lives in [`docs/DESIGN_SPEC.md`](docs/DESIGN_SPEC.md). If the two disagree, fix both in the same commit. Items tagged **Ext** belong to the Extended MVP (registered people, compatibility; `DESIGN_SPEC.md` Part II) and are built in M12 — only their tokens are reserved in M2. This file replaces the earlier version (persimmon primary button, 2–6 px radii, collar tags, mustache dividers, nose-print motif, shared-element transitions) — none of those rules apply any more.

## 1. Principles
- **Editorial in public, instrumental in admin.** One brand family, two densities.
- **Photography is the protagonist.** Clean photos: no overlays, no text on them, no studio cut-outs.
- **One signature shape: the arch**, used selectively (see `DESIGN_SPEC.md` §2.3). Everything else is a rectangle with a small radius.
- **Warm, restrained color.** Three backgrounds per page at most; **one accent per block**.
- **Accessible by construction.** WCAG 2.2 AA; no information by color alone; every token pair below is verified.
- **Avoid:** generic SaaS look, sidebar dashboards with stat cards, uniform white-card grids, large shadows, over-rounded corners, decorative gradients, glassmorphism, blobs, statistics, childish iconography, emojis as icons, marketplace patterns, animations that slow tasks.

## 2. Color

### 2.1 Brand colors
| Token | Hex | Role |
|---|---|---|
| `forest-ink` | `#254C3D` | Primary action fill, admin top bar, dark sections, links, focus ring on light, headings on light |
| `warm-ivory` | `#F4EBDD` | Public page background |
| `soft-paper` | `#FFFCF7` | Surfaces: forms, panels, inputs, cards on Ivory |
| `charcoal-plum` | `#342D35` | Body text, text on Persimmon fills |
| `soft-persimmon` | `#F07855` | **Decorative or fill only** (illustration accents, dots on dark, small graphic details). Never text, never a lone state indicator on light |
| `lime-cream` | `#D9E86C` | Fills for chips/blocks, focus ring and active underline **on Forest**, text only on Forest |

### 2.2 Functional tokens
| Token | Hex | Role |
|---|---|---|
| `persimmon-deep` | `#B5411F` | Secondary CTA fill (white text), accent links, active-nav underline, "new" dot |
| `muted` | `#6A5F69` | Secondary text |
| `control-border` | `#8C8173` | Borders of inputs, selects, textareas, checkbox/radio, selectable rows |
| `border-decorative` | `#D9CCB6` | Hairlines, card and table borders (non-essential) |
| `error` | `#A32A2A` | Errors, destructive actions |
| `admin-canvas` | `#F7F3EC` | Admin page background |
| `row-hover` | `#F1EADD` | Table row hover |
| `neutral-fill` | `#E8E2D8` | Skeletons, neutral badges, placeholders, disabled field fill |
| `note-fill` / `note-border` | `#FFF4CC` / `#D9C27A` | Internal notes only |
| `meter-track` / `meter-fill` **Ext** | alias of `neutral-fill` / `forest-ink` | Compatibility meter and factor bars (no new hex values) |
| `callout-important-border` **Ext** | alias of `persimmon-deep` | "Diferencias importantes" callout; deliberately not the Error red (an important difference is not an error) |

### 2.3 Verified contrast (computed with the WCAG relative-luminance formula)
| Foreground on background | Ratio | Use | Verdict |
|---|---|---|---|
| plum on ivory | 11.30 | body text | AAA |
| plum on paper | 13.05 | body text on surfaces | AAA |
| plum on admin-canvas | 12.07 | admin body text | AAA |
| forest on ivory | 8.15 | links, headings | AAA |
| forest on paper | 9.41 | links on surfaces | AAA |
| forest on admin-canvas | 8.71 | admin links | AAA |
| paper on forest | 9.41 | button label, dark sections | AAA |
| ivory on forest | 8.15 | admin bar text | AAA |
| lime on forest | 7.21 | focus ring/underline on Forest, text on Forest | AAA |
| forest on lime | 7.21 | Lime chip label | AAA |
| persimmon-deep on ivory | 4.75 | accent text/links, indicators | AA |
| persimmon-deep on paper | 5.49 | accent text on surfaces | AA |
| persimmon-deep on admin-canvas | 5.08 | admin accent | AA |
| white on persimmon-deep | 5.61 | secondary button | AA |
| muted on ivory | 5.15 | secondary text | AA |
| muted on paper | 5.94 | secondary text | AA |
| muted on admin-canvas | 5.50 | secondary text | AA |
| control-border on paper | 3.73 | input border | ≥3 |
| control-border on ivory | 3.23 | input border on Ivory | ≥3 |
| control-border on admin-canvas | 3.45 | admin input border | ≥3 |
| control-border on row-hover | 3.19 | checkbox in hovered row | ≥3 |
| error on paper | 7.02 | error text | AAA |
| error on ivory | 6.08 | error text | AAA |
| white on error | 7.19 | danger button | AAA |
| plum on persimmon | 4.78 | text if ever placed on Persimmon | AA |
| forest on neutral-fill (`meter-fill` on `meter-track`) **Ext** | 7.48 | meter and factor bars | AAA |
| plum on neutral-fill | 10.36 | neutral badge text | AAA |
| muted on neutral-fill | 4.72 | muted text on neutral fills | AA |
| persimmon-deep on soft-paper (callout border/icon) **Ext** | 5.49 | important callout | AA |

**Forbidden pairs (fail):** persimmon `#F07855` as text on ivory/paper (2.36); white on `#F07855` (2.79); lime as text on any light surface (≈1.3); `border-decorative` as the only boundary of an interactive control (1.55); plum on forest (1.39); **`control-border` on `neutral-fill` (2.96)** — dashed "unknown" segments must sit on Paper, never on the track. Lime chips on Ivory have 1.13 boundary contrast — acceptable **only because** the chip carries text; never rely on the lime shape alone.

### 2.4 State colors (each = fill + text + icon + label; contrast of text on fill)
**Request status**
| Status | Fill | Text | Icon | Ratio |
|---|---|---|---|---|
| Nueva | `#FBE3DA` | `#8F3217` | filled dot | 6.49 |
| En revisión | `#F5E9B8` | `#5E4600` | eye | 7.33 |
| En evaluación | `#DCE8E0` | `#1D4333` | clipboard/magnifier | 8.76 |
| Aprobada | `#254C3D` | `#FFFCF7` | check | 9.41 |
| Rechazada | `#F0DADA` | `#7A1F1F` | x-circle | 7.71 |
| Cerrada | `#E8E2D8` | `#4A4249` | archive/lock | 7.52 |

**Animal axes (different shapes on purpose)**
- *Registro* (admin only) — **outlined** badge (1.5 px border in the text color, Paper fill): Borrador `#4A4249`, Publicado `#254C3D`, Archivado `#6A5F69`.
- *Disponibilidad* (public + admin) — **filled** badge: Disponible `#D9E86C` / `#254C3D` (7.21); En proceso `#E8E2D8` / `#342D35` (10.36); Adoptado `#254C3D` / `#FFFCF7` (9.41).

**Internal note:** fill `#FFF4CC`, text plum (12.12), border `#D9C27A`, lock icon.

**Compatibility (Ext).** No new colors. The category badge is **outlined, monochrome Forest** (never red/green); level is carried by text + the three-bar glyph (3/2/1 filled) + position on the meter. "Información insuficiente" uses a **dashed** outline. Member-facing request statuses reuse existing tokens: *Recibida* = Nueva, *En revisión* = En revisión, *Resuelta* = Cerrada.

### 2.5 Color distribution rules
Alternate Ivory / Paper / Forest between sections; at most three backgrounds per page; accents (Lime or Persimmon) appear **once per block** and never together as large areas. Admin pages: canvas + Paper surfaces; the only large dark element is the top bar.

## 3. Shape, spacing, depth, grid
| Token | Value |
|---|---|
| Radius | `4` small chips · `6` admin thumbnails · `8` inputs, buttons, photos, cards · `12` dialogs, panels, drawers · `pill` badges only · **arch** (see below) |
| Arch | Rectangle whose top corners form a true semicircle (horizontal radius = ½ width, vertical radius = same absolute length); bottom corners 8 px. Aspect ratios used: 4:5 and 1:1. Implement as one reusable utility/component; never approximate with a plain large radius (it distorts when the box is not square) |
| Border | 1 px; decorative `#D9CCB6`; control `#8C8173`; emphasis (outline buttons, selected) 1.5–2 px |
| Shadow | None on cards, panels, rows, photos. Only popovers, menus, dialogs, drawers: `0 8px 24px rgba(52,45,53,.14)` |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 |
| Section padding | 96 desktop · 64 tablet · 48 mobile |
| Grid | 12 columns; container 1240 (hero 1320; admin tables ≤1360); gutter 24 / 32; margins 20 / 32 / 48 |
| Reading width | 680 px max (~68 ch) |
| Breakpoints | `xs` 375 · `md` 768 · `lg` 1024 · `xl` 1440 (below 375 = base; Tailwind defaults are overridden in M2) |
| Validation widths | 320, 360, 375, 390, 768, 1024, 1280, 1440, 1920 |

## 4. Typography
**Fraunces** (variable; use the optical-size axis and, where the package exposes it, the SOFT axis ≈ 50, no WONK): display headlines, **page H1**, section titles, animal names, large numerals, pull quotes. Weights 500–600. Only at **≥ 24 px**. Never in tables, forms, buttons, badges, navigation links or running text. Fallback: Georgia, serif.
**Manrope** (variable): everything else. Tabular numerals for dates, counts and table figures.
Self-hosted via Fontsource (no third-party font requests); `font-display: swap`; preload only the display file used above the fold. Verify the variable build/axes in M2 and document the exact packages here.

| Role | Public (desktop / mobile) | Admin | Font · weight · line-height · tracking |
|---|---|---|---|
| Display (home hero) | 72–76 / 42–44 | — | Fraunces 500 · 1.02 · −0.02em |
| H1 | 48–56 / 36 | 28–32 | Fraunces 600 · 1.08 |
| H2 | 40 / 30 | 20 (Manrope 700) | Fraunces 600 public · 1.12 |
| H3 / card title | 26 / 22 | 16–17 (Manrope 700) | Fraunces 600 public · 1.2 |
| Lead | 20–22 / 18 | — | Manrope 400 · 1.5 |
| Body | 18 / 17 | 15 | Manrope 400 · 1.65 public, 1.45 admin |
| Table | — | 14 min | Manrope 500 · 1.4 |
| Label / field | 14 | 13–14 | Manrope 600 |
| Eyebrow | 13 | 12–13 | Manrope 700 · UPPERCASE · +0.12em · Forest |
| Input text | 17 / 16 min | 15 / 16 min on touch | Manrope 400 |
| Button | 16 | 15 | Manrope 700 |
| Compatibility numeral **Ext** | 72 / 56 | — | Fraunces 500 solid fill (not the outline style); followed by "de 100" in Manrope 18 Muted and the word "aprox." (13 px) |
| Numerals (editorial) | 72 / 56 | — | Fraunces 500, outline style (1.5 px Forest stroke, no fill) |

Rules: no body text below 14 px (eyebrows may be 13, tab-bar labels 12); sentence case in UI; links are Forest and underlined in running text; avoid all-caps except eyebrows.

## 5. Iconography and imagery tokens
One stroke icon set (Phosphor Regular **or** Lucide — choose once in M2, never mix), stroke 1.75 px, sizes 20/24 px, color inherits text. Icon-only buttons need an accessible name. Process icons (Adopción / Reubicación / Reingreso) must be three visibly distinct glyphs. No emojis as icons. **Reserved glyphs:** `heart` = favorites only; process icons = adoption `house`, relocation `arrows-left-right`, return `arrow-u-down-left` (three visibly distinct); `bell` = notifications; `warning-triangle` = important differences; three-bar `signal` glyph = compatibility level.
Photo aspect ratios: 4:5 (catalog/hero/featured), 3:2 (profile main), 1:1 (thumbnails/avatars), 4:3 (admin cards, gallery thumbs in editor). Overlays and text-on-photo are prohibited; only a **solid** chip or a caption band is allowed. Illustration style and set: `DESIGN_SPEC.md` §4.2.

## 6. Motion
**Exception (Ext):** the compatibility panel reveal may last up to 900 ms in total (meter fill 700 ms, `cubic-bezier(.22,.8,.3,1)`, `transform: scaleX`; numeral/badge fade 200 ms; up to five factor bars with 50 ms stagger), played **once per page view** when ≥40% of the panel is visible; never counts numbers up; reduced-motion renders the final state immediately. Tokens: `--motion-reveal: 700ms`, `--motion-ease-reveal`. This is the only permitted motion longer than 200 ms besides the 400 ms editorial reveal.
Durations 150–200 ms; easing ease-out; animate only `transform` and `opacity`. Allowed: fades, 1.02 photo-hover scale on catalog cards, 8 px staggered reveal on first view of editorial sections (opacity + translateY, max 400 ms total), dialog/sheet enter/exit. **Not allowed:** autoplay carousels, parallax, confetti, looping animation, shared-element transitions, motion that delays a task. `prefers-reduced-motion: reduce` → no transforms or reveals (opacity fades and state changes remain). A motion library is not required (CSS only).

## 7. Components
Priority: **M2** = built in the design-system module; **later** = built with the feature that needs it, following this anatomy; **Ext** = Extended MVP, built in the module shown (M12/M13) after owner approval.

| Component | Variants / states | Anatomy and rules | Priority |
|---|---|---|---|
| **Button** | `primary` (Forest + Paper), `secondary` (Persimmon Deep + white), `outline` (1.5 px Forest), `text` (underline on hover), `danger` (Error + white); sizes `lg` 48 (public/touch), `md` 40 (admin pointer); states default/hover/focus/active/disabled/loading | Radius 8; Manrope 700; loading keeps width and shows an inline spinner + label; min target 44 px on touch; on-Forest backgrounds use Lime for the focus ring; Lime button (Forest text) allowed only on Forest sections | M2 |
| **IconButton** | same variants, 44×44 | Needs `aria-label`; tooltips never required (visible label elsewhere or accessible name) | M2 |
| **Input** | default, focus, error, disabled | 52 px (public) / 44 px (admin), radius 8, Paper fill, 1 px `control-border`; focus = 2 px Forest border + 3 px halo; error = 2 px Error border + icon + message; disabled = `neutral-fill` + Muted text | M2 |
| **Select** | default, focus, error, disabled | Same box as Input; native `<select>` styled, custom chevron; multi-choice filters use Popover + checkboxes | M2 |
| **Textarea** | default, focus, error | min 140 px; resize vertical; counter only with a limit | M2 |
| **Checkbox / Radio** | default, checked, focus, disabled, error | 24 px box, `control-border`, checked = Forest fill + Paper check; whole label clickable (≥44 px row) | M2 |
| **SelectableRow** | default, selected, focus | Full-width 48 px row with radio inside, 1 px control border; selected = 2 px Forest border + Ivory fill; used for yes/no and short choices | M2 |
| **FormField** | label, help, error, optional | Label above; help and error linked via `aria-describedby`; error announced via `aria-live`; "(opcional)" suffix instead of asterisks | M2 |
| **Badge** | `status`, `category`, `neutral` | Height 24, pill, 13/600, text always present (+icon for status) | M2 |
| **StatusBadge** | six request statuses | Tokens in §2.4; icon + text + color | M2 |
| **AvailabilityBadge / RegistryBadge** | filled vs outlined | Tokens in §2.4; never shown together as the same shape | M2 |
| **Chip (filter)** | default, removable, focus | 32 px visual / 44 px hit area on touch; `×` has accessible name "Quitar filtro {x}" | later (M6) |
| **AnimalCard** | `catalog`, `featured`, `compact` | *Catalog:* unboxed, photo 4:5 radius 8, solid availability chip on photo, name Fraunces 24, data line 15, secondary line Muted 14, arrow, whole card is one link. *Featured:* larger photo, name Fraunces 32, used staggered on home (centre card +48 px). *Compact:* admin/related, photo 4:3, Manrope 17 name, two badges (outlined registro + filled disponibilidad in admin) | M2 |
| **OrganizationCard** | `public`, `compact` | *Public:* photo/logo in **arch**, name, zone, 2-line description, link. *Compact:* logo (arch 48 px), name, zone in one line | M2 |
| **Breadcrumb** | public, admin | 14 px, `/` separator, last item not a link (`aria-current="page"`); mobile shows "← {previous}" only | M2 |
| **EmptyState** | catalog, requests, animals, shelters, team, error | Illustration ≤160 px (arch-framed), title Fraunces 24, one sentence, one action | M2 |
| **Dialog** | confirm, sensitive/destructive | Width 480, radius 12, focus trap, Esc closes, restores focus, destructive never default; becomes a bottom sheet on mobile | M2 |
| **Drawer / BottomSheet** | right drawer 480 (desktop), full-height sheet (mobile) | Same focus rules as Dialog; used for shelter edit, filters, status change on mobile | later |
| **Popover / Menu** | filter popover, row menu | Opens on click/Enter; Esc and outside click close; arrow keys in menus; returns focus | later |
| **Pagination** | public numbered, admin numbered | `nav` with label; prev/next + numbers with ellipsis; 44 px buttons; current `aria-current="page"` | M2 |
| **Tabs** | primary (inbox), secondary | 3 px Forest underline on active (Lime in the admin top bar); arrow-key navigation; count pill | M2 |
| **Stepper** | desktop horizontal, mobile text+bar | `aria-current="step"`; mobile "Paso n de N · Nombre" + 4 px progress bar | later (M6) |
| **FileUploader** | empty, dragging, uploading, success, error | Main-photo zone 4:5, gallery grid 4:3, per-file progress/error/retry, reorder via drag **and** buttons, `Principal` label, helper text for formats and limits; select-by-button always present | later (M7) |
| **Gallery / Lightbox / Carousel** | desktop gallery, mobile manual carousel | Counter, visible prev/next (44 px), thumbnails with `+N`, Esc/←/→ in lightbox, focus trap, no autoplay | later (M6) |
| **Table / CardList** | desktop table, mobile card list | Sticky header, rows 56–60 px, hover `row-hover`, `<caption>`, `aria-sort`; mobile rows become ≈112 px cards with divider and no shadow | M2 |
| **Callout** | trust panel, internal note | *Trust:* Paper + 4 px Lime left border. *Internal note:* §2.4 note colors + lock + "Solo visible para el equipo" | later |
| **Timeline** | request history | Vertical line, dot, event, actor, `<time datetime>` | later (M7) |
| **DefinitionList** | request answers | Label Muted 13 left / answer right; long answers full width | later (M7) |
| **Avatar** | initials | 32/40 px circle, Ivory-dark fill, plum initials; org logos use the arch instead | M2 |
| **Toast** | success, info | ≥6 s, dismissible, doesn't cover action bars; not for errors that need action | M2 |
| **Skeleton** | card, row, text | `neutral-fill`, no shimmer under reduced motion; same geometry as the loaded content | M2 |
| **NavigationShell** | public header/footer, admin top bar + mobile tab bar | Exactly as `DESIGN_SPEC.md` §3.3–3.5 | M2 |
| **PasswordField** | default, error, revealed | Input + `Mostrar`/`Ocultar` text button (`aria-pressed`); rules shown **before** typing; used by admin sign-in and person account views | later (M7) |
| **Switch** **Ext** | on, off, focus, disabled | 44 px row, `role="switch"`, visible label + help, on = Forest track with Paper thumb, text "Activado/Desactivado" is not required but state must not rely on color alone (thumb position + `aria-checked`) | Ext (M13) |
| **Disclosure / Accordion** **Ext** | collapsed, expanded | Button header (`aria-expanded`), 44 px, chevron; used in footer (mobile), questionnaire "¿Por qué lo preguntamos?", breakdown rows | Ext (M12) |
| **FavoriteButton** **Ext** | off, on, focus, loading | 44×44 `IconButton` with `heart` (outline → filled Forest), `aria-pressed`, name "Guardar a {X} en favoritos"/"Quitar…"; on photos it sits on a **solid Paper circle**, as a sibling of the card link; polite live announcement | Ext (M12) |
| **CompatibilityBadge** **Ext** | alta, media, baja, insuficiente; sizes 28 (panel) / 24 (cards) | Outlined 1.5 px Forest, Paper fill, three-bar glyph (3/2/1 filled) + text "Compatibilidad alta/media/baja"; insufficient = dashed outline + "Información insuficiente"; never red/green | Ext (M12) |
| **CompatibilityMeter** **Ext** | scored, capped, reduced-motion | 12 px bar, radius 4, track `meter-track`, fill `meter-fill`, three zones separated by 2 px Paper gaps at 50/75, captions Baja/Media/Alta (13 px Muted), 20 px end tick; capped = extra dashed tick + caption; `role="meter"` with `aria-valuenow`/`aria-valuetext` | Ext (M12) |
| **FactorLevelBar** **Ext** | levels 1–5, unknown | Five 20×8 px segments, 4 px gap, radius 2; filled = Forest, empty = `meter-track`; unknown = five dashed outline segments on Paper; always paired with its text label ("Encaja bien"); `role="img"` label "Encaja bien, 4 de 5" | Ext (M12) |
| **CompatibilityPanel** **Ext** | full (profile), states: scored, partial, insufficient (person / animal side), visitor invitation, no answers | Paper, 1 px border, radius 12, padding 32/24; summary (numeral, badge, meter, caveat) + grouped breakdown (important callout, favorable, to-weigh, unknown, not-applicable line); anatomy in `DESIGN_SPEC.md` §20 | Ext (M12) |
| **MemberTabs** **Ext** | desktop underline tabs, mobile scroll strip | Real links with `aria-current="page"`, Forest 3 px underline, count pill on Notificaciones, active tab scrolled into view, edge fade; no bottom bar | Ext (M12) |
| **NotificationItem / NotificationBell** **Ext** | read, unread, digest; bell with count | Item: type icon + sentence + relative time + 8 px Persimmon Deep dot and bold when unread; whole item is a link. Bell: 44×44, badge "9+" cap, name "Notificaciones, n sin leer" | Ext (M13) |

## 8. Responsive rules (system level)
Single column on mobile; two columns when viable from 768; full layout from 1024; wide screens keep the container cap. Navigation, filters, tables and forms are **re-composed** per breakpoint (bottom sheets, card lists, bottom tab bar, collapsible summaries) — they never merely scale. No horizontal page scroll at 200%/400% zoom.

## 9. Accessibility rules (system level)
WCAG 2.2 AA. Focus ring 3 px, 2 px offset, Forest on light / Lime on Forest, never removed. `scroll-padding-top` = sticky bar height + 16. Targets ≥44×44 on touch layouts; desktop admin controls may be 40 px (never under 24×24). Labels visible; errors linked and announced. No information by color alone. Hover is never required. Reduced motion honored. Semantic landmarks and one `h1` per page. Every token pair in §2.3 is re-verified in `/styleguide` (M2 closing criterion).

## 10. Implementation notes for M2 (not implemented yet)
Tokens go in `web/src/design/tokens` as CSS variables registered through Tailwind v4 `@theme` (names as in §2: `--color-forest-ink`, `--color-persimmon-deep`, …); components in `web/src/design/`; the `/styleguide` route documents every token, type role, component state and **the contrast table above** at the nine validation widths. Do not add component-library dependencies; build the components above directly. Reserve the `meter-*`, `callout-important-border` and `--motion-reveal` tokens in M2 so the Extended components need no token changes later.

## 11. Governance
Changes to tokens, the arch rules or forbidden pairs require updating this file and `DESIGN_SPEC.md` together and re-running the contrast check. New components must define variants, states, accessibility behavior and responsive behavior here before use.
