# Hogar — Design Specification (DESIGN_SPEC.md)

**Status:** Definitive for the initial MVP. **Part II (§16–§24) extends it for registered people and the compatibility feature** (Extended MVP, pending owner approval D-13). Closes the design phase. Supersedes the initial proposal v1.0, the earlier `DESIGN_SYSTEM.md` ("collar tags", "mustache dividers", "nose-print motif", persimmon primary button, 2–6 px radii) and the 28 reference screenshots wherever they disagree with this document.
**Language:** this document is in English; all quoted UI copy is Spanish (the UI language). Code, identifiers and docs stay in English; UI strings live in `web/src/i18n/`.
**Companion:** `DESIGN_SYSTEM.md` owns tokens, typography, component anatomy and reusable rules. This document owns **what each view looks like and how it behaves**. If the two disagree, fix both in the same commit; do not pick one silently.
**Related:** `docs/COMPATIBILITY_MODEL.md` (scoring rules and data), `docs/ARCHITECTURE_EXTENSION.md` (technical impact of Part II).

## 0. How to use this document

- **Tags.** `[MVP]` = required for the initial MVP. `[Ext]` = Extended MVP (Part II; build only after approval and after the M1 verification gate). `[Later]`/`[Post-MVP]` = deliberately excluded, do not build. `[Pending]` = depends on a product/architecture decision listed in §13; build the stated default, isolated so it is cheap to change.
- **No invention rule.** If a view needs an element not described here, stop and check §13 before improvising. Do not add business features (payments, chat, auto-approval, public org registration, marketplace patterns).
- **No fabricated content.** No invented statistics, partner logos, testimonials, animals or legal text. Empty data produces an empty state or an omitted section, never placeholders (§12).
- **Authority order:** `PRODUCT_BRIEF.md` (scope) → `ARCHITECTURE.md` (technical) → this spec (views) → `DESIGN_SYSTEM.md` (tokens/components).

## 1. Reference screenshots: analysis and verdict

The 28 captures in `hogar.zip` are third-party sites and admin tools (animal rescues, template landing pages, SaaS dashboards). They are **inspiration only**. Verdict per group:

| # | Reference | Adopted | Rejected (and why) |
|---|---|---|---|
| 1, 2, 11 | Happy Tails (dark green + lime, photo mosaic, hand-drawn doodles) | Dark-forest/lime contrast pairing (already ours); varied photo crops for editorial zones; lime used as block fill | Stat counters ("68 animals rescued") — fabricated figures are banned; doodles/bone/ball icons — childish; dense dark catalog panel — the catalog stays on Ivory for comparison |
| 3, 4 | NBS Animal Rescue (serif + warm cream + rounded photo) | Serif headline + warm neutral rhythm; photo beside headline | Floating "1,200+ dogs placed" chip with shadow (fake stats, shadow); three identical icon cards |
| 5, 13b | La Vega, Project Pure Heart (full-bleed photo with overlaid headline and glass buttons) | Photographic strength; close-up crops | **Text over photos and tinted overlays** — fails contrast control and our "no overlays" rule. Photos stay clean |
| 6 | Haven Society (bento tiles, pill highlights, starburst) | — | Bento grid, heavy radii, decorative starburst, black CTA |
| 7 | Rescuify | Two-column hero with one photo | Stats band, identical white stat cards |
| 8 | Wilbur & Whiskers (white-background cut-outs, blob) | — | Studio cut-outs on white (explicitly banned), blob shapes, "Adopt, Don't Shop" slogan tone |
| 9 | Lovva (template: rating stars, donation cards) | — | Template look, testimonials with stars, marketplace patterns |
| 10 | Happy Paws (sage field, soft shapes, rounded photo) | Calm tonal background; one generous photo | Flower blob and cloud shapes (random organic shapes — we have exactly one shape language: the arch) |
| 12 | Street-dog hero (single enormous face) | The principle: one powerful, close, honest photo | Text on photo |
| 13a | Blue template site | — | Generic template |
| 14 | PAWS (cut-out pets on a circle) | — | Cut-outs, circle motif, stats |
| 15 | Strays (row of photos in varied pill/arch shapes with name tags) | The arch-like crop idea; name labels tied to photos | Mixing 4–5 different shapes in one row; tilted rows. We use a single arch, only in approved places (§2.3) |
| 16 | Sydney & Home (regular photo grid, bold type) | **Regular, evenly sized photo grid for the catalog** | Black chrome, tiny type, hover-only info |
| 17 | RedRover (person holding a cat, full-bleed) | Human + animal intimacy for the emotional block | Burgundy palette, overlay-style banners, donate emphasis |
| 18 | Paper.se "Manage Team" | Team table anatomy: avatar + name/email, date added, status, role, row "Manage" | Left settings sidebar, checkboxes, sort-and-filter clutter |
| 19 | Accountable "Locations" | Tabs with counts (Active/Archived), row overflow menu (View/Archive/Delete), compact table | Dark persistent sidebar, billing-style columns, blue primary |
| 20 | PawPlace "Add A Pet" | Section index for a long form + large photo drop zone | Icon-rail sidebar, pink primary, cat/dog toggle chips as the species control |
| 21 | Pawsy "Add new pet" | — (cautionary) | Multi-column dense form with vet/microchip/owner fields: exactly the "endless ungrouped form" we ban |
| 22 | PetCare "Gestão de Animais" | Grid/list (mosaic/table) toggle; photo cards with status label | Five stat cards, sidebar, per-card destructive icon |
| 23 | AnimalsFirst | Compact table with round thumbnail, name, status chip | 20+ columns, rainbow chip palette, mass-edit toolbar, sidebar |
| 24 | Rescue Workflow (dark) | **Active-filter chips ("Status: Active ×") + result count** | Dark theme, info banner, sidebar |
| 25 | Workflex "My Inquiries" | Tabs with counts above a table; status pill with dot | Sidebar, checkboxes, ID-first rows |
| 26 | Dominique Sire login | Split login: strong brand side + paper form card | All-caps display type, dark olive field |
| 27 | "What We Do" (circular photos with serif titles) | Photo-then-serif-title pattern for three-part editorial blocks | Circle crops (we use the arch or rectangles) |

**Patterns the references got wrong that we avoid everywhere:** statistics bands, floating shadowed chips, text on photos, white-card grids, persistent dark sidebars, multi-hue status rainbows, blob decorations, tilted/rotated image rows.

## 2. Brand and art direction

### 2.1 Concept
**Humane Editorial: editorial in public, instrumental in admin.** One brand family at two densities. Concept line: *an editorial about animals' stories, not a pet catalogue.* Three feelings: **humanity** (people behind animals and shelters), **trust** (adoption is serious; show process and responsibility), **hope** (opportunities, never pity).

### 2.2 Visual personality
Warm (Ivory/Paper fields, natural photos) · Editorial (large Fraunces headlines, strong hierarchy, asymmetry in editorial zones only) · Contemporary (clean UI, generous space) · Close (plain, direct Spanish) · Reliable (visible states, grouped forms) · Optimistic (Lime and Persimmon used sparingly, one accent per block).

### 2.3 The arch: the single signature shape `[MVP]`
The arch is a doorway/window silhouette: a rectangle whose **top corners form a true semicircle** (horizontal radius = 50% of the width, vertical radius = the same absolute length) and whose **bottom corners are 8 px**. Allowed **only** in:

1. The home hero photo (4:5 desktop, 1:1 mobile).
2. Organization imagery: `OrganizationCard` photo/logo and the organization avatar/logo in profile views (public org profile, admin org-profile preview).
3. Illustrations for empty states, errors, 404 and confirmation (as the framing form).
4. The small animal photo on the confirmation page (96 px).
5. The photo in the "emotional block" on the home page (optional, otherwise rectangle).

Everything else is a rectangle with radius 8 px (photos, cards, inputs, buttons), 12 px (dialogs/panels) or 4 px (small chips). **Never** use the arch on: catalog cards, profile gallery, admin thumbnails, buttons, badges, inputs. Never rotate, mirror or stretch it; never pair it with blob shapes. The Lime decorative form in the hero is a **flat circle** (≈ 40% of the photo width) offset behind the photo (lower-left); no gradients.

### 2.4 Logo `[MVP]`
Typographic wordmark "Hogar" in Fraunces 600, 28 px (desktop header), 24 px (mobile and admin bar). No symbol in the MVP (a house/paw glyph may be explored post-MVP; a generic pet icon is never acceptable). Never alter proportions, add effects, outline or recolor outside: Forest on light, Ivory on Forest. Minimum clear space = the x-height of the "H" on all sides.

### 2.5 Voice and copy rules `[MVP]`
Warm but direct. No exclamation marks, no appeals to destiny, no pity. A button label names the action; sentimental phrasing belongs to headlines only.

| Avoid | Use |
|---|---|
| "Encuentra a quien podría cambiar tu vida" | "Conoce a los animales que buscan hogar" |
| "Adoptar no es encontrar una mascota. Es comenzar una historia juntos." | "Adoptar es un compromiso a largo plazo, y puede ser el mejor de tu vida." |
| "Quiero conocer a Bruno" | "Solicitar adopción de Bruno" |
| "¡Hemos recibido tu solicitud!" | "Hemos recibido tu solicitud para adoptar a Bruno." |

Kept as-is (they work): hero headline "Hay historias que solo necesitan una oportunidad." and "Encontrar un hogar es el comienzo. Cuidarlo es lo que importa." Never promise response times the organization has not defined. Never write adjectives about an animal ("cariñoso") that the organization did not write.

## 3. Global layout, navigation and responsive rules

### 3.1 Grid and spacing
12 columns. Container **1240 px** (hero **1320 px**). Gutter 24 px (mobile) / 32 px (≥768). Page margins 20 px (<768), 32 px (768–1023), 48 px (≥1024). Spacing scale base 4: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section vertical padding: 96 desktop, 64 tablet, 48 mobile. Reading column max **680 px** (≈68 characters). Wide screens (≥1440): container stays 1240/1320; extra space is background, never stretched content.

### 3.2 Breakpoints and validation widths
Breakpoints: 320–374, 375–767, 768–1023, 1024–1439, 1440+. **Validation widths (M2 closing criteria): 320, 360, 375, 390, 768, 1024, 1280, 1440, 1920.** (Nine widths; the old document listed eight.) Rule: **never design at 1440 and shrink**. Each view has an authored composition per breakpoint (below). No horizontal page scroll at any width, at 200% and 400% zoom.

