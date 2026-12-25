# Project context — 12 design concepts

Source of truth for project intent and psychologist-provided content: existing Notion project pages:
- Main project page: https://app.notion.com/p/43f89dc36bd1816092faf84d0faf5f8f
- Working history, decisions, original copy and design levels: https://app.notion.com/p/44189dc36bd1818e9001dc59b28375a8

## 12 concepts and complexity

Three directions × four complexity levels:
- M1–M4: Minimalism.
- B1–B4: Brutalism.
- L1–L4: Lost Places.

1. Level 1: maximum minimalism, few elements, only necessary original psychologist copy.
2. Level 2: minimalism plus carefully selected imagery and user-adjustable image/geography/theme settings where relevant.
3. Level 3: spatial composition, geometry, stronger visual structure and layered imagery.
4. Level 4: advanced minimalism with sophisticated interactions, transitions, floating/disappearing elements and restrained lightweight 3D. M4 is the first implementation of this fourth level.

Each concept must have a distinct composition and visual identity. Theme changes alone do not create a new concept. Work on one concept at a time. M1, M2 and M3 are not to be redesigned during the current M4 task. The only M3 change allowed in this task is a small navigation link to M4, as explicitly requested.

## M4 direction

Working direction: White Spatial Minimalism.
- White / warm-white base.
- Oversized editorial typography and substantial whitespace.
- Small but genuine 3D sculpture / geometric models, not heavy 3D.
- Floating motion, restrained orbiting, fade/appear transitions and scroll reveals.
- Color theme switcher included immediately; colors are a user setting, not the concept itself.
- Reduced-motion fallback and graceful static fallback if WebGL or the Three.js CDN is unavailable.
- Mobile-first, low-power rendering and capped pixel ratio.

## Content rules

Use the psychologist's original German copy from the Notion content passport and original answers. Do not invent promotional slogans, qualifications, outcomes, prices, dates or availability. Any Russian translation is editorial and must not be presented as the psychologist's original wording.

Group facts recorded in Notion:
- Separate Russian-language and German-language groups.
- Adults 18+.
- 3–9 participants; around 5 is an expectation, not a guarantee.
- Preliminary individual meeting(s).
- Groups start when sufficient participants have joined; tentative 2027 dates are not confirmed.
- Email: praxis-drunk@proton.me.
- Phone: 0157 362 362 59; phone availability Monday 12:00–13:40.
- “Alle Kassen und privat” is the psychologist's supplied wording; do not extend it into unsupported coverage guarantees.
- No online booking.
- No FAQ.
- Do not use reference images as production assets without explicit permission.

## GitHub architecture

- Work branch: `design/12-sites-gallery`.
- Published files are under `public/`.
- Site paths: `public/sites/m1/`, `public/sites/m2/`, etc.
- Gallery entry: `public/index.html`.
- M3 source was previously maintained on `design/m3-art-space`; copy it unchanged except for the requested M4 navigation link, including required local assets.
- GitHub Pages workflow on `main` must deploy `public/` from `design/12-sites-gallery` after the branch contains the current M1/M2 and M3/M4 pages.

## Acceptance

A commit is not acceptance. A successful Pages run is not visual acceptance. Check real browser rendering at mobile and desktop, theme switching, M3↔M4 navigation, reduced motion, 3D fallback, content and console errors. M4 remains unaccepted until the owner reviews the live result.


## Current M4 implementation — 2026-12-25

- Working branch: `design/12-sites-gallery`.
- M4 page: `public/sites/m4/index.html`.
- Gallery: `public/index.html`.
- M3 page copied into this branch from `design/m3-art-space` with only the requested M4 navigation link added: `public/sites/m3/index.html`.
- M3 local image asset copied unchanged: `public/sites/m3/assets/therapy-room-front-v2.webp`.
- M4 concept: **White Spatial Minimalism**, Level 4. Oversized type, white spatial composition, a restrained Three.js sculpture (icosahedron, torus forms and knot), floating rotation, reveal transitions, four theme options and DE/RU switch.
- Reduced-motion disables the Three.js animation and CSS motion; a CSS sculpture remains as a fallback if the Three.js module cannot load.
- Original German group-therapy text and the psychologist's individual-conversation text are included. Russian strings are editorial translations, not approved original copy.
- The separate suitability phrase uses the psychologist's supplied wording; an assistant-written explanatory sentence was removed.
- Pages workflow on `main` now checks out `design/12-sites-gallery` and publishes its `public/` directory.
- Workflow run #58 completed successfully; run #59 was triggered after the final copy correction and was queued at the time of this record.
- **Acceptance:** not accepted. No actual browser/mobile visual QA has yet been performed. The user must review the live result.
