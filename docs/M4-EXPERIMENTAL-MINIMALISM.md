# M4 — Experimental Minimalism

Date: 2026-12-25

## Direction

M4 is a separate concept, not an extension of M3.

The reference defines the direction:
- more complex editorial composition and deliberate layering;
- oversized typography as a structural element;
- geometric constructions and asymmetry;
- architectural photography, light, texture and material contrast;
- no heavy 3D effects.

## Visual system

- Canvas: warm mineral off-white.
- Primary ink: near-black graphite.
- Main accent: architectural cobalt blue.
- Secondary accent: warm signal orange.
- Display type: Space Grotesk; body type: DM Sans.
- Composition: asymmetrical two-column hero, offset image frame, oversized index number, layered statement panel, full-width participation band and dark contact panel.
- Motion: limited to small hover feedback; reduced-motion preference is respected.

## Content constraints

The German and Russian copy reuses the factual practice and group-therapy information already present in M1. It does not add qualifications, services, dates, locations, testimonials or clinical promises. Planned group formats remain described as planned; no start date is implied.

## Implementation

- Page: `public/sites/m4/index.html`
- Catalog: `public/index.html`
- Branch: `design/m4-experimental-minimalism`
- Base: `design/12-sites-gallery`
- M4 is linked from the design catalog on this branch only.

## Verification

- JavaScript syntax parsed successfully.
- IDs are unique.
- DE/RU language switch markup is present.
- Image has alt text and explicit dimensions.
- Responsive breakpoints for tablet/mobile and narrow phones are present.
- `prefers-reduced-motion` is respected.
- No `transition: all` pattern detected.

Not yet verified:
- live browser rendering and image loading;
- visual QA on Android and desktop;
- keyboard-only and screen-reader testing;
- contrast measurements against WCAG 2.2 AA;
- GitHub Pages deployment.

Do not describe the concept as published until deployment is confirmed.