### 3.3 Public header `[MVP]`
- **Desktop (≥1024):** 80 px high, Ivory, no border, no shadow. Left: wordmark. Right, in order: text links `Encontrar un hogar`, `Cómo funciona`, `Para organizaciones`, then a small **outline** button `Acceso organizaciones`. There is no "Inicio" link (the wordmark is home). **`[Ext]` states:** once person accounts exist, the right edge becomes `Iniciar sesión` (text link) + `Crear cuenta` (small outline button), or the bell and account button when signed in; `Acceso organizaciones` moves to the footer, the "Para organizaciones" page and a cross-link under both sign-in forms (§17.1).
- **Active link:** font-weight 700 + **2 px underline in Persimmon Deep (#B5411F)**, 6 px below the text, plus `aria-current="page"`. (Plain Persimmon fails 3:1; see DESIGN_SYSTEM.)
- **Tablet (768–1023):** same as desktop but link gaps 20 px; the right-hand action(s) stay visible.
- **Mobile (<768):** 64 px, sticky. Wordmark left; right: a text button `Animales` (links to the catalog) and a menu button (44×44). The menu opens a **full-screen panel**: links in Fraunces 28 px, 56 px per row, `Acceso organizaciones` at the bottom (`[Ext]` above it: `Iniciar sesión` and `Crear cuenta`, or the account block when signed in; the bell sits next to the menu button). Esc closes; focus moves into the panel on open and returns to the button on close; body scroll locked while open.
- Skip link `Saltar al contenido` is the first focusable element on every page.

### 3.4 Public footer `[MVP]`
Forest background, Ivory text. Desktop: 4 columns — (1) wordmark + one-sentence description; (2) Navegación (Encontrar un hogar, Cómo funciona, Otras solicitudes; `[Ext]` Cómo calculamos la afinidad, Mi cuenta); (3) Organizaciones (Para organizaciones, Acceso organizaciones); (4) Legal y contacto (Política de privacidad, Términos de uso, contact address from configuration). Bottom line: © year + Hogar. Mobile: columns stack as accordions (button headers, `aria-expanded`). Links are underlined on hover and focus; focus ring is Lime.

### 3.5 Admin shell `[MVP]`
No sidebar, ever. Structure: **top bar** (Forest, 60 px, Ivory text) → page container on canvas `#F7F3EC`.
- **Desktop/tablet top bar:** wordmark (24 px) · thin vertical rule · organization name (Manrope 600, 15 px, truncated at 24 characters with full name in an accessible label) · tabs `Solicitudes`, `Animales`, `Refugios`, `Equipo` (Manrope 600, 15 px; active = **3 px Lime underline** + weight 700) · right: user menu button (initials avatar + first name) → menu with the user's name/email (read-only) and `Cerrar sesión`.
- **Mobile (<768):** top bar 56 px with wordmark and the user menu only; navigation moves to a **fixed bottom tab bar** (64 px + safe-area): four items, icon 24 px + label 12 px, active item has a 3 px Lime top indicator and bold label. Reachable with the thumb; no hamburger.
- Page container: max 1240 px (admin tables may use up to 1360 px), padding per §3.1. Each page: H1 (Fraunces 600, 28–32 px) + one-line subtitle (Manrope 15, Muted) + primary action aligned right (stacks below on mobile).
- Density: rows 56–60 px, buttons 40 px (desktop) / 44 px (touch layouts), body 15 px.
- Surfaces: Paper with 1 px border `#D9CCB6`, radius 8 px, **no shadows**. Popovers/dialogs only: `0 8px 24px rgba(52,45,53,.14)`.

### 3.6 Page templates
- **Public editorial page:** header → sections alternating Ivory / Paper / Forest (max three backgrounds per page, one accent per block) → footer.
- **Public task page (forms, confirmation):** header → centered column → footer (no marketing sections).
- **Admin list page:** H1 block → tabs (if any) → toolbar → list/table → pagination.
- **Admin detail/form page:** breadcrumb → H1 block → content (+ sticky action surfaces).

### 3.7 Proposed route map (non-binding; final in M6/M7)
Public: `/` · `/animales` · `/animales/:id-slug` · `/solicitar/adopcion/:animalId` · `/solicitar/reubicacion` · `/solicitar/reingreso` · `/otras-solicitudes` · `/solicitud-enviada` · `/como-funciona` · `/para-organizaciones` · `/organizaciones/:id-slug` · `/privacidad` · `/terminos`. Admin (under `/admin`): `/admin/acceso` · `/admin/solicitudes` · `/admin/solicitudes/:id` · `/admin/animales` · `/admin/animales/nuevo` · `/admin/animales/:id` · `/admin/refugios` · `/admin/equipo` · `/admin/organizacion`. Filters live in the query string; wizard steps do not create history entries other than via browser back-to-previous-step handling.
`[Ext]` Person account: `/cuenta/registro` · `/cuenta/acceso` · `/cuenta/recuperar` · `/cuenta/restablecer` · `/cuenta/verificar` · `/cuenta/bienvenida` · `/cuenta/cuestionario` · `/cuenta` (Para ti) · `/cuenta/favoritos` · `/cuenta/solicitudes` · `/cuenta/solicitudes/:id` · `/cuenta/notificaciones` · `/cuenta/perfil` · public `/como-calculamos-la-afinidad`. All `/cuenta/*` member routes require a person session; organization members are redirected to `/admin`.

## 4. Photography and illustration

### 4.1 Photography `[MVP]`
Keep from the original brief: natural light; animals in real settings (parks, homes, shelter spaces); close framings that show personality; warm and neutral colors; varied framings. **Avoid:** artificial/stock look, white studio backgrounds, cut-outs, heavy saturation, childish aesthetic, sadness used to persuade.

Operational rules:
- **Crops per context:** hero 4:5 in arch (desktop) / 1:1 in arch (mobile) · catalog and featured card 4:5 · profile main photo 3:2 · profile thumbnails 1:1 · admin cards 4:3 · confirmation 96 px arch · organization avatar 1:1 source shown in arch.
- **Focal point:** crop around the animal's eyes. Default `object-position: 50% 35%`. A stored focal point per photo is `[Post-MVP]`.
- **No overlays, ever:** no tints, no gradients over photos. **Text never sits on a photo.** Only permitted overlays: a **solid** availability chip (top-left of a catalog photo) and a **caption on a solid band** below the photo.
- **Alt text:** describes animal and scene ("Bruno, un perro marrón, tumbado en la hierba mirando a cámara"), never "foto de perro". Decorative images use `alt=""`. Source of alt text: organization-provided description if the backend supports it `[Pending]`, otherwise a generated neutral description from structured data (e.g. "Foto de Bruno, perro") — never invented adjectives.
- **Performance:** AVIF/WebP with `srcset`/`sizes`; reserve space with `aspect-ratio` (zero layout shift); `fetchpriority="high"` only on the hero image; everything else `loading="lazy"`.
- **Guidance to organizations (shown in the uploader):** natural light, at the animal's eye level, at least one face and one full-body photo, no filters, no studio backgrounds.
- **Missing photo:** neutral placeholder tile (Ivory-dark, simple outline illustration, text "Sin foto") — only possible in admin; published animals always have a main photo.

### 4.2 Illustration `[MVP: empty/error/confirmation states; Post-MVP: everything else]`
Editorial line illustration: constant 2 px stroke in Forest, flat fills in Ivory-dark, Lime and Persimmon (**max two accents per illustration**), organic simple forms inscribed in the arch: window, door, bowl, leash. No caricatured animal faces, no emoji. **Minimum set:** empty catalog, no results, connection error, 404, request confirmation, empty requests list, empty animals list. Max display size 160 px in empty states, 240 px on confirmation/404/How-it-works hero. Illustrations are decorative (`alt=""`, `aria-hidden`); the message is always in text.
Icons: **one** stroke icon set (Phosphor Regular or Lucide; pick one in M2 and never mix), stroke 1.75 px, 20/24 px. Emojis are never used as iconography.

## 5. Public views

Conventions: "H1" etc. refer to the scale in `DESIGN_SYSTEM.md` §4. Desktop = ≥1024, tablet = 768–1023, mobile = <768. Every list has loading (skeleton), empty, error states (see §11).

### 5.1 View P1 — Home `[MVP]`
**Goal:** the visitor understands what Hogar is within one screen and is moved to the catalog.

**Section A — Hero (Ivory; container 1320).**
- *Desktop:* 12-col grid; text in cols 1–6, photo in cols 7–12; vertical alignment: text block centered against the photo. Photo: **arch, 4:5, ~620 px tall**, with the Lime flat circle behind it, offset lower-left. Photo = 50–55% of the hero surface.
- *Text stack (top → bottom):* eyebrow `ADOPCIÓN RESPONSABLE` · display headline "Hay historias que solo necesitan una oportunidad." (Fraunces 72–76, 1.02 leading, −0.02em; max 3 lines) · lead (≤2 lines, Manrope 20–22) · CTAs: primary `Encontrar un hogar` (Forest button, 48 px) + text link with arrow `Conoce cómo funciona` · trust line in Muted 14 px: "Conectamos personas y organizaciones dedicadas al bienestar animal".
- *Caption:* under the photo, a **solid caption** line (no floating label): "{Nombre} · {Especie} · Busca familia →", linking to that animal's profile. The photo is a **real, published, available** animal chosen by a rule (most recently featured by an organization; exact rule `[Pending]` M5). **Fallback** when no animal is available: an editorial photo without caption. No carousel, no autoplay, no counters.
- *Tablet:* same two columns at 5/7 split, display 56 px. *Mobile:* text first, photo below (1:1 arch, full container width), both CTAs full width, display 42–44 px.

**Section B — Catalog teaser (Soft Paper).** Header block: eyebrow `ENCUENTRA TU COMPAÑERO`, H2 "Alguien especial podría estar esperándote." (Fraunces 40/30), one-line description, link `Ver todos los animales →`. Below: **three featured animals, staggered** (centre card offset 48 px down; Featured AnimalCard variant, photo 4:5 ≈ 70% of the card, name in Fraunces 32). Each card: photo + availability chip, name, "Especie · edad · sexo", "Organización · zona", whole card is the link. If fewer than 3 animals exist, show what exists without stagger; if 0, omit the section. *Mobile:* horizontal scroll-snap carousel, card width 85% of the viewport so the next card peeks; **manual only**; no dots required but a "Ver todos" link follows. Tablet: three columns without stagger below 900 px. `[Ext]` Signed-in with a scored profile: a text link `Ver los recomendados para ti →` appears beside `Ver todos los animales`.

**Section C — Emotional/responsibility block `[MVP, optional content]` (Forest).** Headline in Soft Paper: "Adoptar es un compromiso a largo plazo, y puede ser el mejor de tu vida." Beside it a real photo of a person with their animal (rectangle or arch; photo 5 cols, text 6 cols). Button: Lime fill, Forest text, `Conoce el proceso`. Omit the block if no authentic photo exists yet (do not use stock cut-outs).

**Section D — How it works, summary (Ivory).** **Three stages**: `1 Descubre` / `2 Solicita` / `3 La organización te acompaña`. Each: Fraunces numeral 72 px in outline (Forest 1.5 px stroke, no fill), title (H3), 2-line description. Link `Ver el proceso completo →`. Mapping to the five-step page (§5.7): stage 1 = steps 1–2; stage 2 = step 3; stage 3 = steps 4–5. *Mobile:* stacked, numerals 56 px.

**Section E — Collaborating organizations (Paper).** Renders **only with real, active, publicly visible organizations**. ≥3: a row (wrap on tablet) of compact OrganizationCards; 1–2: larger Public cards with photo and description; 0: **section not rendered**. Each card links to the public organization profile (§5.9).

**Section F — Closing CTA (Ivory) + footer.** H2 "Explora los animales disponibles." + Forest button `Explorar animales`. Then the footer (§3.4).

**States:** no animals published (hero uses fallback; section B omitted; section F keeps working); API error for featured animals (section B omitted silently, rest of page intact — the home page must never be blank because of one failed query).

### 5.2 View P2 — Catalog `[MVP]`
**Goal:** compare animals quickly and find the right ones.

**Header (Ivory, ≤220 px total):** breadcrumb `Inicio / Encontrar un hogar` · H1 "Conoce a los animales que buscan hogar" (Fraunces 48–56 / 36) · one-line description "Conoce animales que esperan una oportunidad para formar parte de una familia."

**Search and filters (static on desktop; on mobile the `Filtros` button stays visible while scrolling the results).**
- *Desktop/tablet:* a single **horizontal band**: text field `Buscar por nombre` + five filter buttons: `Especie` (Perro, Gato, Otro), `Edad` (Cachorro, Joven, Adulto, Senior), `Sexo` (Macho, Hembra), `Tamaño` (Pequeño, Mediano, Grande), `Ubicación` (select from zones that have published animals). Each filter is a button opening a **popover with checkboxes**; button shows count (`Edad · 2`) when active. Filters combine (AND across groups, OR within a group). No free-text location field (no geographic features in the MVP).
- *Active filter chips* appear under the band: removable chips (`Perro ×`) + `Limpiar filtros` link. The URL query string mirrors search, filters, sort and page (shareable; browser Back works).
- *Mobile:* a `Filtros (n)` button (opens a **bottom sheet** with collapsible groups) and the search field above. The sheet's fixed bottom button reads `Ver 24 animales` and updates **live** while selecting. Sheet: focus trapped, Esc/swipe-down closes, safe-area padding.

**Results bar:** "24 animales encontrados" (`aria-live="polite"`) · sort select (`Más recientes` default, `Más antiguos`, `Nombre`; `[Ext]` `Mayor afinidad` only for signed-in people with a scored profile) · `Limpiar` when filters are active.

**Grid:** **regular** (not asymmetric), 3 columns ≥1024, 2 columns 768–1023, 1 column <768; gap 32 px (desktop) / 24 px. **12 per page**, **numbered pagination** (chosen over "load more" to preserve position, support sharing and back navigation).
- *Catalog AnimalCard (no box, no border, no shadow):* photo **4:5**, radius 8, solid **availability chip** top-left on the photo (`Disponible` Lime/Forest; `En proceso` neutral) · name (Fraunces 24, 1.2) · data line "Perra · 2 años · Mediana" (Manrope 15) · secondary line "Organización · Zona" (Muted 14) · arrow `→` right-aligned. `[Ext]` Signed-in: a favorite button (top-right of the photo, solid Paper circle, sibling of the link) and, for **Alta/Media** affinity only, a compact CompatibilityBadge in the secondary line (§20.6, §21.2). **The whole card is one link**; its accessible name is the animal's name plus species ("Bruno, perro"). Hover: photo scale 1.02 over 200 ms, name underlined. Focus: 3 px Forest ring with 2 px offset around the whole card.
- Optional editorial interruption after every 6 results (a short quote or link to "Cómo funciona") `[Post-MVP]`.
- Catalog contents: animals with registry status *Publicado* and availability *Disponible* or *En proceso*. *Adoptado* animals appear only through direct links (see P3 states).

**States:** loading = 12 skeletons with the same 4:5 geometry (no spinner, no layout shift) · **no results with filters** = arch illustration + "No encontramos animales con esos filtros. Prueba ampliando la búsqueda." + `Limpiar filtros` button · **empty catalog (no filters)** = "Ahora mismo no hay animales publicados." (no clear button; link to `Cómo funciona`) · **connection error** = sober illustration + "No hemos podido cargar los animales." + `Reintentar` · **page out of range** = redirect to last valid page · **animal no longer available** = handled on P3 (a stale card click lands on the profile/not-available state).

### 5.3 View P3 — Animal profile `[MVP]`
**Goal:** turn a result into a personal story and a clear next step, without feeling like a technical sheet.

**Desktop layout:** two columns — gallery **cols 1–7**, information **cols 8–12**; the information column is **sticky** (top offset = header height + 24 px) and contains the CTA, so no floating bar is needed.

**Gallery.** Main photo **3:2** (~720 px wide). Below: square thumbnails (1:1, 88 px), showing up to 3 plus a `+N` tile that opens the viewer. Counter "1 / 6" and previous/next buttons (44 px, always visible, not hover-only). **Viewer (lightbox):** opens on photo click; full-height, photo contained; Esc closes; ←/→ navigate; focus trapped and returned; shows the photo's alt text/caption and counter; no autoplay. **Mobile:** full-width **manual** scroll-snap carousel, 3:2 → 4:3 allowed, visible prev/next buttons plus dot indicators plus counter (gestures are additional, never the only control). One photo only → no controls at all.

**Information column (top → bottom):**
1. Eyebrow: `BUSCANDO FAMILIA` **only when availability = Disponible**; otherwise the real state (`EN PROCESO`, `ADOPTADO`).
2. H1: the animal's name (Fraunces 56 / 40 mobile).
3. **Key facts grid, 2×3:** Especie y raza · Edad · Sexo · Tamaño · Ubicación · Organización (label 13 px Muted, value 16 px). Unknown value → "Sin información" in Muted (never hide, never fill).
4. Introduction paragraph **only if the organization wrote one**.
5. **Primary CTA:** Forest button `Solicitar adopción de {Nombre}` (full width of the column) + note under it: "La solicitud será revisada por la organización responsable del animal." `[Ext]` Below the note: a text button with a heart icon `Guardar en favoritos` (toggle, `aria-pressed`), and one line "Afinidad contigo: **alta** · Ver detalle ↓" (or "¿Encaja contigo? Descubre tu afinidad") — §20.6.
- *Mobile:* column stacks under the gallery; a **fixed bottom bar** (64 px + safe-area, Paper, 1 px top border) with the CTA appears when the main CTA scrolls out of view and hides again when the footer enters.

**Story section** (Ivory; 680 px reading column; H2 "Su historia"; body 18 px). Subsections rendered **only when they have content**: Historia y antecedentes · Personalidad · Comportamiento. Beside it (desktop) or below it (mobile): **"Convivencia y cuidados"** definition list: Con perros · Con gatos · Con niños · Actividad física · Necesidades especiales; each value = icon + text (`Sí` / `No` / `Sin información`) — never icon alone.

`[Ext]` **Compatibilidad contigo** section (Paper, full `CompatibilityPanel` or its state variant, §20): placed after "Convivencia y cuidados" and before the adoption information block. Never shown for animals *En proceso / Adoptado*.

**Adoption information block** (Paper, 4 px Lime top rule): organization that handles the process · known requirements (as provided) · how the request works (one sentence + link `Ver el proceso completo`). No promised timelines.

**Responsible organization:** Public OrganizationCard (arch photo/logo, name, location, short description, link `Ver sus animales →` to the public organization profile).

**Related animals `[MVP, optional]`:** H2 "Otros animales que buscan hogar"; three Catalog cards, same organization first, then similar species/size; omitted if none.

**States:** *Not available* (En proceso / Adoptado): a banner above the H1 ("{Nombre} ya está en proceso de adopción." / "{Nombre} ya encontró un hogar.") — **the CTA is replaced** by a link `Ver animales similares`; the profile still renders (HTTP 200). *Not published / archived / non-existent:* one generic page "Este perfil no está disponible." with a route to the catalog and a **404 status** (do not reveal whether it existed or was a draft). *One photo:* no gallery controls. *Photo load error:* neutral tile with "No se pudo cargar la foto" and focusable `Reintentar`. *API error:* error state with `Reintentar`.

### 5.4 View P4 — Other requests (entry for relocation and return) `[MVP]`
**Why it exists:** these two processes have no catalog animal, so they need their own entry point. Linked from the footer, from "Cómo funciona" and from the process notes inside each form.
**Layout (Ivory, task page):** breadcrumb · H1 "Otras solicitudes" · intro one sentence "Si no buscas adoptar, estas son las otras dos solicitudes que gestionan las organizaciones." · **two large option blocks** side by side (stack on mobile), each Paper with 1 px border: process icon (24 px) · title (Fraunces 26) · one-sentence definition · button.
- **Reubicación** — "Necesito encontrar un nuevo lugar para un animal." → `Iniciar solicitud de reubicación`.
- **Reingreso** — "Necesito devolver a la organización un animal que adopté." → `Iniciar solicitud de reingreso`.
Definitions confirmed by the master prompt (§1); wording of copy may be refined by the owner without layout change. Distinction is never by color: icon + title + sentence.

### 5.5 Views P5a/b/c — Request forms `[MVP]`
**Shared shell (all three):** task page (Ivory), breadcrumb, **process header**, form column, summary, wizard controls. The three forms share **components and interaction rules**, **not** fields or steps.

**Process header (above the form):** process icon (distinct per process) · eyebrow with the process name (`ADOPCIÓN` / `REUBICACIÓN` / `REINGRESO`) · H1 · one clarifying sentence · small note linking to the neighbouring process ("¿Quieres reubicar a un animal? Ir a reubicación").
- Adoption: H1 "Una nueva historia podría comenzar contigo." · "Cuéntanos un poco sobre ti. La organización responsable revisará tu solicitud y se pondrá en contacto contigo."
- Relocation: H1 "Cuéntanos sobre el animal que necesita un nuevo hogar." · "Reubicación: necesito encontrar un nuevo lugar para un animal."
- Return: H1 "Cuéntanos sobre el animal que quieres devolver." · "Reingreso: necesito devolver a la organización un animal que adopté."

**Layout.** Desktop: form column **720 px**, centered; a **sticky summary** (300 px) to the right of it. Adoption summary = small photo, name, organization, process. Relocation/return summary = process, selected organization (once chosen), "Los datos del animal los indicas tú." Mobile: single column; summary becomes a **collapsible compact card** on top.
**Stepper.** Desktop: horizontal stepper (number + name, current has `aria-current="step"`). Mobile: text "Paso 2 de 4 · Tu hogar y experiencia" + 4 px progress bar. Buttons `Anterior` (text) and `Continuar` (Forest, 48 px) — fixed to the bottom on mobile (safe-area aware). Data persists **during the session** in memory with a mirror in `sessionStorage` (cleared on submit and on leaving the flow); a `beforeunload` warning appears when there are unsaved changes. Browser Back moves to the previous step, not out of the flow.

`[Ext]` **Signed-in prefill:** a callout "Hemos rellenado tu nombre y correo con los de tu cuenta. Puedes cambiarlos."; in adoption step 2 a button `Usar mis respuestas de compatibilidad` (details in §22). The organization receives only what is submitted in the form.

**Adoption — 4 steps** (fields are conceptual; final fields validated with product/organizations `[Pending]`):
1. **Sobre ti:** nombre completo, correo electrónico, teléfono, ciudad o localidad.
2. **Tu hogar y experiencia:** tipo de vivienda; propiedad o alquiler; autorización para tener animales (si alquila); con quién compartes vivienda; ¿has tenido animales antes?; ¿convives con otros animales?; experiencia con animales con necesidades especiales.
3. **Tu motivación:** ¿por qué quieres adoptar?; ¿qué puedes ofrecerle?; información adicional.
4. **Revisión y envío:** summary grouped by step, each with `Editar`; privacy-consent checkbox (link to `/privacidad`); `Enviar solicitud`.

**Relocation — 4 steps** `[Pending]`:
1. **Sobre ti:** same personal fields; plus **Organización destinataria** (select of public active organizations — see §13 D-2).
2. **Sobre el animal:** nombre; especie; raza (opcional); sexo; edad aproximada; tamaño; salud y comportamiento conocidos (textarea); necesidades especiales (textarea).
3. **Motivo y situación:** motivo (select + textarea); ¿dónde está el animal ahora?; ¿hay alguna fecha límite o circunstancia urgente? (texto libre, opcional).
4. **Revisión y envío:** as above.

**Return — 3 steps** `[Pending]`:
1. **Sobre ti:** same personal fields; **Organización** (select, see D-2).
2. **El animal y el motivo:** nombre del animal con el que lo adoptaste; fecha aproximada de adopción (mes/año, opcional); datos que ayuden a identificarlo (textarea); motivo del reingreso (select + textarea); circunstancias actuales (textarea); estado de salud actual (textarea).
3. **Revisión y envío.**
The public forms **do not upload files** in the MVP.

**Field design (all forms).** Visible label above each field (14 px / 600); help text under it (Muted 14); error under it with icon + text in Error color; **placeholders never replace labels**. Input height 52 px, radius 8, border 1 px `#8C8173`, Paper fill; focus = 2 px Forest border + 3 px halo; font ≥16 px (prevents iOS zoom). Yes/No and short-choice questions use **selectable rows** (48 px tall, full width, radio inside) rather than tiny radios. Textareas min 140 px, counter only when a limit exists. Optional fields labelled "(opcional)"; required fields are not marked with an asterisk alone. Correct `autocomplete` (`name`, `email`, `tel`, `address-level2`) and `inputmode="tel"`.

**Validation and submission.** Validate on blur and on `Continuar`; on step errors show an **error summary** at the top (links to each field) and move focus to it. Backend is authoritative: server errors map back to fields. Submit shows `Enviando…`, disables double submit, keeps the button width. **Server error:** clear message, **data preserved**, `Reintentar`. A hidden **honeypot** field and rate limiting are server-side concerns; the UI must not block assistive technology (honeypot is `aria-hidden`, `tabindex=-1`). **Rate-limited (429):** "Has enviado varias solicitudes en poco tiempo. Inténtalo de nuevo en unos minutos." Animal not available at submit time (adoption): message with link to similar animals; data kept.

### 5.6 View P6 — Request confirmation `[MVP]`
Task page, centered, 640 px. Top → bottom: 96 px **arch** with the animal's photo (adoption) or an illustration (relocation/return) · H1 (Fraunces 40/32): "Hemos recibido tu solicitud para adoptar a {Nombre}." / "Hemos recibido tu solicitud de reubicación." / "Hemos recibido tu solicitud de reingreso." · summary card (Paper): process, animal (as indicated), organization, date · **request reference** only if the backend returns one, with a `Copiar` button · "Qué pasa ahora": three short lines without timelines ("La organización revisará la información." / "Se pondrá en contacto contigo cuando tenga novedades." / "Hogar no aprueba adopciones: cada organización evalúa y decide.") · actions: adoption → `Volver al animal` and `Ver más animales`; relocation/return → `Ver animales` and `Conocer más sobre Hogar`. `[Ext]` Signed-in: an extra text link `Seguir mi solicitud`. No confetti, no animation. **Direct access or refresh without a submission** redirects to the catalog (never a false confirmation).

### 5.7 View P7 — How it works `[MVP]`
- **Hero (Ivory):** H1 "Encontrar un hogar es el comienzo. Cuidarlo es lo que importa." + 2-line text on responsible adoption; arch illustration on the right (desktop), stacked on mobile.
- **Process (Paper):** **five steps** as a vertical timeline — numeral (Fraunces 72 desktop / 56 mobile), title, 2–3 lines: 1 Descubres un animal · 2 Conoces su historia · 3 Presentas una solicitud · 4 La organización revisa la información · 5 Se coordina el siguiente paso. Desktop alternates text/illustration left-right (editorial asymmetry); mobile stacks.
- **Trust panel:** Paper, 4 px Lime border-left: "Hogar no aprueba adopciones. Cada organización evalúa las solicitudes y decide."
- `[Ext]` **Afinidad estimada, opcional (Paper):** three short points — what it is (an orientation based on structured answers), what it is not (no decision, no guarantee; the organization decides), and your data (optional, private, deletable) — plus link to P11 and the line "Crear una cuenta es opcional."
- **Responsible adoption (Ivory):** five editorial blocks (Fraunces H3 + 2–3 lines): compromiso a largo plazo · bienestar y cuidados · responsabilidad económica · adaptación al nuevo entorno · seguimiento y orientación cuando corresponda. Copy provided by the owner; layout is a 2-column staggered text grid on desktop, 1 column on mobile.
- **Other requests:** a short strip linking to P4.
- **For organizations (Forest):** H2 "Cada organización tiene una historia que merece llegar más lejos." + short text + Lime button `Conocer Hogar para organizaciones`.

### 5.8 View P8 — For organizations `[MVP]`
Informative page, **no sign-up, no pricing**. Hero (Ivory, asymmetric, no arch): eyebrow `PARA ORGANIZACIONES`, H1 "Gestiona animales, solicitudes y equipo en un solo lugar." · lead · primary button `Contactar con Hogar` (mailto to the address in configuration; `[Pending]` D-7) and text link `Acceso organizaciones`. Three editorial blocks (Paper, numbered, no icons-in-boxes): Animales y fotografías · Solicitudes y seguimiento · Equipo y refugios. A short "Qué no hace Hogar" list (no pagos, no aprobación automática, no mercado de animales) in a bordered panel — builds trust and sets scope. Closing Forest block with the contact button. No screenshots of the admin with fake data.

### 5.9 View P9 — Public organization profile `[MVP]`
**Header (Ivory):** breadcrumb `Inicio / Organizaciones / {Nombre}` · organization logo/photo in **arch** (160 px desktop, 112 mobile) · H1 name (Fraunces 48/36) · location · description (≤680 px). **Contact block:** only fields the organization marked **Público** (email, phone, website, address area); each is a real link (`mailto:`, `tel:`). **Animals (Paper):** H2 "Animales de {Nombre}" with count; the **same regular catalog grid** (3/2/1 columns, 12 per page, same cards, no organization line since it is redundant). **States:** no available animals → "Ahora mismo esta organización no tiene animales disponibles." + link to the full catalog; organization inactive or unknown → generic "Esta organización no está disponible." (404 status); error → retry.

### 5.10 Views P10 — Legal pages and system pages `[MVP]`
- **Privacy / Terms:** task page, 680 px reading column, H1, "Última actualización: {fecha}", H2/H3 headings, optional in-page table of contents ≥1024. **Content is supplied by the owner**; do not draft legal text. Until supplied, the routes exist with a clearly marked internal placeholder that is **not deployable to production** (release checklist item).
- **404 (public):** arch illustration (240 px), H1 "No encontramos esa página.", links `Encontrar un hogar` and `Inicio`.
- **Generic error (public):** same layout, H1 "Algo no ha salido bien.", `Reintentar` and `Inicio`; no stack traces or technical codes except an optional reference.
- **Offline / API unreachable:** inline error states per view (never a blank page).

## 6. Administrative views

**Principles:** same palette and typefaces as public, **different structure and density**: Forest top bar, canvas `#F7F3EC`, bordered Paper surfaces without shadow, Fraunces only in the page H1, Manrope everywhere else, rows 56–60 px, large photo thumbnails, **no sidebar, no stat cards, no charts** in the MVP. The admin never reuses the arch, editorial asymmetry or illustrations except in empty/error states.

### 6.1 View A1 — Sign in `[MVP]`
- *Desktop (≥1024):* 50/50 split. **Left:** an editorial photograph (animal or shelter scene) full-bleed, **no text on the photo**; at the bottom a solid **Forest band** holding the wordmark and the headline "El cuidado también necesita organización." plus one line of description. **Right (Paper):** form column 400 px, vertically centered: H1 "Bienvenido de nuevo" (Fraunces 32), `Correo electrónico`, `Contraseña` (with a `Mostrar`/`Ocultar` text button, `aria-pressed`), full-width `Iniciar sesión` (Forest, 48 px). No registration link. *Tablet:* same split at 40/60. *Mobile:* form first; the photo collapses to a 160 px band at the top (or is removed below 360 px height).
- **States:** wrong credentials — "Correo o contraseña incorrectos." (`role="alert"`, never reveals which one) · submitting (`Iniciando sesión…`) · session expired — "Tu sesión ha caducado. Vuelve a iniciarla." (shown on redirect, return URL preserved) · deactivated account — "Tu acceso está desactivado. Contacta con tu organización." · temporary lock if the backend implements it · network error with retry. Password recovery link only if in scope `[Post-MVP]` (default: absent). `[Ext]` Below the form: `¿Buscas adoptar? Ir a tu cuenta` (organization and person sign-in are separate pages and endpoints).

### 6.2 View A2 — Request inbox `[MVP]`
**Goal:** the team sees what needs attention and opens it in one click.
- **Header:** H1 "Solicitudes" · subtitle "Gestiona las personas interesadas y acompaña cada proceso."
- **Tabs with counts (they are the work summary; no separate metrics block):** `Por atender` (Nueva + En revisión) · `En evaluación` · `Resueltas` (Aprobada, Rechazada, Cerrada) · `Todas`. Counts in a small pill. Tabs are real tabs (arrow-key navigation, `aria-selected`) but filter the list via the URL. *Default order in "Por atender": oldest first* (nothing is forgotten); other tabs: newest first.
- **Toolbar:** search (applicant name/email or animal name) · filter `Proceso` (Adopción, Reubicación, Reingreso) · filter `Responsable` (members + "Sin asignar") · date range `[Post-MVP]`. Active filters appear as removable chips.
- **Table (desktop ≥1024; row 60 px; sticky header):**

| Column | Content |
|---|---|
| Solicitante | Name (bold, **the row's real link**) + email in Muted 14 below |
| Animal | 40 px thumbnail (radius 6) + name. For relocation/return: generic icon tile + name **as written by the applicant** (no link) |
| Proceso | Icon + text (Adopción / Reubicación / Reingreso) |
| Fecha | Relative ("hace 2 días"); full date+time in an accessible `title`/visually available on focus |
| Estado | StatusBadge (icon + text + color) |
| Responsable | Initials avatar + name, or "Sin asignar" in Muted |

  The entire row is clickable, but the keyboard/screen-reader link is the applicant name. **New** requests (estado Nueva) show a 8 px Persimmon-Deep dot before the name and the name in bold; the badge text carries the meaning. Sortable headers are buttons with `aria-sort`; a visually hidden `<caption>`; 25 rows per page with numbered pagination.
- **Tablet (768–1023):** hide `Proceso` text (icon + accessible label kept) and `Responsable` text (avatar only with label); the row stays 60 px.
- **Mobile (<768):** rows become **compact cards** (≈112 px, 1 px divider, no shadow): line 1 applicant name + StatusBadge · line 2 thumbnail + animal + process · line 3 date + assignee. Filters open in a bottom sheet; tabs scroll horizontally.
- **States:** loading (row skeletons) · no requests yet — arch illustration + "Cuando alguien solicite un animal, aparecerá aquí." · no results for filter + `Limpiar filtros` · error + `Reintentar` · tab with zero items → short text, not an illustration.

### 6.3 View A3 — Request detail `[MVP]`
**Header:** breadcrumb `Solicitudes / {Solicitante}` · H1 applicant name · metadata row: reference ID · process (icon+text) · submitted date · StatusBadge.
**Desktop: two columns 8 / 4.**
- **Left (content):** answer groups as **definition lists** (label Muted 13 px left, answer right; long answers span full width): *Sobre el solicitante* · process-specific groups (Adoption: *Hogar*, *Experiencia*, *Motivación*; Relocation: *Sobre el animal*, *Motivo y situación*; Return: *El animal y la adopción*, *Motivo y circunstancias*). Unanswered optional items show "No indicado". Below: two tabs — **Notas internas** and **Historial**.
- **Right, sticky (360 px), "Gestión" panel (Paper, bordered):** 1) **Estado** select + `Actualizar` · 2) **Responsable** select · 3) **Animal** mini-card (adoption: photo, name, availability, link `Ver ficha`; relocation/return: "Animal indicado por el solicitante" with the written name, no photo) · 4) **Contacto** (email and phone with `Copiar` buttons and `mailto:`/`tel:` links).
- **Status change:** opens a confirmation **Dialog** with an optional internal note. Final states (Aprobada, Rechazada, Cerrada) need explicit confirmation text ("Marcar como Aprobada"). The dialog states **whether the applicant is notified** — wording depends on D-3; default: "Este cambio no envía ningún mensaje al solicitante."
- **Internal notes:** each note on `#FFF4CC` with a 1 px border `#D9C27A`, a lock icon and the fixed label "Solo visible para el equipo"; author + date/time; composer textarea + `Añadir nota`. **There is no message-to-applicant field anywhere** (no mixing of internal notes and communications).
- **History:** vertical timeline (dot, event, actor, `<time datetime>` with date and hour): Solicitud recibida · Solicitud revisada · Nota añadida · Estado actualizado · Responsable asignado. System events show "Sistema" as actor.
- **Mobile:** one column: header + StatusBadge → collapsed "Gestión" card showing status and assignee with a `Cambiar` button (opens a bottom sheet) → answers → tabs. A fixed bottom bar (above the tab bar) shows `Cambiar estado`.
- **States:** request not found (404-style within admin) · no permission/other organization (identical message to not found, to avoid leaking existence) · save error (retry, **typed note preserved**) · concurrent modification warning with reload `[Post-MVP]` · loading skeleton.

