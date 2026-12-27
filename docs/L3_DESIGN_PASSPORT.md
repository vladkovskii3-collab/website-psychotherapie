# L3 — THE PASSAGE / DER ÜBERGANG

**ID:** PSY-2026-12-27-L3-001  
**Status:** Implemented in source; awaiting deployment and visual acceptance  
**Date:** 2026-12-27 (Europe/Berlin)

## Concept statement

L3 is a single architectural passage: one photograph carries the visual identity, while the actual practice information follows in a small, calm editorial sequence. The visitor is not asked to browse rooms or locations. The composition moves from image to meaning, participation facts, and contact.

## Difference from earlier Lost Places concepts

- **L1 — Field Archive:** location-led photographic archive with multiple places and image sequences.
- **L2 — The Lost Threshold:** five-room navigation with a left rail, room switching, and changing room information.
- **L3 — The Passage:** one continuous hero photograph; no room switcher, no gallery, no left rail, no place selector. Minimal therapist/group information follows below the image.

L3 must not become a recolored L1 or a reduced L2.

## Composition

1. Compact header with practice name, twelve shared theme swatches, and DE/RU toggle.
2. Compact concept directory with L3 active and an “Alle Konzepte” link.
3. One full-width, high-impact architectural image. Title and practice identity sit over a restrained lower gradient; no text card or floating panel.
4. Short group-therapy statement and therapist identity on a calm surface.
5. Four compact participation facts: adults 18+, 3–9 participants, separate German/Russian groups, individual preliminary meeting.
6. Contact details and telephone availability.
7. Photo credit and license are visible in the hero caption.

## Visual system

- Editorial / architectural, not grunge or generic dark template.
- Image does the visual work. No decorative cracks, artificial dust, filters, parallax, 3D, or unnecessary animation.
- Type: Instrument Serif for expressive headings, DM Sans for readable copy, DM Mono for technical captions.
- Palette: reuse the project's twelve shared themes exactly: Opaline, Sage, Night Teal, Wine, Blue, Clay, Concrete, Steel, Pure White, Pure Black, Graphite, Forest.
- Default theme: Clay. This keeps the page warm while remaining distinct from L1/L2 defaults.
- The image itself is unfiltered. Responsive object-fit crops are layout behavior only; source image is not edited.

## Content rules

- German is the primary language; Russian is a concise translation.
- Use only confirmed facts from the practice project.
- The group statement is the short psychologist-authored text already present in the approved group section.
- Do not invent dates, fees, outcomes, location history, opening times, or qualifications.
- The architectural image is illustrative and explicitly not a photograph of the psychologist's practice rooms.

## Image source

- File: **Budapest, Lipótmező, OPNI, 21.jpg**
- Author: **Random photos 1989**
- Original dimensions: **4096 × 3072**
- License: **Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)**
- File page: https://commons.wikimedia.org/wiki/File:Budapest,_Lipótmező,_OPNI,_21.jpg
- Original download route: Wikimedia Commons `Special:FilePath` using the exact filename; the Pages workflow resolves the original upload and stores the unmodified JPEG locally. The `upload.wikimedia.org` hash path is not hardcoded.
- Attribution and license are visible beside the hero image. The source is not presented as the practice's actual premises.

The owner's upload 11983.jpg informed the warm, repeated-doorway mood only. It is not copied into production.

## Responsive behavior

- Desktop: full-width landscape crop, high image occupancy, title low on the image; editorial sections use a restrained two-column grid.
- Mobile: image remains dominant at approximately three quarters of the first viewport; title scales down; facts become a 2×2 grid; contact details stack vertically.
- Avoid horizontal overflow; theme swatches remain horizontally scrollable if needed.
- Keyboard focus is visible; language and theme controls are buttons; reduced-motion preference is respected.

## Acceptance checks

- [ ] Exactly one image element is present in the L3 page.
- [ ] No room selector or photo gallery exists.
- [ ] All twelve theme buttons have matching CSS tokens and working pressed states.
- [ ] DE/RU toggle translates every visible content label and the image alt text.
- [ ] L1/L2 and all M/B concept pages remain unchanged.
- [ ] Catalogue L3 item links to the live L3 page.
- [ ] HTML and inline JavaScript syntax pass.
- [ ] Pages artifact includes L3 and the catalog route.
- [ ] Mobile and desktop browser rendering are visually inspected before acceptance.

