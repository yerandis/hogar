# Design System — HUMANE EDITORIAL

## Principles
Contemporary editorial layout · photography is the protagonist · organic, asymmetric composition · digital minimalism with personality · warm and human.
Avoid: generic SaaS look, uniform card grids, excessive rounding, decorative gradients, glassmorphism, heavy shadows, sidebar-dashboard-with-stat-cards.

## Color tokens
| Token | Hex | Use |
|---|---|---|
| `forest-ink` | `#254C3D` | Dark sections, link text, headings on light |
| `warm-ivory` | `#F4EBDD` | Page background |
| `soft-persimmon` | `#F07855` | Primary action **background only** |
| `lime-cream` | `#D9E86C` | Small accents, highlights |
| `charcoal-plum` | `#342D35` | Body text; text on persimmon |
| `soft-paper` | `#FFFCF7` | Surfaces, inputs |

**Accessibility:** persimmon fails AA as text on light backgrounds. Use it only as a button fill with `charcoal-plum` text. Links use `forest-ink`. Every pairing is verified in `/styleguide` (M2).

## Typography
- **Fraunces** (high-contrast optical axis): headlines, editorial numerals, pull quotes.
- **Manrope**: navigation, forms, UI.
- Self-hosted via Fontsource. Strong hierarchy, generous leading in reading columns, max reading width ~65ch.

## Shape and depth
Radius 2–6 px. Organic feel comes from photo crops with **one strongly rounded corner** and varied aspect ratios. Almost no shadows: separate with color and whitespace.

## Signature details
Magazine numbering on photos ("N.º 014") · status labels shaped like collar tags · mustache-shaped dividers · nose-print motif.

## Layout and responsive
Targets: 320, 375, 390, 768, 1024, 1280, 1440, 1920+.
- 320–390: single column, full-bleed photos, bottom sheet for filters.
- ≥768: editorial grid with varied card sizes.
- ≥1280: reading columns capped in width.
Navigation and composition adapt per breakpoint; they do not merely scale.

## Motion
Discreet: fades, staggered reveals, photo hover, shared-element transition between animals (Motion `layoutId`). Everything else CSS.
`prefers-reduced-motion`: disable spatial transitions, keep opacity fades. Animate only `transform`/`opacity`.

## Public vs admin
Same palette and type. Public: photo-led, asymmetric. Admin: top bar with work queue (no sidebar), dense rows with large photo thumbnails (no white cards), the Inbox shows actionable requests, not metrics.

## Copy
All UI text is Spanish and lives in `web/src/i18n`.
