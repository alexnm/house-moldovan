---
name: House Moldovan
description: A film-night photographic travel journal with travel-poster type, inked passport stamps, and an atlas.
colors:
  accent-saffron: "oklch(0.88 0.2 86)"
  accent-saffron-ink: "oklch(0.5 0.2 86)"
  accent-saffron-on: "oklch(0.22 0.04 86)"
  accent-terracotta: "oklch(0.74 0.18 35)"
  accent-terracotta-ink: "oklch(0.5 0.16 35)"
  accent-terracotta-on: "oklch(0.22 0.04 35)"
  ink-warm: "oklch(0.96 0.012 75)"
  ink-nav: "oklch(0.9 0.014 75)"
  ink-dim: "oklch(0.8 0.012 75)"
  ink-faint: "oklch(0.7 0.014 75)"
  surface-film: "oklch(0.13 0.014 55)"
  surface-panel: "oklch(0.18 0.016 55)"
  surface-raised: "oklch(0.2 0.016 55)"
  line-soft: "oklch(0.28 0.014 55)"
  line-strong: "oklch(0.4 0.016 55)"
  passport-paper: "oklch(0.93 0.025 82)"
  passport-paper-edge: "oklch(0.83 0.03 75)"
  passport-ink: "oklch(0.32 0.03 60)"
  map-paper: "oklch(0.97 0.007 95)"
  map-film: "oklch(0.21 0.013 55)"
  region-south-america: "oklch(0.75 0.175 155)"
  region-asia: "oklch(0.9 0.19 85)"
  region-middle-east: "oklch(0.75 0.19 35)"
  region-europe: "oklch(0.7 0.15 250)"
typography:
  display:
    fontFamily: '"Big Shoulders Display Variable", "Big Shoulders Display", ui-sans-serif, system-ui, sans-serif'
    fontSize: "clamp(2.5rem, 6vw + 0.75rem, 6.5rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: '"Big Shoulders Display Variable", "Big Shoulders Display", ui-sans-serif, system-ui, sans-serif'
    fontSize: "clamp(2.1rem, 1.4rem + 2.2vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  title:
    fontFamily: '"Big Shoulders Display Variable", "Big Shoulders Display", ui-sans-serif, system-ui, sans-serif'
    fontSize: "clamp(1.5rem, 1.25rem + 0.7vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  body:
    fontFamily: '"Nunito Variable", "Nunito", ui-sans-serif, system-ui, sans-serif'
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.72
  label:
    fontFamily: '"Nunito Variable", "Nunito", ui-sans-serif, system-ui, sans-serif'
    fontSize: "0.7rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.12em"
rounded:
  film: "2px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  canvas-x: "1rem"
  canvas-x-md: "1.5rem"
  tight: "0.75rem"
  group: "1rem"
  block: "1.5rem"
  section-y: "clamp(3rem, 5vw + 1.5rem, 5rem)"
  section-y-lg: "clamp(4rem, 6vw + 2rem, 7rem)"
  section-y-tight: "clamp(2rem, 3vw + 1rem, 2.5rem)"
  nav-clear: "8rem"
  hero-bottom: "clamp(3rem, 6vw + 1rem, 6rem)"
  grid-gap: "1rem"
components:
  link-accent:
    textColor: "{colors.ink-nav}"
    typography: label
    padding: "0 0 3px 0"
  link-accent-hover:
    textColor: "{colors.ink-warm}"
  stamp:
    textColor: "{colors.ink-dim}"
    typography: label
  filter-pill:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink-warm}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  filter-pill-inactive:
    backgroundColor: "transparent"
    textColor: "{colors.ink-dim}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  surface-card:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.ink-warm}"
    rounded: "{rounded.sm}"
    padding: "1.5rem"
  region-jump:
    backgroundColor: "{colors.region-south-america}"
    textColor: "{colors.accent-saffron-on}"
    typography: label
    rounded: "{rounded.film}"
    padding: "8px 14px"
  stamp-badge:
    backgroundColor: "oklch(0.22 0.016 55 / 0.42)"
    textColor: "oklch(0.98 0.008 75)"
    typography: label
    rounded: "{rounded.film}"
    padding: "0.35rem 0.55rem"
    backdropFilter: "blur(12px)"
  stamp-badge-accent:
    backgroundColor: "{colors.accent-saffron}"
    textColor: "{colors.accent-saffron-on}"
    typography: label
    rounded: "{rounded.film}"
    padding: "0.35rem 0.55rem"
    backdropFilter: "none"
