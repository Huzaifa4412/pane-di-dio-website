# AGENTS.md

## Commands

```bash
bun install          # preferred — bun.lock is committed
bun run dev          # Vite dev server
bun run build        # production build → dist/
bun run preview      # preview prod build
```

**No test runner, no linter, no typecheck.** Do not assume they exist.

## Architecture

Single-file vanilla Vite app. No framework. Everything lives in `src/main.js` (776 lines) — the entire page is one HTML template literal injected via `innerHTML`. Edit content/links/constants at the top of that file, not by hunting through markup.

- `index.html` — bare shell with `#app` mount, `<meta>` tags, and `theme-color`.
- `src/main.js` — all JS, GSAP animations, content data (`menu`, `ritual`, `gallery`, `numeri` arrays, `photos` map, `mapsUrl`, `instagramUrl`).
- `src/style.css` — Tailwind v4 import + all custom styles. Google Fonts: Bodoni Moda (display) + Plus Jakarta Sans (body).

## CSS Design Tokens

The theme is a **warm two-tone editorial** (light `--paper` / dark `--espresso`), not a dark utility-class theme. Token names in `:root` of `src/style.css`:

- **Surfaces light:** `--paper`, `--paper-2`, `--paper-3`
- **Surfaces dark:** `--espresso`, `--espresso-2`, `--espresso-3`
- **Text on light:** `--ink`, `--ink-2`, `--ink-soft`
- **Text on dark:** `--cream`, `--cream-soft`, `--cream-faint`
- **Accents:** `--crust`, `--crust-bright`, `--ember`, `--olive`
- **Fonts:** `--font-display`, `--font-body`

**Extend these tokens.** Do not add ad-hoc hex values or rely on Tailwind utility colors — the design is hand-tuned.

## Motion

GSAP + ScrollTrigger + Lenis smooth-scroll, all in `src/main.js`.

- **`prefers-reduced-motion`** guard: if matched, loader is removed and all motion is skipped entirely.
- **`?static` query param** (`staticMode`): same as reduced-motion but triggered by URL. Adds `.static` to `<html>`.
- **Error fallback**: if `setupMotion()` throws, it falls back to static mode, removes loader, and unhides all animated elements.
- Always keep content visible/usable without JS.
- `ScrollTrigger.refresh()` on `window.load` — keep it if you add measured sections.

## Gotchas

- `src/counter.js` and `src/assets/*` are **leftover Vite starters** — not imported. Ignore them.
- `CLAUDE.md` in this repo lists wrong CSS token names (`--stage`, `--bread`, `--gold`, etc.) — trust this file and the actual CSS over those references.
- Product/atmosphere images are **Unsplash placeholders** — only `images/logo.jpg` is a real brand asset.
- The hero "5.0 / 8 recensioni" count-up is **unverified data** — not sourced from live Google.
- `numeri[0]` and `numeri[2]` both reference review counts — update both if changing reputation display.

## Content Source of Truth

Client brief: `docs/panetteria-pane-di-dio-client-brief.md`. All copy is Italian (`lang="it"`). Unresolved client questions (opening hours, phone, bilingual copy, etc.) remain placeholders.

## Git

Conventional Commits (`feat: …`). Default branch: `master`.
