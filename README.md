# Gasp Component Library

React + TypeScript + Tailwind component library and app, built primarily
from the Figma file
[Gasp practice web](https://www.figma.com/design/7xGnRzYlDuKHZSFGX5CPu2/Gasp-practice-web?node-id=3-2578)
(nodes `3:2578` / `23:2985`, "Desktop / practice to take"), plus one
screen (`TestResults`) built from a provided mockup screenshot rather
than a Figma node — see that screen's doc comment for what's
Figma-confirmed vs. not.

## Stack

- React 18 + TypeScript
- React Router (`react-router-dom`) for real page navigation
- Tailwind CSS (design tokens as CSS variables, see `src/styles/tokens.css`)
- Radix UI primitives (`@radix-ui/react-tabs`, `@radix-ui/react-accordion`, `@radix-ui/react-slot`, `@radix-ui/react-dropdown-menu`)
- `recharts` for the skill-progress chart
- `class-variance-authority` for variant APIs (shadcn/ui convention)
- `lucide-react` for iconography

## Setup

```bash
npm install
npm run dev      # http://localhost:5173 — component gallery
npm run build    # type-check + production build
```

> This environment's sandbox couldn't reach the npm registry, so
> dependencies were **not** installed or type-checked here — please run
> `npm install` and `npm run build` locally to verify before shipping.

## Structure

```
src/
  components/ui/
    button.tsx              Button            (Figma: button-default)
    status-tag.tsx          StatusTag         (Figma: status-tag)
    icon-square.tsx         IconSquare        (Figma: icon-square)
    tabs.tsx                Tabs              (Figma: tabs — horizontal + vertical panel-switching)
    practice-card.tsx       PracticeCard      (Figma: Card) — hover scale/shadow/glow + text overlay
    accordion.tsx           Accordion         (Figma: "Result accordion" header)
    hero-card.tsx           HeroCard          (Figma: "Full practice test" / "Practice by skill" cards)
    nav-bar.tsx             NavBar            (Figma: Main navigation [Logged in])
    site-footer.tsx         SiteFooter        (Figma: Footer)
    sidebar-nav.tsx         SidebarNav        (real react-router navigation, not Figma-sourced)
    table.tsx               Table + friends   (mockup-derived, not Figma-sourced)
    completion-badge.tsx    CompletionBadge   (mockup-derived, not Figma-sourced)
    section-panel.tsx       SectionPanel      (mockup-derived, not Figma-sourced)
    skill-history-list.tsx  SkillHistoryList  (not Figma-sourced)
    index.ts                barrel export
  components/illustrations/ 14 real exported Pearson SVG illustrations
                             (2 hero cards + 12 practice cards), inlined as
                             components
  screens/
    PracticeToTake.tsx      Full screen composition (Figma node 3:2578 / 23:2985)
    TestResults.tsx         Full screen composition (from a provided mockup)
  lib/utils.ts             cn() class-merge helper
  styles/tokens.css        design tokens (colors, radii, spacing, type)
  App.tsx                  routes (see Routing below) + a dev-only link to the gallery
  ComponentGallery.tsx     component gallery (variants in isolation)
```

## Routing

`npm run dev` opens the app at real routes (via `react-router-dom`):

```
/            → PracticeToTake
/results     → TestResults
/prep        → PrepMaterial
/components  → ComponentGallery (dev-only convenience, not part of the real nav)
```

The floating sidebar on all three pages (`<SidebarNav>`) navigates between
them for real — it's not a local tab switch.

## Design tokens

`src/styles/tokens.css` mirrors the Figma variable structure
(`color/fill/...`, `radius/container/...`, `space/inset-padding/...`, etc.)
as CSS custom properties, wired into `tailwind.config.ts` under semantic
names, e.g.:

```
bg-fill-interactive-button-primary-default
text-text-secondary
rounded-interactive-circular
p-inset-container-md
```

Every token is commented as **[CONFIRMED]** (read directly from an
inspected Figma node) or **[INFERRED]** (not present in the nodes we could
inspect; filled in with a reasonable placeholder). Search `tokens.css` and
the component files for `[INFERRED]` before shipping to design review —
these are the values most likely to need a follow-up Figma inspection
(e.g. button `secondary`/`tertiary` fills, `status-tag` non-info tones,
disabled states, button `sm`/`lg` sizing).

## Components

| Component         | Source                             | Confirmed variants                          | Notes |
|--------------------|-------------------------------------|----------------------------------------------|-------|
| `Button`           | Figma 3:3826, 3:4201                | type=primary/secondary confirmed, size=md, icon=none, state=default | tertiary type, sm/lg sizes, disabled/loading are [INFERRED] |
| `StatusTag`         | Figma 3:3813                       | tone="info" ("Realistic")                    | neutral/success/warning/error tones [INFERRED] |
| `IconSquare`        | Figma 3:5447                       | size=md (48px)                                | sm/lg sizes [INFERRED] |
| `Tabs`              | Figma 3:5459 (horizontal), 3:3919 (vertical) | both orientations, active/inactive states | for same-page panel switching only — see `SidebarNav` for page navigation |
| `PracticeCard`      | Figma 3:5461                       | full layout (image, title, meta row)          | hover scale/shadow/inner-glow + text overlay added by request, not Figma |
| `Accordion`         | Figma 3:5445 (header only)         | header chrome (icon, title, chevron)          | collapsed summary row (Frame 71490) intentionally omitted — screen-specific |
| `HeroCard`          | Figma 3:3810, 3:4188                | full layout, both CTA button variants          | badge position moved to top-right (8px margin) by request |
| `NavBar`            | Figma 3:2580                       | logo (real SVG), nav links, account control    | language/cart controls omitted (opacity:0 in source) |
| `SiteFooter`        | Figma 4:6496                       | link column, legal row, copyright              | — |
| `SidebarNav`        | not Figma-sourced                  | —                                              | real react-router navigation between screens |
| `Table` + friends   | mockup-derived                     | —                                              | generic shadcn-style primitives |
| `CompletionBadge`   | mockup-derived                     | —                                              | outlined status pill (completed/in-progress/failed) |
| `SectionPanel`      | mockup-derived                     | —                                              | static icon+title header, non-collapsible sibling of `Accordion` |
| `SkillHistoryList`  | not Figma-sourced                  | —                                              | name + feedback-tag rows for the Skills practice tab |
| `PeriodSelect`      | mockup-derived                     | —                                              | Weekly/Monthly/Overall pill dropdown, from the "Class attendance" chart mockup |
| `SkillProgressChart`| mockup-derived                     | —                                              | 4-skill area chart (recharts); re-animates on period change via remount |
| `SkillTag`          | reference image                    | —                                              | brand-colored pastel pill per skill, shares palette with `SkillProgressChart` |
| `VideoThumbnailCard`| mockup-derived                     | —                                              | thumbnail image linking to the real YouTube video, or a teal placeholder if `youtubeId` omitted |
| `PageBackgroundBand`| mockup-derived                     | —                                              | decorative wave background band, used at the top of all three screens |
| `HelperBanner`      | mockup-derived                     | —                                              | floating bottom-right tip banner, pulsing icon, synthesized chime on appear |

Brand color and typeface were overridden from Figma's confirmed values by
request (`#a80087` → `#512eab`; Open Sans → Plus Jakarta Sans) — see the
note at the top of `tokens.css`.

## Screens

- **`PracticeToTake.tsx`** — Figma node 3:2578 / 23:2985. All 14
  illustrations (2 hero + 12 practice cards) are the real exported Pearson
  SVGs. Only the grid cards' duration text is a plausible placeholder
  beyond the first card, which was directly inspected in Figma.
- **`TestResults.tsx`** — built from a provided mockup screenshot, not a
  Figma node. The "Skills practice" tab's list is example data (no real
  attempt-history source exists yet).
- **`PrepMaterial.tsx`** — built from a provided mockup. Reuses `Accordion`
  (already built for PracticeToTake) rather than introducing a new
  collapsible pattern. Videos are real YouTube embeds, "Test format" uses
  a real provided screenshot, and both CTAs link to their real
  destinations (see the file's own doc comment for the exact URLs).

## Next steps

- Confirm the remaining [INFERRED] tokens against Figma (button
  `tertiary` type, `sm`/`lg` sizes, `status-tag` non-info tones, disabled
  states) and swap them into `tokens.css` / the relevant `cva` variant
  maps.
- Wire `SkillHistoryList` and the results table up to real data once an
  API/backend exists.
- Build the "Prep material" screen and give it a route so that sidebar
  item stops being disabled.