---

# Design System: House Moldovan

## 1. Overview

**Creative North Star: "Kodachrome Expedition"**

House Moldovan reads like a film-night travel journal. Photography leads. Condensed travel-poster type sets place names. Two printed inserts sit inside that evening: a passport of inked rubber stamps on visa paper, and an atlas of traced countries, route strokes, and chapter-colored pins. Both take a short contact shadow. The page around them stays typeset. Density is expedition-editorial: not a dashboard, and not a sketchbook. The UI frames images and prose; it never competes with them. Brand and region names arrive as luggage-tag signals; story titles stay readable in mixed case.

This document covers the English journal at `housemoldovan.com` (`apps/en`). The Romanian hiking sister site has its own design context in `apps/ro/DESIGN.md`. The apps share a token foundation (body type, nav/footer shell, heading scale, theme), but they are **not one visual product**.

Motion is **choreographed but respectful**: a named role system in `apps/en/src/styles/app.css` (`motion-reveal`, `motion-reveal-media`, `motion-parallax`, `motion-hover-*`, enter/stagger utilities) with a duration ladder (`--duration-micro` 200ms through `--duration-enter` 900ms) and shared distances (`--motion-photo-scale` 1.04, lifts, reveal offsets). Scroll timelines sit behind `@supports (animation-timeline: view())`. Easing is cinematic (exponential ease-out), never bounce or elastic. `prefers-reduced-motion` is role-based: kill ambient travel (parallax, reveal slide, hover lift/scale); keep short opacity for image load and chrome. Spacing uses a three-tier rhythm (tight / standard / chapter) via tokens; prefer `.section`, `.section-y*`, and `--grid-gap` over ad hoc margins.

This system explicitly rejects generic AI travel-blog templates, frosted-glass page and nav chrome, Fraunces-and-gradient cosplay, brochure tourism, influencer metric heroes, magazine layouts that shout type where photographs should lead, and sketchbook travel blogs (script headings, wobbly illustrated coastlines, scrapbook paper as the page). Blur has exactly one sanctioned home: the `.stamp-badge` kicker that sits over photography (see The One Blur Rule).

**Key Characteristics:**

- Film-night warm-neutral canvas tuned so photography pops on phone or laptop
- Photography-first heroes with light top veils and deep bottom scrims (not heavy flat overlays)
- Condensed Big Shoulders Display for headings (uppercase for brand and region names; mixed case elsewhere, including article prose) + Nunito for all text
- Micro labels (`.stamp` / `.micro`) in uppercase Nunito; solid accent `.stamp-badge--accent` hero kickers, frosted `.stamp-badge` on cards
- Inked passport dies (`PassportStamp`) only where a visit is the point: eroded ink, a small tilt, regional color, three shapes
- Atlas maps: traced country edge, route stroke, chapter-colored pins; paper by day, film at night
- Region-as-chapter color system with watermark chapter numbers on home tiles
- Sharp film-frame corners (2px) on photo cards; contact shadow (`--shadow-rest`) on cards, maps, and photos
- Asymmetric rhythm grids, not uniform card templates
- Role-based cinema motion (tokenized durations/distances; pointer-only photo hover)
- WCAG 2.1 AA target: visible focus rings, informative image alt text, keyboard-accessible controls

## 2. Colors

A deep film-night warm neutral base with one global accent per theme and four saturated regional chapter colors. All values are authored in OKLCH in `apps/en/src/styles/app.css`.

### Primary

The global accent (`--color-accent`) drives prose link underlines, nav underline sweeps, focus rings, selection highlight, hero kicker fills, and `.warning` callout tints. It is theme-dependent: the film-night canvas takes gold, the paper canvas takes clay. Neither is a page background and neither is a chapter surface.

