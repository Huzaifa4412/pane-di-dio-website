# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page animated marketing site for **Panetteria Pane di Dio**, a bakery / espresso bar in Milan (Via Valle Isorno, 8). All copy is Italian (`lang="it"`). The full client brief — brand, intended palette, SEO plan, and a list of items still to confirm with the client — lives in `docs/panetteria-pane-di-dio-client-brief.md` and is the source of truth for requirements.

## Commands

The project uses Vite. A `bun.lock` is committed, so **Bun is the preferred package manager** (`bun install`, `bun run …`), but the npm scripts work identically.

```bash
bun run dev       # start dev server
bun run build     # production build → dist/
bun run preview   # preview the production build
```

There is **no test runner and no linter configured**. Don't assume `npm test` / lint commands exist.

## Architecture

This is a **framework-less Vite vanilla-JS app**, not React/Next.js (the brief *recommends* React, but the implementation chose plain JS). Understanding it requires reading these together:

- **`index.html`** — bare shell: a `#app` mount point and `/src/main.js` entry. Title, meta description, and `theme-color` are set here (the SEO-relevant metadata lives here, not in JS).
- **`src/main.js`** — the whole site. The page is authored as **one large HTML template literal** injected into `#app` via `innerHTML`. Brand/contact constants (`mapsUrl`, `instagramUrl`, the `photos` map, and the `menu` array) are declared at the top of this file — edit content/links there, not by hunting through the markup.
- **`src/style.css`** — all styling. Imports Tailwind v4 (`@import "tailwindcss"`) and Google Fonts (Bodoni Moda display, Plus Jakarta Sans body). Design tokens are CSS custom properties in `:root` (`--stage`, `--cream`, `--bread`, `--gold`, `--sage`, `--clay`, `--display`, `--body`, …). **Prefer extending these tokens over adding ad-hoc hex values or Tailwind utilities** — the design is a hand-tuned dark "stage" theme, not utility-class-driven.

### Motion system

GSAP + ScrollTrigger + Lenis smooth-scroll are all wired in `src/main.js`. Everything motion-related is **guarded by `prefers-reduced-motion`**: if the user prefers reduced motion, the loader is removed and the entire Lenis/GSAP block is skipped. When adding animations, place them inside the `if (!reduceMotion)` block and keep content visible/usable without JS. ScrollTrigger pin/scrub animations compute layout from live DOM measurements, so `ScrollTrigger.refresh()` is called on `window.load` — keep that call if you add measured sections.

`src/counter.js` and `src/assets/*` are leftover Vite starter files and are **not imported by the app**.

## Things that diverge from the brief (intentional or pending)

These are easy to "fix" by accident — check before changing:

- **Theme**: the brief proposes a warm-cream/light palette; the shipped design is a **dark charcoal theme**. This is a deliberate concept choice ("Morning Blessing" reinterpreted), not a bug.
- **Placeholders**: product/atmosphere images are **Unsplash URLs**, not real photos (`images/logo.jpg` is the only real brand asset). Replace before launch — the brief lists the photos needed from the client.
- **Hardcoded reputation**: the hero shows a count-up to `5.0 / "8 recensioni"`. This data is unverified — the brief flags it as needing live Google confirmation. Don't treat it as authoritative.

## Open client questions (before launch)

Per the brief, these are unresolved and will produce placeholder/missing content until the client answers: opening hours, phone/WhatsApp number, Italian-only vs bilingual copy, whether reviews may be quoted, the higher-res logo, and the product/menu list to feature.

## Git

Conventional Commits style is used (e.g. `feat: …`). The working default branch is `master`.