### 6.4 View A4 — Animals list `[MVP]`
- **Header:** H1 "Animales" · "Administra los animales y sus historias." · primary `Añadir animal` (Forest; on mobile a full-width button under the subtitle).
- **Toolbar:** search by name · filters `Refugio`, `Especie`, `Registro`, `Disponibilidad` · sort · view toggle `Tarjetas | Tabla` (default Tarjetas; the choice persists in `localStorage` as a harmless UI preference). Active filter chips + count.
- **Cards view (Compact AnimalCard, admin):** grid 4 cols ≥1280, 3 cols 1024–1279, 2 cols tablet, 1 col mobile. Photo **4:3** (~160 px high, radius 8) · name (Manrope 700 17) · "Especie · edad" · shelter · **two badges that look different**: **Registro** = outlined badge (Borrador / Publicado / Archivado), **Disponibilidad** = filled badge (Disponible / En proceso / Adoptado). Whole card links to edit; an explicit `Editar` text button is also present. Without photo: neutral tile "Sin foto" + warning "No se puede publicar sin foto principal".
- **Table view:** thumbnail 48 px · name · species · shelter · Registro · Disponibilidad · last updated. Row = link on the name.
- **States:** empty — arch illustration + "Todavía no hay animales." + `Añadir tu primer animal` · no results · error · loading skeleton cards.