- **Saffron Gold** (`oklch(0.88 0.2 86)`): Dark-mode chrome, set on `html[lang="en"]:not([data-theme="light"])`. Ink on saffron fills: `oklch(0.22 0.04 86)` (`--color-on-accent`). In dark mode `--color-accent-ink` aliases the fill.
- **Terracotta** (`oklch(0.74 0.18 35)`): Light-mode chrome, set on `html[lang="en"][data-theme="light"]`. Gold at this lightness turns muddy against warm paper; clay holds its identity. Accent as text on the light canvas: `oklch(0.5 0.16 35)` (`--color-accent-ink`), the same value as light-mode terracotta ink. Ink on terracotta fills: `oklch(0.22 0.04 35)` (`--color-on-accent`).

The `@theme` block still declares a pale-lemon default (`oklch(0.9 0.13 98)`) as the pre-locale fallback, and `--color-accent-soft` currently carries a stale hue-98 value in dark mode. Neither is consumed by any EN component: the shipped chrome is saffron on dark and terracotta on light. Design against hue ~86 in dark mode and hue ~35 in light mode.

### Secondary

- **Regional chapter colors** (set via `.accent-scope` / `data-accent`):
  - **Andean Jade** (`oklch(0.75 0.175 155)`): South America
  - **Temple Gold** (`oklch(0.9 0.19 85)`): Asia
  - **Desert Ember** (`oklch(0.75 0.19 35)`): Middle East
  - **Alpine Cobalt** (`oklch(0.7 0.15 250)`): Europe

Each region derives accent ink for text on drenched tiles. Card photo washes use the regional accent as a bottom tint, not a full-bleed wash over the image.

### Neutral

- **Warm Paper** (`oklch(0.96 0.012 75)`): Primary text (`--color-ink`)
- **Nav Paper** (`oklch(0.9 0.014 75)`): Nav and footer links at rest
- **Dim Ink** (`oklch(0.8 0.012 75)`): Secondary copy, default micro labels
- **Faint Ink** (`oklch(0.7 0.014 75)`): Tertiary labels, TOC subsections
- **Film Surface** (`oklch(0.13 0.014 55)`): Page background (`--color-surface`)
- **Panel Surface** (`oklch(0.18 0.016 55)`): Raised panels, dropdowns (`--color-surface-2`)
- **Raised Surface** (`oklch(0.2 0.016 55)`): Active filter pills, selected states
- **Soft Line** (`oklch(0.28 0.014 55)`): Borders, dividers
- **Strong Line** (`oklch(0.4 0.016 55)`): Hover borders, active pill outlines

### Named Rules

**The No Pure Black Rule.** Never use `#000` or `#fff`. Neutrals carry a warm film hue (chroma ~0.012–0.016, hue ~55–75). Photo overlays use tinted darks at partial opacity, not flat hex black.

**The Chapter Color Rule.** Regional color owns region explore surfaces, drenched home tiles, and card accent washes; chrome accent owns wayfinding on neutral UI. Chrome and chapters are allowed to share a hue family: dark chrome saffron (hue 86) sits next to the Asia chapter's Temple Gold (hue 85), and light chrome terracotta (hue 35) sits next to the Middle East chapter's Desert Ember. A chapter earns its identity from drenched surfaces and watermark chapter numbers, not from owning a hue outright. What stays fixed is the direction of travel: chrome accent is set once per theme on the `html` element, and a chapter tint may never escape its `.accent-scope` into nav, focus rings, or prose links. Never repoint `--color-accent` at jade or cobalt, which have no chrome register.

**The Photography Floor Rule.** On card and hero surfaces, text sits on gradient scrims (deep bottom, lighter top), never on raw photo pixels without a read layer. Prefer bright photos; keep hero overlay light (`--hero-overlay` ~0.22).

## 3. Typography

**Display Font:** Big Shoulders Display Variable (headings, including article prose)  
**Body Font:** Nunito Variable (Nunito, system-ui, sans-serif) for all text  
**Label Font:** Nunito Variable (uppercase micro labels)  
**Code Font:** JetBrains Mono Variable, prose `code` only

