# L4 — AFTERIMAGE / Interactive Darkroom

**ID:** PSY-2026-12-27-L4-002  
**Status:** Published after owner feedback revision; GitHub Actions and artifact checks passed; owner Android visual acceptance pending  
**Date:** 2026-12-27 (Europe/Berlin)

## Concept statement

L4 becomes an interactive photographic darkroom rather than an architectural drawing or another photo-led landing page. The visitor handles a set of six independent photographic plates as if working at a light table: select a frame from a perforated film rail, develop its exposure, switch between colour and silver-gelatin monochrome, inspect detail through a movable magnifier, open a contact sheet, or view a full-resolution print.

The central idea is that the photograph is both the visual material and the control surface. The interface does not use a conventional category/room selector or a large background-image hero.

## Why it is different from the previous concepts

- **L1 — Field Archive:** atmospheric photo-led composition, location selectors and multi-image location sequences.
- **L2 — The Lost Threshold:** spatial/room navigation with a side rail and full-bleed architectural scene.
- **L3 — The Passage:** one continuous photographic hero/poster and concise editorial flow.
- **L4 — AFTERIMAGE:** a darkroom instrument with a film-frame rail, exposure development, monochrome printing, magnifier inspection and an independently opened contact sheet/full-screen viewer.

The first L4 draft, STRATA, was rejected after the user's mobile review because the SVG views and layers did not produce a convincing abandoned-building experience, some controls were non-functional in practice, and the visual language repeated the technical-grid motif. It is superseded by AFTERIMAGE; do not restore STRATA.

## Visual direction

- Darkroom charcoal, warm photographic paper, sodium safelight orange and restrained cool-grey details.
- Space Grotesk for expressive display and body text; IBM Plex Mono for frame numbers, technical labels and credits.
- A paper-backed photo print in a dark workbench, with a perforated 35mm rail; no architectural grid, no green Minimalism palette, no Brutalist geometry, no floating 3D object.
- Main interactions: six locally stored photographs, real exposure slider, COLOR/SILVER toggle, magnifier mode with position control and pointer tracking, contact-sheet modal, full-screen viewer with previous/next and keyboard arrows.
- Mobile is a deliberately re-composed layout: print first, compact two-column process controls, horizontal scroll-snap film rail, readable photo caption and no clipped page edges.

## Photograph sources and credits

All six selected photos are from Pexels. The official Pexels license permits free use on websites and modification; attribution is not required, but the page retains photographer and source links as a courtesy.
- 01 — Overgrowth, Maurice Sahl: https://www.pexels.com/photo/the-interior-of-an-abandoned-building-14062414/
- 02 — Remains, Wendelin Jacober: https://www.pexels.com/photo/photo-of-abandoned-building-interior-1411408/
- 03 — Stairwell, Jakub Petrušek (Bratislava): https://www.pexels.com/photo/inside-of-an-abandoned-building-7383258/
- 04 — Industrial, Antonio Friedemann (Leipzig): https://www.pexels.com/photo/inside-the-abandoned-building-5747390/
- 05 — Daylight, Max Kladitin (Kyiv): https://www.pexels.com/photo/abandoned-building-in-sunlight-25312094/
- 06 — Silver, İrem Dur: https://www.pexels.com/photo/abandoned-building-interior-with-stairs-34686275/
- License: https://www.pexels.com/license/

Do not invent missing location/date/history for any photograph. The six frames are separate photographic works, not one building and not images of the therapist's real practice premises.

## Reference research (inspiration, not copying)

- NOIR Studio case study: distinct photographic series as sequences, full bleeds and contact sheets rather than a generic image grid. https://logos144000.com/work/noir
- MoMA Object:Photo: photographs treated as material objects with exploration and relational viewing tools. https://www.moma.org/interactives/objectphoto/the_project.html
- Obsidian Urbex portfolio: coherent photo categories and photographer-first presentation; its images are copyrighted and were not reused. https://www.obsidianurbexphotography.com/portfolio/abandoned-places/neglected-elegance/
- Pexels license: https://www.pexels.com/license/

## Confirmed practice content

- Dipl.-Psych. Ekaterina Drunk; Psychologische Psychotherapeutin für tiefenpsychologisch fundierte Psychotherapie.
- Mainz; adults 18+; group size 3–9; separate German and Russian groups; personal preliminary conversation.
- Group therapy copy is retained from approved project content.
- Contact: praxis-drunk@proton.me; 0157 362 362 59; phone availability Monday 12:00–13:40; Alle Kassen und privat.
- No invented street address, session dates, opening hours, guarantees, or services.

## Files and scope

- New/rewritten: `public/sites/l4/index.html`
- New local image assets: `public/assets/l4/01-overgrowth.jpg` through `06-silver.jpg`.
- Updated: `public/index.html` L4 catalog label.
- Updated workflow: fetches and validates the six Pexels JPEGs before Pages artifact upload, then validates L4 markup, controls, translations, image assets and JavaScript syntax.
- M1–M4, B1–B4, L1–L3 are not modified.

## Acceptance checklist