### 6.5 View A5 — Create / edit animal `[MVP]`
Single page, numbered Paper blocks: **1 Información básica · 2 Fotografías · 3 Historia y personalidad · 4 Compatibilidad y cuidados · 5 Gestión**.
- **Desktop:** left **sticky section index** (200 px) with anchor links and completion marks (Completo / Incompleto — icon + text). Content column 720–800 px. **Fixed bottom action bar** (Paper, top border): left "Cambios sin guardar" indicator; right `Cancelar` (text) · `Guardar borrador` (outline) · `Publicar` (Forest). **Mobile:** sections stacked with titles; the bar keeps `Guardar borrador` and `Publicar`; `Cancelar` moves to a top "×"/back control.
- **Block 1 — Información básica:** nombre, especie, raza, sexo, **fecha de nacimiento o edad estimada** (radio switch: exact date / estimated years+months), tamaño.
- **Block 2 — Fotografías (the most cared-for interaction):** large drop zone for the **main photo (4:5)** and a 4:3 thumbnail grid for the gallery; `Seleccionar archivos` button always available (drag-and-drop is an enhancement); per-photo progress bar, per-photo error with `Reintentar`; **reorder by drag and by `Mover a la izquierda/derecha` buttons** (keyboard-accessible, announced via `aria-live`); first photo labelled `Principal`, menu `Hacer principal`; delete with confirmation; helper text "JPG, PNG o WebP · máximo {límite} · mínimo 1200 px en el lado largo" (limits from the backend, `[Pending]` M4); live preview "Así se verá en el catálogo" (4:5 crop) `[Post-MVP]`; alt-text field per photo `[Pending]` (only if the backend supports it); collapsible photo tips.
- **Block 3 — Historia y personalidad:** descripción (intro), antecedentes, personalidad, necesidades especiales (texto). The structured convivencia, activity and care fields live in Block 4.
- **Block 4 — Compatibilidad y cuidados `[MVP data]`:** structured, optional fields with the default "Sin información"; full definition and completeness indicator in §22 (also feeds the profile's "Convivencia y cuidados" list).
- **Block 5 — Gestión:** refugio (select), **Registro** (Borrador / Publicado / Archivado), **Disponibilidad** (Disponible / En proceso / Adoptado), **fecha de publicación (read-only, set on publish)**.
- **Publish rules (default, adjustable in M4):** to publish: name, species, sex, size, age (date or estimate), shelter, intro text and **main photo**. If something is missing, `Publicar` opens a list "Para publicar falta: …" with links to each field (the button is not disabled silently).
- **Meaning rules:** Registro governs visibility (only *Publicado* is public); Disponibilidad governs the adoption process. Archiving removes the animal from the public site; setting *Adoptado* keeps the profile reachable by direct link.
- **States:** loading error · field errors (inline + summary) · "Guardado" toast (does not cover the action bar) · leave-with-unsaved-changes confirmation · concurrent edit `[Post-MVP]`.

### 6.6 View A6 — Shelters `[MVP]`
List of **rows** (few records, much text), not cards. Columns: Nombre · Ubicación · Dirección · Contacto · Estado (Activo / Inactivo) · Animales (count, link to the animals list pre-filtered by shelter). Primary `Añadir refugio`. **Edit in a right-hand drawer** (480 px) on desktop and a full-screen sheet on mobile; simple form (name, location/zone, address, contact name/phone/email, status). No map, no geocoding. Deactivating a shelter with animals opens a Dialog stating how many animals are affected; the actual rule is `[Pending]` D-4. **States:** first-use empty ("Todavía no hay refugios. Añade el primero para poder publicar animales."), save error, deactivation confirm.

### 6.7 View A7 — Team `[MVP]`
Table (anatomy borrowed from the Paper.se reference, without its sidebar): **Miembro** (initials avatar + name; email under it) · **Rol** (neutral badge) · **Acceso** (`Activo` / `Invitación pendiente` / `Desactivado`, icon + text) · **Fecha de incorporación**. Primary `Invitar miembro` → Dialog (email + role select; the role list comes from the architecture). Row overflow menu (button named "Acciones para {nombre}") → `Cambiar rol`, `Desactivar acceso`, and for pending invitations `Reenviar invitación`/`Cancelar invitación` `[Pending]` D-1. **Deactivate:** destructive Dialog (button in Error color, never the default focus) explaining the consequence. **Protections:** you cannot deactivate yourself or the last administrator (menu item disabled with an explanation). No permission matrix UI (the role model is defined by the architecture). **Mobile:** rows become cards with the actions menu at the right. **States:** loading, error, "solo estás tú" (single-member note encouraging an invite), invite sent confirmation toast, invite failed.

### 6.8 View A8 — Organization profile `[MVP]`
- **Desktop:** form column on the left (720 px) and a **sticky live preview** on the right (≈ 380 px) titled "Así te verán los visitantes": the public OrganizationCard and the profile header (arch logo, name, location, description, public contact). **Mobile:** preview behind a `Ver vista previa` button that opens a sheet.
- **Sections:** Información general (nombre público, descripción — counter tied to the card limit) · Logotipo (uploader with **square crop**, preview in arch, minimum 512 px) · Datos de contacto · Ubicación. Every field that appears on public pages carries a `Público` tag; internal-only fields carry `Interno`. Fixed action bar like A5 (`Cancelar`, `Guardar cambios`).
- **States:** loading, save success toast, field errors, upload error with retry, unsaved-changes confirmation.

### 6.9 System pages (admin) `[MVP]`
Session expired (modal-free redirect to A1 with message) · no permission ("No tienes permiso para ver esto." with link to `Solicitudes`) · 404 admin ("No encontramos esa página.") · generic error with `Reintentar`. Admin uses text-only or small (≤120 px) arch illustrations.

### 6.10 View A9 — Accept invitation `[Pending: D-1]`
Required if team invitations are by email. Not listed in the original view set. If approved: a task page on the A1 split layout with H1 "Crea tu contraseña", the invited email (read-only), password + confirmation with the project's password rules shown **before** typing, and `Activar mi acceso`. States: invalid/expired link ("Este enlace ya no es válido. Pide una nueva invitación."), success → A1 with confirmation notice.

## 7. Component behavior summary
Anatomy, sizes and variants live in `DESIGN_SYSTEM.md` §7. Cross-cutting behavior: every interactive control has default / hover / focus-visible / active / disabled / loading (where it submits) states; **hover is never the only way to discover anything**; dialogs trap and restore focus, close with Esc, and never make the destructive action the default; toasts last ≥ 6 s, are dismissible and are not used for errors that require action; popovers and menus close on Esc and outside click, and return focus to the trigger; lists announce count changes via `aria-live="polite"`; skeletons replace spinners for lists and pages (a spinner is allowed only inside a button).

## 8. Request status model (UI) `[Pending: D-3 for notifications and per-process sets]`
Statuses: **Nueva · En revisión · En evaluación · Aprobada · Rechazada · Cerrada**. Each is always rendered as **text + icon + color** (never color only). Inbox tabs map as: *Por atender* = Nueva + En revisión; *En evaluación*; *Resueltas* = Aprobada + Rechazada + Cerrada. There is **no** "En seguimiento" state. Allowed transitions are defined by the domain state machine (M5); the UI only offers valid next states. "Aprobada" means *the organization approved*, never an automatic decision.

Animal axes (never merged): **Registro** — Borrador / Publicado / Archivado (outlined badge) · **Disponibilidad** — Disponible / En proceso / Adoptado (filled badge). Public site shows only the availability axis.

## 9. Responsive summary (per view)
| View | 320–374 | 375–767 | 768–1023 | 1024–1439 | 1440+ |
|---|---|---|---|---|---|
| Home | text then photo; CTAs full width | same, display 42–44 | two columns 5/7 | full layout | same, container capped, hero 1320 |
| Catalog | 1 col; bottom-sheet filters | 1 col | 2 cols; filter band | 3 cols | 3 cols |
| Profile | stacked; bottom CTA bar | stacked; carousel manual | 2 cols without sticky if height < 700 | 7/5 sticky info | same |
| Forms | single column; fixed controls | same | single column + compact summary | form + sticky summary | same |
| Admin | bottom tab bar; card lists | same | top tabs; table w/ fewer columns | full tables | tables to 1360 |

At 320 px: no text below 14 px (eyebrows 13), no clipped buttons (labels wrap to two lines), no horizontal scroll, tap targets ≥44 px.

## 10. Accessibility requirements `[MVP]`
Target **WCAG 2.2 AA**. Contrast: normal text ≥ 4.5:1; large text and UI components/graphics ≥ 3:1 (token pairs are verified in `DESIGN_SYSTEM.md` §2.3 and in `/styleguide`). Persimmon `#F07855` and Lime `#D9E86C` never carry text or meaning on light backgrounds. **Focus:** always visible, 3 px ring with 2 px offset (Forest on light, Lime on Forest); `scroll-padding-top` accounts for sticky bars so focus is never hidden. **Keyboard:** every flow (gallery, lightbox, filters, wizard, photo reorder, row menus, dialogs, tabs) is operable without a mouse. **Structure:** `lang="es"`, skip link, one `h1` per page, no skipped levels, landmarks (`header`, `nav`, `main`, `footer`), `aria-current` for page/step. **Forms:** visible labels, `aria-describedby` for help+error, error summary with focus management, `aria-live` for counts and async messages. **Tables:** `<caption>`, `scope`, `aria-sort`; mobile card lists keep reading order. **State beyond color:** text + icon in every status and validation. **Targets:** ≥44×44 px on touch layouts (<1024); on pointer layouts dense admin controls may be 40 px high but never below 24×24 with spacing (WCAG 2.5.8). **Zoom/reflow:** works at 200% and 400% without horizontal scroll. **Motion:** `prefers-reduced-motion` disables transforms/parallax (fades may remain); no autoplay of any content; carousels are manual. **Images:** meaningful alt for animals, empty alt for decoration. Screen-reader labels for icon-only buttons are mandatory. `[Ext]` The compatibility meter, level bars and animation rules are in §20.4–20.5.

## 11. Missing-state matrix (all required)
| Surface | Loading | Empty | Error | Other |
|---|---|---|---|---|
| Catalog / org animals | skeleton cards | filtered vs unfiltered variants | retry | out-of-range page redirect |
| Animal profile | skeleton layout | — | retry | not available (En proceso/Adoptado banner), unpublished/404, one photo, photo load error |
| Request forms | — | — | field errors, server error with data kept | 429, animal not available, leave-with-changes |
| Confirmation | — | — | — | direct access → redirect |
| Org profile | skeleton | no animals | retry | inactive/unknown → 404 |
| Inbox | row skeleton | first-use, per-tab zero, filtered zero | retry | — |
| Request detail | skeleton | no notes / no history | retry, note preserved | not found/no permission, status-change confirm |
| Animals / Shelters / Team | skeleton | first-use empties | retry | deactivation confirms, protections |
| Sign in | submitting | — | credentials, network | expired, deactivated, locked |
| Photo uploader | uploading | empty zone | per-photo retry | wrong format/size, offline |

`[Ext]` states for accounts, compatibility, favorites, requests tracking and notifications are in §23.

## 12. Content and data rules
No invented counts, logos, testimonials, partner names or animals — in code, seeds shown publicly, or screenshots. Demo seed data (M9) must be clearly fictional and **never** used as a statistic. Unknown animal data is shown as "Sin información". Personal data stays out of public routes; the public organization contact block shows only `Público` fields. UI copy is Spanish, centralized in `web/src/i18n/`; dates use `es` locale formatting with a 24-hour clock; numbers use tabular figures in tables.

## 13. Open decisions for the product owner
These are the only items that need an owner decision (D-1…D-7 for the initial MVP; D-8…D-14 for the Extended MVP). Each has a **default** that the implementation uses until decided (keep it isolated).

| ID | Decision | Default used |
|---|---|---|
| D-1 | **Team invitations:** is there an *Accept invitation / set password* view (A9), and does "Invitación pendiente" exist? With the MVP's logging-only `IEmailSender`, invitations cannot reach real inboxes. | Build A9 and the pending state; invitation link written to the dev log |
| D-2 | **Relocation and return:** how is the receiving organization chosen (no catalog animal exists)? | Required `Organización` select of public, active organizations at step 1 |
| D-3 | **Status model:** are the six statuses valid for all three processes? Does a status change notify the applicant? | One shared set of six statuses. Visitors receive no notification; registered applicants receive in-app notifications as defined in D-9 |
| D-4 | **Shelter deactivation with animals:** block, allow, or archive animals? | Allowed, with a confirmation that states the number of affected animals; animals remain |
| D-5 | **Adoption requests for animals *En proceso*:** accepted or blocked? | Blocked: the CTA is replaced by "ver animales similares" |
| D-6 | **Publish requirements** for an animal (which fields are mandatory). | List in §6.5 |
| D-7 | **Public contact address** for "Para organizaciones" and the footer; **legal copy** (privacy, terms) and the "responsible adoption" copy. | Configurable address; legal routes blocked from release until copy exists |
| D-8 `[Ext]` | **Sharing with organizations:** may an organization see a registered applicant's affinity or questionnaire? | **Never.** The organization receives only what the person types into the request form |
| D-9 `[Ext]` | **What a person sees of their request** and which changes notify them | Three neutral member statuses (Recibida / En revisión / Resuelta, §21.3); no outcome wording, no internal notes or status names; in-app notifications on *En revisión* and *Resuelta* |
| D-10 `[Ext]` | **Real e-mail delivery** for account verification and password reset (conflicts with A15, logging only) | SMTP adapter behind `IEmailSender`, configurable; person registration stays disabled in production until configured; in development the link is logged |
| D-11 `[Ext]` | **Retention and deletion:** what happens to data on account deletion; notification retention | Delete profile, answers, favorites, notifications and preferences immediately; unlink (do not delete) requests already held by organizations; notifications kept 90 days; owner/legal to confirm and supply privacy text |
| D-12 `[Ext]` | **Approval and validation of compatibility model v1** (criteria, weights, thresholds, wording) | Model v1 as documented; review with partner organizations (ideally a behavior professional) before enabling in production; feature-flagged off until then |
| D-13 `[Ext]` | **Scope tiers and release order:** initial MVP (M0–M9) then Extended MVP (M10–M15) | As in §16.1 and `DEVELOPMENT_PLAN.md` |
| D-14 `[Ext]` | **Do visitors see affinity?** | No. Visitors see an invitation to create an account; a no-account quick check is `[Later]` |

Technical dependencies (not owner decisions): image size/format limits, alt-text and focal-point support (M4), role model and labels (M3), rule for the hero's featured animal (M5).

## 14. Consolidated decisions (closed — do not reopen without a written reason)
1. Direction stays **Humane Editorial**: editorial public, instrumental admin; one brand family, two densities.
2. **The arch** is the only signature shape and is used only in the places listed in §2.3; the hero Lime form is a flat circle.
3. Palette: six brand colors plus functional tokens (Persimmon Deep, Muted, Control border, Error, Admin canvas); Persimmon `#F07855` is decorative/fill only; **primary button = Forest Ink**.
4. Typography: Fraunces (display, names, numerals ≥24 px) + Manrope (everything else); never Fraunces in tables, forms or buttons.
5. **No text on photos, no overlays, no stock cut-outs, no statistics, no sidebars, no stat cards.**
6. **Catalog = regular grid** (3/2/1), unboxed 4:5 cards, whole-card link, numbered pagination (12/page); asymmetry only on home featured animals, hero and editorial pages.
7. Registro and Disponibilidad are **separate axes** with different badge forms (outlined vs filled).
8. Request forms share components and rules but **not fields or steps**: adoption 4 steps, relocation 4, return 3; Other-requests page is the entry for the latter two.
9. Mobile carousels are **manual**; hero has no carousel.
10. **Public organization profile** and **For organizations** pages are part of the MVP.
11. Admin: top bar + bottom tab bar on mobile; **no sidebar**; inbox tabs with counts; notes visually separate from any applicant communication.
12. Copy tone: direct, warm, no exclamations; action labels name the action ("Solicitar adopción de {Nombre}").
13. Home summary shows three stages that map to the five steps on "Cómo funciona".
14. Validation widths: 320, 360, 375, 390, 768, 1024, 1280, 1440, 1920.
15. Accessibility target WCAG 2.2 AA; verified contrast values in `DESIGN_SYSTEM.md`.
16. `[Ext]` **Visitors are never blocked:** registration adds convenience (favorites, affinity, recommendations, notifications, tracking, prefill), never a gate to browse or request.
17. `[Ext]` Compatibility is **orientation**: category first, number second (rounded to 5, labelled *aprox.*, "de 100", never %), caveat always visible, organizations never see it, no "match" wording.
18. `[Ext]` Visualization = numeral + three-zone segmented meter + outlined category badge + grouped breakdown with 5-step level bars; no ring, gauge, radar, stars, traffic lights or count-up.
19. `[Ext]` One-time ≤900 ms reveal animation, with reduced-motion → final state; the only exception to the 150–200 ms rule.
20. `[Ext]` Member area uses the public shell with secondary tabs; **no sidebar, no bottom tab bar** (admin only).
21. `[Ext]` Heart icon is reserved for favorites; compatibility badges are outlined and monochrome (Forest), never red/green.
22. `[Ext]` Notifications are in-app only, de-duplicated, user-configurable; e-mail only for verification and reset.
23. `[Ext]` Sensitive and protected attributes are never asked, stored or used.

### 14.1 Deviations from the earlier review (refinements made while consolidating)
| Item | Earlier text | Now | Reason |
|---|---|---|---|
| Active nav underline | Persimmon `#F07855`, 2 px | **Persimmon Deep `#B5411F`** + bold weight | 2.36:1 fails the 3:1 for UI indicators; Deep is 4.75:1 |
| "New request" dot | Persimmon | Persimmon Deep, 8 px | Same reason |
| Touch targets | "≥44 px" everywhere | ≥44 on touch layouts; 40 px allowed on desktop admin (never <24) | Consistent with 40 px admin buttons and WCAG 2.5.8 |
| Unavailable profile | Banner for En proceso/Adoptado/**Archivado** | Banner only for En proceso/Adoptado; **unpublished/archived = generic 404** | Archived is not public; avoids leaking drafts |
| Relocation/return fields | "own structure" (unspecified) | Specified in §5.5 | Needed for implementation |
| Request detail for relocation/return | Single layout | Process-specific answer groups; animal card shows the applicant-written name | These requests have no catalog animal |
| Old collar tags, mustache dividers, nose-print, "N.º 014" numbering, shared-element animal transitions | In previous `DESIGN_SYSTEM.md` | **Removed** | Childish risk / added motion complexity; not part of the approved direction |
| Motion library | Previous docs implied Motion for shared transitions | Not required; CSS only | Simplicity; ARCHITECTURE keeps Motion as "only when needed" |
| `Acceso organizaciones` in the header | Outline button in the public header | Moves to footer / "Para organizaciones" / sign-in cross-links **once person accounts exist** (`[Ext]`) | The header's right edge now serves people's sign-in and account |
| "The public experience has no accounts" | Implicit in the original constraints | Refined: visitors still need none; optional person accounts are `[Ext]` | New owner requirement |
| D-3 default | No notification at all | Visitors none; registered applicants get in-app notifications (D-9) | Request tracking requirement |
| Animal form blocks | Four blocks | Five blocks (adds *Compatibilidad y cuidados*) | Structured data for compatibility and for the profile's "Convivencia y cuidados" |
| Motion 150–200 ms rule | Absolute | One documented exception: compatibility panel reveal ≤900 ms, once, reduced-motion safe | Meter needs a perceptible but calm reveal |

## 15. Implementation order (visual, initial MVP)
Matches the plan: tokens & base components → styleguide → navigation (public + admin) → Home and Catalog → Profile → Forms and confirmation (+ Other requests) → Sign in → Inbox and detail → Animals → Shelters and Team → Organization profile → remaining public pages (How it works, For organizations, Org profile, Legal, errors). See `DEVELOPMENT_PLAN.md` for module mapping.

---

# PART II — Extended MVP: registered people and compatibility `[Ext]`

*Status: proposed; needs owner approval of D-13 before scheduling (modules M10–M15). Everything here preserves the initial MVP: visitors can browse and submit requests without registering.*

## 16. Scope, principles and evaluated features

### 16.1 Tiers
| Tier | What | Tag |
|---|---|---|
| Initial MVP | Visitors + organizations; animals carry structured compatibility attributes (data only) | `[MVP]` |
| Extended MVP | Accounts, questionnaire, compatibility estimate and its visualization, favorites, "Para ti", in-app notifications, request tracking, prefill, privacy tools | `[Ext]` |
| Later | Saved searches, compare animals, withdraw a request, e-mail/push notifications, visitor quick-check, local favorites for visitors, link past requests, organization insights | `[Later]` |

### 16.2 Principles
1. **The visitor path never changes.** Registration is never required to browse, view or submit a request. Wherever registration is offered, the sentence "No necesitas una cuenta para solicitar una adopción" is visible.
2. **Compatibility is orientation.** Category first, number second and rounded; the caveat is always visible; the organization decides.
3. **Calm product.** No urgency, scarcity, streaks, points, completion badges, "X personas han visto". Completeness is factual ("Respuestas: 9 de 13").
4. **Privacy by default.** Optional, minimal, skippable, deletable; organizations never see answers or affinity (D-8 default).
5. **Same identity, new surface.** The member area uses the public (light, editorial) shell, not the admin shell.

### 16.3 Additional features evaluated
| Feature | Verdict | Reason |
|---|---|---|
| Prefill of request forms | `[Ext]` | Real time saving; no new data shared |
| Request tracking | `[Ext]` | Explicitly requested; neutral statuses only |
| Data export / delete | `[Ext]` | Privacy requirement |
| Saved searches | `[Later]` | Largely covered by notification thresholds |
| Compare 2–3 animals | `[Later]` | Useful, adds a view and scope |
| Withdraw a request | `[Later]` | Needs a new status and organization workflow |
| Social profiles, reviews, chat, public wish lists, ratings of organizations | Rejected | Out of product identity |

## 17. Navigation and account states

### 17.1 Header states (complements §3.3)
- **Visitor (Extended):** right edge = `Iniciar sesión` (text link) + `Crear cuenta` (small outline button). `Acceso organizaciones` moves to the footer, the "Para organizaciones" page, and a cross-link under both sign-in forms.
- **Signed-in person:** replaces both with a **notification bell** (44×44, count badge capped at "9+", accessible name "Notificaciones, 3 sin leer") and an **account button** (initials avatar + first name from ≥1024). The account menu: `Para ti`, `Favoritos`, `Solicitudes`, `Notificaciones`, `Mi perfil`, `Cerrar sesión`. Mobile: bell next to the menu button; the full-screen menu starts with an account block (name, e-mail) then the usual links.
- **Signed-in organization member** visiting the public site: the account button shows `Ir al panel` instead of the member links.

### 17.2 Member area shell ("Mi espacio")
Public header + page container (Ivory, 1240). H1 in Fraunces (40 / 32) and a **secondary tab navigation**: `Para ti · Favoritos · Solicitudes · Notificaciones (n) · Mi perfil`. Tabs are underline tabs (Forest 3 px), with `aria-current="page"` (they are real links/routes, not panel tabs). **Mobile:** the same strip, horizontally scrollable under the header, active tab scrolled into view, fade at the edges; **no bottom tab bar** (reserved for the admin) and **no sidebar**. Surfaces are Paper with 1 px border, radius 8, no shadow; photography leads (animal cards), unlike the admin's dense tables.

### 17.3 Gated actions for visitors
Favorite heart, "Ver mi afinidad" and member routes open a **Dialog** (bottom sheet on mobile): "Crea una cuenta o inicia sesión para guardar animales y ver tu afinidad." Buttons `Crear cuenta` (primary), `Iniciar sesión` (outline), text `Ahora no`; helper line: "No necesitas una cuenta para solicitar una adopción." Member routes redirect to U2 with a return URL; the return URL is validated as same-site relative.

## 18. Account views

**U1 — Create account** (task page, 480 px): H1 "Crea tu cuenta" · lead "Guarda favoritos, descubre tu afinidad con cada animal y sigue tus solicitudes." · fields: `Nombre` (cómo quieres que te llamemos), `Correo electrónico`, `Contraseña` (password rules visible **before** typing; `Mostrar`/`Ocultar`) · checkbox "Soy mayor de edad" · checkbox "He leído la Política de privacidad y los Términos de uso" (links) · `Crear cuenta` · "¿Ya tienes cuenta? Inicia sesión" · "¿Trabajas en una organización? Accede aquí" · the visitor sentence of §16.2. States: field errors; **existing e-mail → the same neutral "Revisa tu correo" screen** (no account enumeration; an e-mail tells the owner they already have an account); rate limit message; submitting.
**U1b — Check your e-mail** (D-10): H1 "Revisa tu correo", "Te hemos enviado un enlace a {correo}. Caduca en {tiempo}." · `Reenviar correo` (60 s cooldown, `aria-live` countdown) · `Cambiar correo`. **Verification result:** success ("Correo verificado" + `Completar mi perfil` / `Ver animales`); invalid or expired link ("Este enlace ya no es válido" + `Reenviar`). In development the link appears in the API log.
**U2 — Sign in (people)** (task page, 480 px): H1 "Inicia sesión" · e-mail, password (`Mostrar`), `Iniciar sesión`, links `¿Has olvidado tu contraseña?` and `Crear cuenta`, cross-link for organizations. States: generic credentials error (`role="alert"`); unverified e-mail (message + `Reenviar correo`); session expired; temporary lock; network error. After sign-in: return URL, else `Para ti`.
**U3 — Forgot / reset password:** request page (e-mail → neutral confirmation "Si existe una cuenta con ese correo, recibirás instrucciones.") and reset page (new password + confirmation, rules visible, success → U2, invalid/expired link state).
**U4 — Welcome (first sign-in, optional):** task page: H1 "Cuéntanos sobre ti (opcional)", three short lines on what the questionnaire does, what is never asked, and that organizations never see it; buttons `Empezar (unos 4 minutos)` and `Ahora no`. Afterwards a dismissible card in `Para ti` offers the questionnaire again; never a blocking modal.

## 19. Questionnaire and profile

### 19.1 Questionnaire (wizard; route `/cuenta/cuestionario`)
- **Intro "Tu privacidad":** why it is asked, how it is used (only to estimate affinity, shown only to you), the list of data **never** used (see `COMPATIBILITY_MODEL.md` §3) in plain language, how to delete, estimated time; required checkbox "Acepto que Hogar use mis respuestas para calcular mi afinidad con los animales." Starting is impossible without it.
- **Six steps** (2–3 questions each): 1 *Tu hogar* (vivienda, espacio exterior, espacio interior) · 2 *Tu tiempo* (horas a solas del animal, tiempo diario de paseo y juego) · 3 *Tu estilo de vida* (nivel de actividad) · 4 *Tu experiencia* (experiencia previa, disposición a cuidados especiales) · 5 *Quién vive contigo* (niños y su edad, otros animales) · 6 *Tus preferencias* (especie, edad, tamaño). Steps 1–4 give the essential coverage; 5–6 refine it.
- **Question design:** `SelectableRow` options (no sliders, no dropdowns for ≤5 options), each with a plain description (e.g. *Nivel de actividad*: "Bajo: paseos tranquilos y ratos en casa" · "Moderado: un paseo diario de 30–60 min" · "Activo: salidas largas o deporte varias veces por semana" · "Muy activo: deporte intenso o rutas largas casi a diario"); **"Prefiero no decirlo"** on every question; a `¿Por qué lo preguntamos?` disclosure per step.
- **Behavior:** progress "Paso 3 de 6" + bar; **autosave on each step**; `Guardar y salir` always visible; resume at the last step; browser Back goes to the previous step. No scoring or feedback during the questionnaire (no "¡Genial!").
- **Finish:** summary "Tu perfil de compatibilidad" (answers by section, `Editar` each, "Respuestas: 9 de 13", last updated) + `Ver animales para ti`; reliability note: "Cuantas más respuestas, más fiable es la estimación."
- **States:** save error (data kept, retry), leave-with-changes confirm, consent withdrawn (answers deleted, see 19.2).

### 19.2 Profile ("Mi perfil", `/cuenta/perfil`)
Three Paper sections with an anchor index at ≥1024: **Cuenta** (name, e-mail with verified state, change password) · **Compatibilidad** (answers by section with `Editar`, completeness, last updated, "Mis preferencias" = species/age/size) · **Privacidad y datos** (`Descargar mis datos` (JSON), `Eliminar mis respuestas de compatibilidad` (Dialog: removes answers, affinity disappears, favorites stay), `Eliminar mi cuenta` (destructive Dialog: states that favorites, notifications and answers are deleted and that requests already sent remain with the organizations that received them, unlinked — D-11). Buttons for deletion are Error-colored and never the default focus.

## 20. Compatibility visualization

### 20.1 Choice and alternatives
**Chosen:** a large numeral ("75 de 100", *aprox.*) + a **three-zone segmented meter** + an outlined **category badge** + a **grouped factor breakdown** with discrete 5-step level bars. It reads as an *estimate with context* rather than a grade.
**Rejected:** circular progress ring (fitness/completion metaphor, invites chasing 100); speedometer gauge (dramatic, dilutes the arch rule); radar chart (false precision, poor on mobile and for screen readers); stars/hearts (reviews, courtship metaphor); percentage sign (reads as probability); red/green traffic lights (pass/fail judgment); count-up numbers, confetti, sounds (gamification).

### 20.2 `CompatibilityPanel` — layout (full version, animal profile)
Paper panel, 1 px border, radius 12, padding 32 (24 mobile).
- **Header row:** eyebrow `COMPATIBILIDAD CONTIGO` · H3 (Fraunces 26/22) "Afinidad estimada con {Nombre}" · text button `¿Cómo se calcula?` (→ P11).
- **Desktop:** two columns inside the panel — **summary (5 cols)** left, **breakdown (7 cols)** right. **Mobile:** stacked; summary first.
- **Summary:** numeral (Fraunces 500, 72 / 56 mobile) followed by "de 100" (Manrope 18, Muted) and the small word "aprox." · **CompatibilityBadge** below it · **meter** (below) · **caveat line** (Manrope 14, Muted, always visible): "Estimación orientativa basada en lo que tú y la organización habéis indicado. No garantiza el resultado: decide la organización." · reliability caption when partial ("Basada en 6 de 8 criterios · fiabilidad parcial").
- **Meter:** a 12 px bar (radius 4), track `neutral-fill`, fill `forest-ink` (contrast 7.48:1), divided into **three zones** by 2 px Paper gaps at 50 and 75; zone captions under the bar in 13 px Muted ("Baja", "Media", "Alta"); the fill ends in a 20 px high tick. When the score is capped, a second dashed tick marks the cap with the caption "Limitada por una diferencia importante".
- **CompatibilityBadge:** outlined (1.5 px Forest, Paper fill, 28 px high), icon = three ascending bars with 3/2/1 filled, text "Compatibilidad alta/media/baja". Never "incompatible", never red/green.
- **Insufficient information:** no numeral, no meter; dashed outlined badge "Información insuficiente" + H4 "Aún no podemos calcularlo" + a checklist of what is missing, split by side — *Tú:* links to the questionnaire section; *{Nombre}:* "La organización aún no ha indicado «{campo}»" (no action).

### 20.3 Breakdown
Groups in this order; empty groups are omitted:
1. **Diferencias importantes** (only with flags): callout with 4 px **Persimmon Deep** left border (5.49:1 on Paper), warning-triangle icon, each item = explanation text (see model §7).
2. **Lo que favorece** (status favorable).
3. **Conviene valorar** (attention).
4. **Sin información** (muted; per item either `Completar «{sección}»` or the organization-side note).
5. One muted line: "No aplica: {criterios}" (e.g., niños en casa, otros animales).
Each row: icon · criterion name (Manrope 700 16) · **FactorLevelBar** (5 segments) with its text label · one-line explanation · `Ver detalle` disclosure ("Tu respuesta: … · Lo que indica la organización: …"). **Level labels (never numbers):** Encaja muy bien · Encaja bien · Con matices · Requiere atención · Encaja poco (segments 5…1 from sub-score ≥0.9 / ≥0.75 / ≥0.5 / ≥0.25 / below). Unknown = 5 **dashed** outline segments on a Paper background (control-border 3.73:1; never on the track). **Mobile:** groups become accordions (first two open).

### 20.4 Animation (a documented exception to the 150–200 ms motion rule)
Played **once per page view**, when ≥40% of the panel is in the viewport (IntersectionObserver); not on re-render, filter or tab changes; never for compact versions. Sequence: meter fill 0→value, 700 ms, `cubic-bezier(.22,.8,.3,1)`, `transform: scaleX` from the left · numeral and badge fade in (opacity, 200 ms, starting at 150 ms) — **no count-up** · factor bars fill with 50 ms stagger for at most five rows (250–650 ms) · total ≤ 900 ms. No bounce, no color flash, no sound, no particles. The panel's content is in the DOM and fully readable and clickable from the first frame (animation is visual only). `prefers-reduced-motion: reduce` → **final state immediately**, no transitions.

### 20.5 Accessibility
Meter: `role="meter"`, `aria-valuemin=0`, `aria-valuemax=100`, `aria-valuenow={displayScore}`, `aria-valuetext="Afinidad estimada aproximada 75 de 100, compatibilidad alta"`, labelled by the panel heading. Level bars: `role="img"` with "Encaja bien, 4 de 5". Breakdown is a semantic list; disclosures are buttons with `aria-expanded`. Nothing depends on color (text label + icon + position). Contrast verified: forest fill on track 7.48:1, Persimmon Deep callout on Paper 5.49:1, dashed segments 3.73:1. The caveat is real text, never a tooltip.

### 20.6 Compact versions (no animation)
| Context | Content |
|---|---|
| **Animal profile, info column** | One line under the key facts: "Afinidad contigo: **alta** · Ver detalle ↓" (anchors to the panel) or, if not scored, "¿Encaja contigo? Descubre tu afinidad" |
| **Catalog card** (signed-in, scored) | Small CompatibilityBadge (24 px) in the secondary line for **Alta and Media only**; Baja and insufficient show nothing (absence is not a verdict) |
| **Favorites / "Para ti" card** | CompatibilityBadge (all categories shown in Favorites; Alta/Media in "Para ti") + one reason line: "Favorece: actividad, espacio" (max 2) and, if any, "A valorar: tiempo" (max 1) |
| **Notification** | Text only |

### 20.7 Profile-page states (section "Compatibilidad contigo")
Visitor → invitation card (Paper, 4 px Lime top rule): "¿Cómo encajaría {Nombre} en tu vida?" + one sentence + `Crear cuenta` / `Iniciar sesión` + the visitor sentence · signed-in without answers → card with `Completar el cuestionario (unos 4 minutos)` · partial reliability → panel + caption · insufficient (person side) → missing checklist with links · insufficient (animal side) → "La organización aún no ha indicado datos suficientes sobre {Nombre}. Mientras tanto, conoce su historia." · animal *En proceso / Adoptado* → panel omitted · preference mismatch → shown with the note "Tu preferencia de {especie/tamaño/edad} no coincide".

## 21. Member area views

### 21.1 Para ti (`/cuenta`)
H1 "Para ti" · intro "Animales que mejor encajan con lo que nos has contado. Es una orientación, no una garantía." · control: segmented choice `Afinidad alta y media` (default) / `Solo alta` · **grouped lists** "Afinidad alta" then "Afinidad media" with Catalog AnimalCards (3/2/1 columns, 12 per page, no rank numbers, no animation) · species preference applied as a filter · footer link "Cómo calculamos la afinidad". **States:** no answers (arch illustration + "Cuéntanos sobre ti para ver tu afinidad." + `Completar el cuestionario`) · insufficient profile (what is missing + links) · no matches ("Ahora mismo no hay animales con afinidad alta o media." + `Ver todos los animales` + a hint to enable notifications) · loading skeleton cards · error with `Reintentar`. In the catalog, sorting by `Mayor afinidad` is available to signed-in people with a scored profile.

### 21.2 Favoritos (`/cuenta/favoritos`)
Grid of Catalog cards with the filled heart. Sort: `Añadidos recientemente` / `Nombre`. **Favorite button behavior:** 44×44 `IconButton`, `aria-pressed`, accessible name "Guardar a {Nombre} en favoritos" / "Quitar a {Nombre} de favoritos", optimistic toggle, polite live announcement; on cards it sits top-right of the photo on a **solid Paper circle** (permitted solid overlay) as a **sibling** of the card link (stretched-link pattern, never a button inside an anchor). Removing offers a 6 s toast `Quitado de favoritos · Deshacer`. **Card states:** *En proceso / Adoptado* → availability chip + a text note, still linked; *unpublished / archived* → placeholder tile "Este animal ya no está en el catálogo" with `Quitar de favoritos`, not linked. **States:** empty (arch illustration, "Todavía no has guardado ningún animal." + `Ver animales`), loading, error.

### 21.3 Solicitudes (`/cuenta/solicitudes`, `/cuenta/solicitudes/:id`)
- **List:** rows/cards: animal thumbnail (adoption) or process icon (relocation/return), title ("Adopción de Bruno" / "Reubicación" / "Reingreso"), organization, submitted date, **member status** badge, relative "última actualización".
- **Member statuses (D-9 default):** `Recibida` (internal Nueva) · `En revisión` (En revisión, En evaluación) · `Resuelta` (Aprobada, Rechazada, Cerrada). Visually: the existing tokens for Nueva, En revisión and Cerrada respectively. The person **never** sees internal status names, assignee or internal notes, and `Resuelta` carries no outcome wording ("La organización se pondrá en contacto contigo").
- **Detail:** header (animal or process, organization) · timeline of member-visible events with dates · "Qué puedes esperar" (no time promises) · organization contact (public fields) · read-only summary of what the person submitted. No actions in the MVP (withdrawal is `[Later]`).
- **States:** empty ("Aún no has enviado solicitudes con tu cuenta. Las que envíes sin iniciar sesión no aparecen aquí."), loading, error, not found (same message as not allowed).

### 21.4 Notificaciones (`/cuenta/notificaciones`)
Two sub-tabs: `Bandeja` and `Preferencias`.
- **Bandeja:** newest first; each item = type icon, one-sentence text, relative time, unread marker (8 px Persimmon Deep dot + bold text); the whole item is a link to its target and marks it read when opened; bulk `Marcar todo como leído`; note "Las notificaciones se conservan 90 días." Types and copy: *Nuevo animal con afinidad alta* ("Nuevo animal con afinidad alta: {Nombre}.") and the **daily digest** ("3 animales nuevos con afinidad alta" → `Para ti`) · *Favoritos* ("{Nombre} ahora está en proceso de adopción." / "…ya encontró un hogar." / "…vuelve a estar disponible." / "…ya no está en el catálogo.") · *Solicitud* ("Tu solicitud para adoptar a {Nombre} está en revisión." / "La organización ha resuelto tu solicitud. Consulta los detalles.") · *Recordatorio* ("Completa tu cuestionario para ver tu afinidad." / "Han pasado 12 meses: revisa tus respuestas."). **States:** empty ("No tienes notificaciones."), skeleton, error. Header bell: count refreshed on navigation and every 60 s while the tab is visible (no websockets).
- **Preferencias:** `Switch` rows (44 px): *Nuevos animales compatibles* (on) with radio rows `Solo afinidad alta (recomendado)` / `Alta y media`, and `Resumen diario (recomendado)` / `Cada vez` · *Cambios en mis favoritos* (on) · *Actualizaciones de mis solicitudes* (on) · *Recordatorios* (on; at most one per topic) · `Pausar todas las notificaciones` (off). Changes save instantly with a toast. **Anti-repetition rules:** one notification per animal per type; same-day matches grouped into one digest; no repeat for an unchanged state; reminders at most once; match notifications pause automatically after 60 days without signing in; **in-app only** in the Extended MVP (e-mail is used only for verification and reset).

## 22. Changes to existing views
| View | Change |
|---|---|
| Header, footer | §17.1; footer *Navegación* adds `Cómo calculamos la afinidad` and `Mi cuenta` |
| Home (§5.1) | Signed-in with a scored profile: `Ver los recomendados para ti →` beside `Ver todos los animales` |
| Catalog (§5.2) | Heart on cards; compact badge (Alta/Media); sort `Mayor afinidad` |
| Animal profile (§5.3) | `Guardar en favoritos` text button under the CTA note; affinity line in the info column; panel section after "Convivencia y cuidados" (§20) |
| Request forms (§5.5) | **Signed-in prefill:** a callout "Hemos rellenado tu nombre y correo con los de tu cuenta. Puedes cambiarlos." For adoption step 2, a button `Usar mis respuestas de compatibilidad` fills equivalent fields (housing type, other animals, prior experience) for the person to review, with the note "La organización solo recibirá lo que envíes en este formulario, nunca tu afinidad ni tu cuestionario." Relocation/return prefill only name and e-mail. Visitor flow is unchanged |
| Confirmation (§5.6) | Signed-in: extra link `Seguir mi solicitud`. No sign-up upsell for visitors |
| How it works (§5.7) + new **P11** | Section "Afinidad estimada (opcional)" and the transparency page below |
| Admin animal form (§6.5) | Block 4 *Compatibilidad y cuidados* (below) |
| Admin sign-in (§6.1) | Cross-link `¿Buscas adoptar? Ir a tu cuenta` |
| Request inbox/detail (§6.2–6.3) | **No change:** requests from signed-in people look identical to visitors' requests; no affinity, no questionnaire |

**P11 — "Cómo calculamos la afinidad"** (`/como-calculamos-la-afinidad`, editorial text page, 680 px): H1 · lead · *Qué es y qué no es* (orientación; no decide, no garantiza) · *Qué tenemos en cuenta* (the eight criteria with **qualitative** importance: alta — actividad, tiempo; media — espacio, experiencia, cuidados especiales, tus preferencias; según tu situación — niños, otros animales) · *Qué nunca usamos* (the excluded list) · *Cuando no tenemos suficiente información* · *Tu control* (edit, delete, export) · "Modelo v{n} · actualizado el {fecha}". No invented example, no statistics.

**Admin animal form, Block 4 — Compatibilidad y cuidados `[MVP data; used by scoring in M11]`:** fields from `COMPATIBILITY_MODEL.md` §2.2, all defaulting to **"Sin información"**: nivel de energía · ejercicio diario necesario · horas a solas que tolera · acceso exterior (no necesario / preferible / necesario) · experiencia requerida · socialización · cuidados especiales (ninguno / básicos / extensos) + texto de detalle · convive con niños (sí / solo mayores de 6 / no) · con perros / gatos / otros animales (sí / selectivo / no) · temperamento (chips: tranquilo, juguetón, sociable, independiente, necesita confianza, reactivo o selectivo) · notas del entorno recomendado (texto). Options of ≤5 values use selectable rows; helper: "Estos datos permiten a las personas registradas ver su afinidad con {Nombre}. Si no lo sabes, deja «Sin información»: es mejor que adivinar." **Completeness indicator** (factual): "Compatibilidad: 7 de 12 datos" with the missing fields listed; not required to publish (D-6). This block feeds the public "Convivencia y cuidados" list on the profile (Con perros, Con gatos, Con niños, Actividad física, Necesidades especiales).

## 23. Extended state matrix
| Surface | Loading | Empty | Error | Other |
|---|---|---|---|---|
| Registration / verification | submitting | — | field, rate limit, expired link | existing e-mail neutral, resend cooldown |
| Sign-in (people) | submitting | — | credentials (generic), network | unverified, expired session, locked |
| Questionnaire | step save | — | save error (data kept) | consent withdrawn, leave-with-changes |
| Compatibility panel | skeleton panel | not scored (3 variants, §20.7) | retry | capped, partial reliability, reduced motion |
| Para ti | skeleton cards | no answers / insufficient / no matches | retry | species filter applied |
| Favorites | skeleton | none saved | retry | unavailable / unpublished card states, undo toast |
| My requests | skeleton | none yet | retry | not found = not allowed |
| Notifications | skeleton | none | retry | digest, unread count > 9 |
| Preferences | — | — | save error toast | paused state |
| Privacy tools | export preparing | — | export/delete failure | delete confirmation |

## 24. Wording, privacy and content rules
- UI terms: "afinidad estimada", "compatibilidad", "animales compatibles". The word "match" is not used in the interface. Never: "perfecto", "100 %", "ideal", "garantizado", "no apto", "te espera", urgency or scarcity phrases.
- Wherever data is requested, the microcopy states why, who sees it (only the person) and how to remove it.
- Heart icon is reserved for **favorites** (process icons: adoption = house, relocation = arrows, return = arrow-return; all distinct).
- Sensitive or protected attributes are never asked, stored or inferred; the questionnaire and P11 list them as "lo que nunca usamos".
- Empty `Para ti`/affinity areas never use fabricated examples; demo seeds are clearly fictional and unlabeled as statistics.

## 25. Implementation order (visual, Extended MVP)
After the initial MVP and approval of D-13: account views (U1–U4) → member shell and favorites → questionnaire and profile → `CompatibilityPanel`, badge and level bars (with the model from M11) → Para ti and catalog integration → notifications center and preferences → request tracking and prefill → P11 and How-it-works section. See `DEVELOPMENT_PLAN.md` modules M10–M15.