**Character:** Condensed travel-poster display with a warm humanist body. Body prose caps at **68ch** (`--container-prose`). There is no script and no handwritten face. The handmade signal lives in the passport die's ink, not in the type.

### Hierarchy

- **Display / Page title** (700, `clamp(2.5rem–6.5rem)`, line-height 0.9, tracking −0.04em): `.page-title`, mixed case.
- **Headline / Section** (700, `clamp(2.1rem–3.25rem)`, line-height 0.94): `.section-heading`. Region chapter names use `.region-name` (uppercase).
- **Title** (Big Shoulders 700, mixed case): Prose `h2`/`h3`/`h4`; photo card titles use Display at card scale.
- **Body** (Nunito 400, 1.125rem, line-height 1.72): Article prose and intros. Other text uses the steps below. Max **68ch**.
- **Micro label** (Nunito, 0.7rem, letter-spacing 0.12em, uppercase): Kickers (`.stamp-badge` on photos, `.stamp` / `.micro` on neutral) and metadata. Navigation uses Nunito at body size (`.nav-link`), not this micro style.

### Type Scale

Every size is a `--text-*` token in `apps/en/src/styles/app.css` (also a Tailwind utility, e.g. `text-place`).

| Token        | Size           | Use                                                                                                       |
| ------------ | -------------- | --------------------------------------------------------------------------------------------------------- |
| `label`      | 0.7rem         | Uppercase metadata: photo locations, badges, kickers, fact labels, chips; also minor route labels on maps |
| `small`      | 0.875rem       | Photo captions, map pins and popups, dense metadata such as country lists                                 |
| `base`       | 1rem           | Taglines, card summaries, links, navigation, callouts, map lists                                          |
| `body`       | 1.125rem       | Article prose and intros                                                                                  |
| `lead`       | 1 → 1.25rem    | Hero summaries                                                                                            |
| `minor`      | 1.25rem        | Prose `h4`, blockquotes, small headings                                                                   |
| `card-title` | 1.5 → 1.875rem | Article cards, prose `h3`                                                                                 |
| `subsection` | 1.75 → 2.25rem | Prose `h2`, `.subsection-heading`                                                                         |
| `place`      | 2 → 2.75rem    | Region and country names on cards, map panels, featured stories                                           |
| `section`    | 2.1 → 3.25rem  | `.section-heading`                                                                                        |
| `page`       | 2.5 → 6.5rem   | `.page-title`                                                                                             |

Exceptions: map attribution and country labels, the passport die, the region hero's name and photo locations, and the decorative quote mark.

### Named Rules

**The Small Text Is Earned Rule.** Sentences are never smaller than `base`, except photo captions and crowded areas such as map popups. Do not add in-between sizes; pick the nearest step.

**The Poster Owns Place Names Rule.** Uppercase display is reserved for `.region-name` and the homepage brand title. Section headings and story titles stay mixed case.

**The Display Owns the Fold Rule.** One display-scale headline per viewport fold. Do not stack multiple poster-scale headings without a photo or section break between them.

**The Micro Label Is Metadata Rule.** Uppercase Nunito labels (`.stamp`, `.micro`, `.stamp-badge`) carry type, region, dates, and wayfinding. Never use that style for sentences, body copy, or navigation.

**The Die Is an Object Rule.** `PassportStamp` is a printed object, not a type style: eroded ink, a wobble, a small tilt, three dies (rect, oval, round). Caps are Nunito; the year is Big Shoulders. Use it where a visit is the point (the about passport, a country arrival). Do not restyle headings, cards, or chrome into stamp lettering.

**The No Script Rule.** No handwritten or script typeface. Irregularity belongs in the die's ink filter and tilt.

## 4. Elevation

Prints sit on the page. Cards, maps, photos, and the passport take a short contact shadow so they read as objects. Chrome still separates by tonal steps (`surface` → `surface-2` → `surface-raised`), film-frame edges, and gradient scrims. Heroes, article prose, and explore lists stay flat.

