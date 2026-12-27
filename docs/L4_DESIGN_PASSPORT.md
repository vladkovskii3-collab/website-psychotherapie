# L4 — STRATA / Layered Architecture Study

**ID:** PSY-2026-12-27-L4-001  
**Status:** First implementation committed; static/browser QA and deployment pending  
**Date:** 2026-12-27 (Europe/Berlin)

## Concept statement

L4 treats abandoned architecture as a layered record rather than a location tour or a cinematic corridor. The central interaction is an architectural survey instrument: the visitor can inspect the same abstract ruin as a section, floor plan, or elevation, then reveal structural, erosion/trace, and regrowth layers under different light conditions.

The visual metaphor connects to psychotherapy without claiming that the building is real or that it documents a specific history: different layers can be seen from different perspectives.

## Difference from L1–L3

- **L1 — Field Archive:** photo-led archive of several locations and photographic sequences.
- **L2 — The Lost Threshold:** five-room navigation with a left rail, room switching, and a photographic room stage.
- **L3 — The Passage:** single continuous hero photograph and concise editorial flow; no gallery or room selector.
- **L4 — STRATA:** technical editorial atlas with original vector architecture, orthographic view switching, independently toggled layers, lighting presets, and an overlay reveal slider. It does not use a building-photo hero, room navigation, or a 3D object.

## Interaction model

1. **View:** section A–A / floor plan / elevation.
2. **Layers:** structure / traces / regrowth; independently enabled.
3. **Light:** north / side / dusk.
4. **Analysis overlay:** 0–100% slider reveals a technical grid/analysis layer.
5. **Theme:** the shared 12 project palettes.
6. **Language:** native DE/RU toggle.

Controls are buttons/range input with pressed state and labels. Reduced-motion disables transitions and smooth scrolling.

## Visual system

- Warm archival paper, survey-grid lines, architectural ink, muted blueprint blue, oxidized-rust accent.
- Newsreader display serif, DM Sans body, DM Mono technical labels.
- Large editorial heading, asymmetric split hero, framed survey instrument, technical captions, restrained contact panel.
- No Three.js/WebGL and no external imagery. The architectural drawing is an original abstract SVG diagram, not a depiction of a real building and not a historical survey.
- Mobile switches to a stacked layout; controls wrap without relying on hover.

## Content rules

- Use confirmed practice facts only.
- German primary; Russian translation.
- Adults 18+, groups of 3–9, separate DE/RU groups, personal preliminary meeting.
- Contact: praxis-drunk@proton.me; 0157 362 362 59; phone availability Monday 12:00–13:40; Mainz; Alle Kassen und privat.
- Do not invent dates, address, opening hours, treatment guarantees, client stories, or building history.

## Files and scope

- New: `public/sites/l4/index.html`
- Updated: `public/index.html` to activate L4 in the 12-concept catalog.
- Documentation: this passport, `docs/PROJECT_CONTEXT.md`, `docs/ACTIVITY_LOG.md`.
- M1–M4, B1–B4, L1–L3 are not modified.

## Acceptance checks

- [ ] HTML parser and inline JavaScript syntax.
- [ ] All three views switch correctly.
- [ ] All three layer toggles work independently and initialize correctly.
- [ ] Light presets and overlay slider update the illustration.
- [ ] 12 theme controls and DE/RU work.
- [ ] Keyboard focus, touch targets, and reduced-motion behavior.
- [ ] No horizontal overflow at mobile and desktop widths.
- [ ] GitHub Pages artifact contains L4 and catalog link.
- [ ] Real Android and desktop visual review before final acceptance.