- [ ] Six Pexels JPEGs download as valid files, each over 100 KB and at least 1500 px on the longest side.
- [ ] Main selected photograph updates when each of six film frames is activated.
- [ ] Exposure slider visibly changes brightness/contrast/saturation.
- [ ] COLOR/SILVER toggles monochrome state and accessible pressed state.
- [ ] Magnifier button, pointer movement and accessible position slider work; disabling hides lens.
- [ ] Contact sheet opens, each plate selects the matching image, and dialog closes.
- [ ] Full-screen viewer opens/closes; previous/next buttons and arrow keys change the frame; Escape closes.
- [ ] DE/RU switches all interface and practice copy.
- [ ] Keyboard focus, 44px mobile hit targets, reduced motion and modal focus behavior are checked.
- [ ] No horizontal overflow at 360px, 390px, tablet, laptop and wide desktop.
- [ ] GitHub Pages artifact includes the new image assets and active L4 catalog link.
- [ ] Real Android and desktop visual QA is still required after deployment; automated success is not user acceptance.


## Local browser QA — 2026-12-27

A local Playwright/Chromium smoke test was run against the Pages artifact with locally intercepted JPEG assets and external font requests blocked (the latter uses the declared system fallbacks). Viewports tested: 360×800, 390×844, 768×1024, 1440×1000 CSS px.

- No JavaScript page errors.
- No horizontal overflow at any tested viewport.
- All 15 rendered image instances (main print, film rail, contact sheet) loaded successfully from local 2400px-wide assets.
- Frame selection changed the main frame; exposure updated to 20%; SILVER set its pressed state; magnifier activated; contact sheet opened and selecting a plate changed the active frame; full viewer opened and Escape closed it; DE/RU changed the practice heading.
- Header language control and primary interaction targets were checked at 44×44 px minimum. Film thumbnails remain large enough to tap. Mobile rail becomes horizontal.
- Workflow run #152 intentionally failed before artifact upload/deploy because the strengthened validator found old city names in three image alt texts. Those alt texts were corrected; run #153 is the current publication attempt and must be checked before claiming the latest source is deployed.

This is a local simulated browser QA, not a real Android device test or external live-site test. User visual approval remains pending.


## Owner feedback revision — 2026-12-27

The owner reviewed the published concept and approved the overall direction. Applied the requested refinements:

1. **Frame 03 / portrait image:** the original 2400×3600 photograph now activates a dedicated portrait-format print stage when selected. The main print, film-rail thumbnail and contact-sheet tile preserve the full image with `object-fit:contain` and top alignment rather than cropping it into the landscape treatment used by other frames.
2. **Magnifier:** retained the original horizontal focus slider and added a second vertical-position slider. Both controls update the loupe and image focal point; direct pointer movement synchronizes both sliders. The loupe center is clamped so it remains within the image at extreme positions. Both sliders are keyboard accessible and have 44px track height.
3. **Colour palette:** added the 12 palette variants from L3 plus the original Darkroom palette (13 total). The palette changes the page surfaces, text and accent tokens while keeping the photographic paper legible. Swatches have 44×44px hit areas; on mobile the palette becomes a horizontally scrollable second header row.
4. **Public identity:** replaced the public `AFTERIMAGE` hero heading with the practice name **Räume für innere Bewegung**. Updated the document title, intro and footer so the concept name remains a catalogue/internal label, not the therapist's public brand.
5. **Waiting-room notice:** added the supplied copy as the final content block before the footer, with German original and Russian translation:
   - DE: “Ich biete kein Wartezimmer an. Bitte klingeln Sie zu dem vereinbarten Termin. Ich öffne Ihnen umgehend.”
   - RU: “Зала ожидания в моей практике нет. Пожалуйста, позвоните в дверной звонок к назначенному времени. Я сразу открою.”

**Final source commit:** `4a7b14e12771cdb8969ca3fd75d57af466a56791` on `design/12-sites-gallery`. Only `public/sites/l4/index.html` changed in the site source for this revision; M1–M4, B1–B4, L1–L3 remain untouched. The Pages workflow validator was updated on `main` to enforce the portrait treatment, two-axis loupe, exact copy, practice heading, 13 palette entries and 44px palette targets.

**Publication:** GitHub Actions run #157 / ID `52073494433` completed `success`; checkout commit was confirmed as `4a7b14e12771cdb8969ca3fd75d57af466a56791`. Artifact `github-pages` ID `17960849301` (77,388,579 bytes). Public page: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l4/ . Workflow: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52073494433 .

**Final artifact checks:** Node.js syntax check passed; 13 palette buttons detected; both loupe sliders and two-axis positioning function present; portrait stage/contact-sheet/film-thumb treatments present; practice heading and both waiting-room texts present; no public `AFTERIMAGE` heading/footer; all six local JPEG assets are valid. A local Playwright navigation attempt was blocked by the execution environment's local-URL restrictions, so no fresh browser-interaction or physical Android QA is claimed for this revision. The GitHub Actions structural/content validator and deployment passed. Owner's Android visual acceptance remains pending.