### Shadow Vocabulary

- **Rest** (`--shadow-rest`, `1px 2px 8px -5px oklch(0 0 0 / 0.6)`): Contact shadow for maps, cards, plain images, and the passport. Add `shadow-rest` on the frame. A map inside a card does not also take it.
- **Lift** (`0 12px 30px -12px oklch(0 0 0 / 0.4)`): Mobile nav dropdown panel, elevated menus.
- **Deep** (`0 30px 80px -30px oklch(0 0 0 / 0.6)`): Available but rare; not the default card treatment.

Photo cards keep gradient scrims and a short accent tick (not a full-width chrome bar). The rest shadow sits on the card frame. Full-bleed heroes stay unshadowed. Do not grow this shadow into a floating stack or a hard offset print shadow.

### Named Rules

**The Flat Page Rule.** Article prose and explore lists sit flat on the film surface. Maps, cards, plain images, and the passport take `shadow-rest` on the frame. Chrome panels that detach (dropdown, mobile menu) use Lift.

**The Printed Insert Rule.** The passport and the atlas are physical objects on the film page. They share a country's ink. They do not restyle the canvas, the type, or the chrome. Passport paper stays paper in both themes (`oklch(0.93 0.025 82)`). Atlas ground follows the theme: `map-paper` by day, `map-film` at night.

**The Transform-Only Motion Rule.** Parallax, hover scale, and reveals use `transform` and `opacity`. Never animate width, height, or layout properties. Honor `prefers-reduced-motion`.

**The Role-Based Motion Rule.** Use the named classes and tokens; do not invent per-component durations or scales. Content scroll = `.motion-reveal`; cards/photos = `.motion-reveal-media`; hero image = `.motion-parallax`; photo breathe = `.motion-hover-media` on the cover shell; bordered card lift = `.motion-hover-lift`; drenched tile lift = `.motion-hover-lift-strong`. Hover motion only under `@media (hover: hover) and (pointer: fine)`. Put hover scale on the shell, not the `.cover-image` (opacity fade and transform must not share a clobbering `transition` shorthand).

**The One Blur Rule.** `backdrop-filter` is allowed in exactly one place: the `.stamp-badge` kicker, where a 12px blur over a `oklch(0.22 0.016 55 / 0.42)` film tint keeps the label legible on unpredictable photography without hiding the picture behind an opaque chip. That blur is a read layer, not decoration. Everywhere else — nav, dropdowns, mobile panel, cards, callouts, modals — glass stays banned; use `surface-2` fills, borders, and gradient scrims. The `.stamp-badge--accent` variant drops the blur entirely because an opaque accent fill already carries its own contrast.

## 5. Components

### Navigation

- **Style:** Fixed top bar; transparent over heroes, solid when scrolled (`.site-nav.is-solid`). Never frosted and never bordered: the bar fades an opaque `--color-surface-2` panel in via `::before`, one step above the canvas and the same panel level as the footer, so the bar separates tonally instead of by a hairline. Identical shell to the RO nav; only type and accent differ.
- **Typography:** `.nav-link` in Nunito at body size for the wordmark and primary links. Micro labels stay off the nav.
- **Hover / Active:** Accent underline sweeps left→right via `scaleX` on `::after` (3px); active adds `.is-active` and full ink.
- **Mobile:** `details/summary` menu control (`rounded-full border`); panel uses `surface-2`, `shadow-lift`, `rounded-sm`.
- **Dropdown (desktop):** `surface-2` panel; region names in regional accent color.
- **Sister site:** RO promo in nav/footer/about is optional and currently commented out; when enabled, absolute URL to `pecreste.ro` (working name _Pe creastă_).

### Links (`.link-accent`)

- **Shape:** No pill; inline with 3px bottom padding for underline track.
- **Default:** `ink-nav` text; accent underline hidden (`scaleX(0)`).
- **Hover / Active:** `ink` text; underline full width. Transition `--duration-ui` (280ms) `--ease-cinema`.
- **Dim variant:** `.link-accent--dim` starts at `ink-dim`.

### Micro labels (`.stamp` / `.micro`)

- **Style:** Nunito, uppercase, wide tracking (0.12em). Metadata only: type, region, dates, wayfinding.
- **On scrims:** Where a gradient read layer already exists (card title blocks, region tiles), bare `.stamp` text is enough.
- **Not a die:** This is luggage-tag type. The inked passport stamp is a separate component.

### Passport die (`PassportStamp`)

- **Role:** A rubber stamp for a country visit. Used on the about passport and where an arrival is the point. Each die links to its country.
- **Shapes:** `rect`, `oval`, `round`. Cycle them so a page of stamps does not repeat one die.
- **Ink:** `currentColor`, eroded with a turbulence filter and a slight displacement. Opacity about 0.9. Small tilts (a few degrees either way) so neighbours do not look machine-placed. Seed the filter so adjacent stamps differ.
- **Type inside the die:** Nunito 700 for the country line; Big Shoulders 800 for the year. Local names stamp beside the English one only when they read as a different name.
- **Color:** On passport paper, regional ink uses the light-theme chapter inks (jade, saffron, terracotta, cobalt). Default paper ink is `oklch(0.32 0.03 60)`.
- **Page:** Visa paper `oklch(0.93 0.025 82)`, edge `oklch(0.83 0.03 75)`, faint guilloche. The paper does not switch with the theme. The whole passport takes one `shadow-rest`.
- **Don't:** Use the die as a heading style, a card kicker, or a nav treatment. Don't add a script face to make it feel more handmade.

### Atlas

- **Role:** Wayfinding. Country hubs, region hubs, and itinerary routes. A reader should be able to find the place.
- **Drawing:** Traced country edge, a warm glaze on the subject country, neighbours sunk under a wash, route as a single stroke, pins in the chapter color. Natural Earth shapes for itinerary maps; Voyager tiles where a street-level basemap is the point.
- **Ground:** `oklch(0.97 0.007 95)` on the paper theme, `oklch(0.21 0.013 55)` on film. Pins brighten on the night basemap so they hold.
- **Frame:** `shadow-rest` on the map frame. A map inside a card does not take a second shadow. Full-bleed route figures skip the extra chrome.
- **Don't:** Restyle the atlas as a hand-lettered illustration or a wobbly sketch coastline. The drawing is the border and the route, in the same ink family as that country's stamp.

### Kicker Badge (`.stamp-badge`)

- **Role:** The one badge that sits directly on photography — hero kickers, card type labels, explore region jumps.
- **Frosted default:** `oklch(0.22 0.016 55 / 0.42)` film tint, `backdrop-filter: blur(12px)`, ink `oklch(0.98 0.008 75)`, `2px` radius, `0.35rem 0.55rem` padding, `max-width: min(100%, 22rem)`. The blur is the sanctioned exception in The One Blur Rule: it buys legibility over bright or busy photos while the picture still reads through. Card type labels and photo-grid stamps stay frosted.
- **Accent variant:** `.stamp-badge--accent` fills with `--color-accent` (saffron on dark, terracotta on light) and `--color-on-accent` ink, and sets `backdrop-filter: none`. **Every full-bleed hero kicker uses this variant** — the opaque chip is the one hard colour signal above the title, and inside an `.accent-scope` hero it carries the regional chapter colour.
- **Interactive:** `a.stamp-badge:hover` fades to `opacity: 0.88` over `--duration-ui`.
- **Don't:** stack blurred badges, blur anything larger than a label, or reach for this treatment on neutral UI where `.micro` belongs.

### Filter Pills (Journal tabs)

- **Shape:** Fully rounded (`rounded-full`), `px-3 py-1.5`.
- **Inactive:** Transparent bg, `border-line`, `ink-dim` text.
- **Active:** `surface-raised` bg, `border-line-strong`, `ink` text.
- **Role:** `tablist` / `tab` / `tabpanel` for journal type filters.

### Photo Cards (`.article-card`, country cards)

- **Signature component.** Full-bleed image, film-frame corners (`2px`), deep bottom scrim + regional tint wash.
- **Accent tick:** Short solid bar (~3rem × 1–4px) in regional accent above the title block.
- **Kicker:** `.stamp` / `.stamp-badge` top-left over the scrim.
- **Enter:** `.motion-reveal-media` on the card (or list item for country/itinerary tiles).
- **Hover:** `.motion-hover-media` on the **cover shell** (`--motion-photo-scale` 1.04, `--duration-media` 700ms). Not on the `.cover-image` img.
- **Layout:** `RhythmGrid`, everywhere articles are listed. The number of cards picks the desktop layout: one or two take half the width each; three share one row split 4:3:3, with the first card leading (Journal sections, Continue reading); four or more use three columns repeating 2-1 / 1-1-1 / 1-2 / 1-1-1, and the last rows adjust so none is part-empty. Every row has the same height (34% of the grid width). Never go to four columns: titles get crowded. Below 1024px every card is 4:3, in two equal columns down to 640px and one below that, with a shorter fade. No card spans both columns, so an odd last card leaves the cell beside it empty.
- **Swipe rows (phones):** Below 640px, short rows of cards use `.card-row`: one sideways-scrolling row with the next card peeking in, instead of a stack. Used for the Journal sections, Continue reading, country highlights, a country's articles (when there is more than one) and the When page regions. Long or filterable lists still stack.
- **Home tiles (all sizes):** Regions and featured destinations use `.tile-row`: always one row. The three journal cards on the About page use it too. The four cards share the width while each has at least `17.25rem` (`16.875rem` on phones), enough for a two-line tagline, and the row scrolls below that. Keep taglines to about 55 characters, 60 at most. Recent journal notes and the region guides use the same row for their smaller articles below 1024px, where they no longer fit beside the featured card.

### Region Strip (home)

- **Drenched tiles:** `aspect-4/5` panels in regional accent + derived ink text.
- **Watermark:** Giant chapter number (`01`–`04`) at low opacity.
- **Type:** Uppercase condensed region name; Nunito tagline.
- **Enter:** `.motion-reveal-media` on the row, not the items, because the row is a scroller.
- **Hover:** `.motion-hover-lift-strong` (`--motion-lift-strong` 1rem) + `.motion-hover-chevron`; pointer-fine only.

### Heroes (home + article + explore + region)

- **Layout:** Full-bleed, `min-h-svh` / max viewport; `.motion-parallax` on the image layer (±8% + scale 1.08).
- **Title block:** Bottom-left aligned; stamp/kicker `animate-cinema-fade`, title `animate-cinema-rise`, summary `animate-cinema-fade motion-stagger` (120ms).
- **Overlay:** Gradient veil (deep bottom, light top), not a flat heavy dimmer.
- **Routes:** Astro `ClientRouter` with shared `transition:name` on heroes; root view-transition crossfade uses `--duration-chrome` + `--ease-cinema-slow`.

### Motion roles (system)

| Role            | Class                                  | When                                  |
| --------------- | -------------------------------------- | ------------------------------------- |
| Content reveal  | `.motion-reveal` (alias `.reveal`)     | Prose, sections                       |
| Media reveal    | `.motion-reveal-media`                 | Cards, region tiles, spotlight photos |
| Parallax        | `.motion-parallax` (alias `.parallax`) | One hero image layer per page         |
| Photo hover     | `.motion-hover-media`                  | Cover shell inside `.group`           |
| Tile lift       | `.motion-hover-lift` / `-strong`       | Bordered cards vs drenched tiles      |
| Enter / stagger | `animate-cinema-*`, `.motion-stagger`  | Hero title stacks only                |

### Explore region jumps

- **Style:** Drenched regional `.stamp-badge--accent` chips scoped by `.accent-scope`; opaque fill, no blur.
- **Section heads:** Uppercase condensed region name in regional color; Nunito tagline.

### Prose (`.prose-body`)

- **Headings:** Big Shoulders, mixed case. Body, quotes, and captions stay Nunito.
- **Links:** Saffron underline via `background-image` (3px).
- **Blockquotes:** Sans italic, opening quote in saffron, no side-stripe border.
- **Figures:** Slight radius (`6px`) and `shadow-rest` on the photo only. The caption sits outside the shadow. Paired figures shadow each photo, not the pair.
- **Info callouts:** `.tip` / `.warning` with tinted backgrounds and SVG mask icons.

### Surface Cards

- **Shape:** `rounded-sm` (4px), full border `border-line`.
- **Background:** `surface-2`; `shadow-rest` on the frame.

## 6. Do's and Don'ts

Concrete guardrails derived from `apps/en/PRODUCT.md` and the implemented Kodachrome Expedition system.

### Do:

- **Do** let photography occupy the hero: full-bleed images with gradient read layers, not colored placeholder blocks.
- **Do** use Big Shoulders uppercase only for the homepage brand title and region names; keep section headings, countries, and story titles mixed case.
- **Do** assign regional color on explore surfaces, home chapter tiles, and card accent washes; keep the chrome accent — Saffron Gold (`oklch(0.88 0.2 86)`) on dark, Terracotta (`oklch(0.74 0.18 35)`) on light — for global wayfinding on neutral UI.
- **Do** give every hero kicker the solid `.stamp-badge--accent` fill, and keep the frosted `.stamp-badge` for card and photo-grid labels.
- **Do** use OKLCH tokens from `apps/en/src/styles/app.css`; tint every neutral toward warm film hue ~55–75.
- **Do** honor `prefers-reduced-motion` via the role-based block: no parallax/hover travel; reveals and hero enters collapse to a short fade; keep cover/LQIP and chrome opacity transitions.
- **Do** use motion tokens and role classes from `app.css`; put photo hover on the cover shell, not the fading img.
- **Do** cap prose at 68ch; use micro-label style only for metadata.
- **Do** keep the passport and the atlas as printed inserts: regional ink, one contact shadow on the frame, typeset page around them.
- **Do** use `PassportStamp` for a visit, and `.stamp` / `.stamp-badge` for metadata. They are different objects.
- **Do** write descriptive alt text on informative travel photography.

### Don't:

- **Don't** use generic AI travel-blog templates: identical card grids, frosted-glass nav or panels, stock-placeholder heroes, interchangeable Fraunces-and-gradient aesthetics. `.stamp-badge` is the only blurred surface in the system.
- **Don't** repoint `--color-accent` at jade or cobalt, or revive the pale-lemon hue-98 accent; EN chrome is saffron on dark and terracotta on light.
- **Don't** bring back soft Fraunces editorial display; that voice was retired for Kodachrome Expedition.
- **Don't** use side-stripe borders (`border-left` / `border-right` > 1px) on cards, TOC items, or callouts. Use spacing, weight, short accent ticks, or full borders instead.
- **Don't** treat this journal and the Romanian hiking sister site as one visual product.
- **Don't** use brochure tourism patterns: superlatives, "hidden gem" filler layouts, author-less destination marketing.
- **Don't** add influencer patterns: engagement metric heroes, modal newsletter popups, engagement bait blocks.
- **Don't** do magazine cosplay without photography: oversized display type and drop caps where images should lead.
- **Don't** force uppercase on long story titles; poster case is for place and section signals.
- **Don't** use `#000`, `#fff`, gradient text (`background-clip: text`), bounce/elastic easing, or layout-property animation.
- **Don't** invent ad hoc hover scales or durations (no `scale-[1.03]` / `duration-500` one-offs); use `--motion-photo-scale` and the duration ladder.
- **Don't** wrap chrome (e.g. MetaBar) in scroll reveals; reserve `.motion-reveal*` for content and media that earn attention.
- **Don't** nest cards. One surface level per grouping.
- **Don't** revive `/ro` subpath links; the sister site is a separate origin.
- **Don't** add a handwritten or script typeface. The handmade signal is the passport die's ink and tilt.
- **Don't** turn the atlas into a sketch map. Coastlines, borders, and routes stay cartographic.
- **Don't** drop the contact shadow from cards, maps, photos, or the passport, and don't thicken it into a floating stack.
- **Don't** call micro labels and passport dies by the same name in new UI. Labels are metadata. Dies are visits.
