## PSY-2026-12-29-FINALISTS-PERFORMANCE-001 — приоритетная загрузка критических фотографий

- Date: 2026-12-29 (Europe/Berlin).
- Scope: only independent finalist copies under `public/sites/f1/`–`f4/` on `design/12-sites-gallery`. Original A1/A2/A9/A11 paths were not edited.
- F1 and F2: added a high-priority preload for the existing first-viewport corridor background image.
- F3 and F4: added a high-priority preload for the existing first-viewport hero background image and a GitHub host preconnect. Hero-card images now use `fetchpriority="high"` and `decoding="async"`; contact thumbnails use `loading="lazy"` and `decoding="async"`.
- No image bytes, image URLs, visual styles, text, layout, photo choices, or navigation were changed.
- Commits: F1 `ed033c4e89f85172c241c91cd49943624aeb4d1f`; F2 `15ee251ac22e3fcb1e8fd526d016b00e1ebe3f49`; F3 `596bdeb4199ef3c36cbf19e191ec7a9c5a183041`; F4 `be4534c66d41f8e6d047180f37d049d07c6d46e3`.
- Limitations: binary image optimization (WebP/AVIF generation and responsive variants) was not performed because this execution environment could not retrieve image bytes. Do not claim image payload sizes were reduced. Browser/Lighthouse/mobile/desktop verification and deployment were not performed.
- Next: obtain original image bytes through an available file-transfer path, generate and visually compare responsive WebP/AVIF variants, then update only F1–F4 after validation.

## PSY-2026-12-29-FINALIST-NAV-002 — обозначения F1–F4

- Date: 2026-12-29 (Europe/Berlin).
- Renamed only the visible labels in the shortlist navigation: A1 → F1, A2 → F2, A9 → F3, A11 → F4.
- Mapping and destinations remain unchanged: F1 → A1 (`b1-a`), F2 → A2 (`b1-b`), F3 → A9 (`b1-j`), F4 → A11 (`b1-l`).
- Updated all four candidate pages on `design/12-sites-gallery`; each page retains exactly one active/current F-label.
- Existing full A-series and global M/B/L navigation remain unchanged.
- Readback verification confirmed F1–F4 labels and one active item on each page.
- Source commits: A1 `2b1dd780261d99c0c29bb920831a3954dadb9838`; A2 `6423206bc6a24305ae1618b6d37e67b1ca609cc6`; A9 `604762e9fb4b08e6c4ba336e0e66d99f3d9b8042`; A11 `b5da87292443d32ef5207fa4313968d453b1c3cf`.
- No deployment or live browser QA performed.
## PSY-2026-12-29-FINALIST-NAV-001 — отдельная навигация финальных кандидатов A1/A2/A9/A11

- Date: 2026-12-29 (Europe/Berlin).
- Request: create a convenient new navigation row beneath the existing navigation for the four shortlisted sites A1, A2, A9 and A11.
- Changed only these four files on `design/12-sites-gallery`:
  - `public/sites/b1-a/index.html` (A1), commit `33d0063a983d588c1ed429a20149cb083c8213ff`
  - `public/sites/b1-b/index.html` (A2), commit `de689003e899685b2634567d50751cfc70b50657`
  - `public/sites/b1-j/index.html` (A9), commit `e0c7a8a2cf0f54342f9a2e896a6d5c559a0b2b1d`
  - `public/sites/b1-l/index.html` (A11), commit `0551cdb9e58349176442f91ac1766670817e16a5`
- Added a fourth-candidate shortlist row directly below the existing full A-series navigation. Links use the current relative site paths. Each page marks its own candidate with `aria-current="page"`.
- Added responsive horizontal scrolling, mobile sizing and keyboard focus styling. No visible label was added to avoid increasing navigation clutter.
- Preserved both existing navigation systems: the global M/B/L concept directory and the complete nine-item A-series directory. No other concept pages, photos, copy or site content changed.
- Readback verification: all four pages contain exactly one finalist row, all four expected links, exactly one active item per page, and the previous two navigation rows remain present.
- Branch head after the four changes: `0551cdb9e58349176442f91ac1766670817e16a5`.
- Not done: Pages deployment and live browser visual QA. This is a source-branch change only.
- Skills loaded/applied: GitHub Repository Operator (safe scoped edits and readback verification); Web Art Director consulted for preserving the established visual system. Frontend Design page was read; its full upstream/source instruction was not available as a complete downloaded skill.
## PSY-2026-12-28-A1-PHOTO-TREATMENT-002 — stronger white fade matched to A2

- Date: 2026-12-28 (Europe/Berlin).
- Owner feedback: previous A1 photo adjustment was not visibly sufficient; make the photographs much whiter/semi-transparent, following the lighter A2 reference screenshot.
- Changed only `public/sites/b1-a/index.html` on `design/12-sites-gallery`.
- Hero photo layer now uses `opacity:.38` with a restrained grayscale/sepia treatment and `brightness(.92) contrast(.9)`, following the low-opacity photographic treatment used in the A2 source while retaining A1's dynamic `--hero-photo` selection.
- Removed the dark 8% overlay; the hero overlay is transparent again.
- Commit: `c9e1966d5c1ee9385e96ac6c57684f43560ecbff`.
- Readback: verified the new opacity/filter and absence of the prior dark treatment; both A-series and global concept navigation blocks remain in the file.
- Not checked: browser visual QA or live Pages deployment. The treatment applies to the A1 hero photograph and all images selected by its photo switch; it does not automatically change unrelated section backgrounds.
## PSY-2026-12-28-A1-PHOTO-TREATMENT-001 — subtle darkening and transparency for A1 photos

- Date/time: 2026-12-28T14:19:00+01:00 (Europe/Berlin; session-local).
- User request: make all photographs on A1 slightly darker and semi-transparent.
- Changed only `public/sites/b1-a/index.html` on `design/12-sites-gallery`.
- Hero photo layer: opacity changed from `1` to `.92`; brightness set to `.94`.
- Overlay layer: changed from transparent to a subtle `rgba(0,0,0,.08)` tint. The overlay remains below the hero text, preserving text stacking and click controls.
- Source commit: `d76ac780f71e8e55f0ea94fba1009e16c6e6ebf0`.
- Readback: confirmed the updated opacity, brightness and overlay declarations; confirmed the previous unmodified declarations are absent. Both concept-navigation blocks and the language toggle remain in A1.
- Scope: no other site pages, navigation, text, photos or assets changed.
- Not checked: browser rendering, live GitHub Pages deployment, and visual comparison on mobile/desktop. The CSS change applies to A1's shared hero photo layer, including images selected through its photo switch.
- Next: inspect A1 on mobile and desktop; adjust the subtle treatment only if the owner requests a different intensity.

## PSY-2026-12-26-032 — L1 Drapetsona gallery deployed

- Date/time: 2026-12-26T19:27:00+01:00 (Europe/Berlin; approximate)
- Status: GitHub Pages deployment completed successfully.
- Workflow: [run #110](https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/51989682876), run ID `51989682876`, conclusion `success`.
- Deployment source: `design/12-sites-gallery`; published page: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l1/.
- The workflow's selected-originals step, Pages configuration, artifact upload, and Deploy step all completed successfully.
- The run also checked the selected Krowiarki originals; no additional asset commit was needed.
- Deployment success confirms the artifact was published, not that every remote Wikimedia image was visually inspected in a browser. Visual QA on mobile/desktop remains pending; L1's Drapetsona files still load from Wikimedia Commons remote URLs.
## PSY-2026-12-26-031 — L1 Drapetsona photo series updated

- Date/time: 2026-12-26T19:24:00+01:00 (Europe/Berlin; approximate session timestamp)
- Status: source update committed; visual QA and publication pending.
- User direction: use the first Wikimedia image with the chimney, birds and sunset as the main photograph; replace the prior Drapetsona photo sequence with verified photographs from the same factory complex.
- Changed: `public/sites/l1/index.html` on `design/12-sites-gallery`.
- Main image: `Lipasmata2.jpg` by RoyBatty8888, 3000×3000, CC BY-SA 4.0.
- Supporting images: `Lipasmata1.jpg` by RoyBatty8888; two March 2022 images by Texniths; two 2020 images by FANPICGEO. All six file pages identify Drapetsona Fertilizer Factory and CC BY-SA 4.0.
- Credits: added photographer and CC BY-SA 4.0 attribution to each photo caption in the gallery's source list; links point to each Commons file page.
- Commit: `5a3241d2224191a650f4fb5a33c6d95614b5f976`.
- Readback: GitHub fetch confirmed all six filenames and attribution captions are present in the committed L1 source.
- Important limitation: binary images were not copied into `public/assets`; the existing L1 image loader still resolves Wikimedia Commons `Special:FilePath` URLs at runtime. The container could not reach Wikimedia's CDN for local download. Do not describe the images as locally hosted or uploaded into the repository.
- Not checked: successful image loads in a browser, crop quality, mobile/desktop rendering, and live deployment. The branch does not currently have an open PR, and no deployment was triggered.
- Next: verify the actual photo rendering; if local hosting is required, download the source files in a network-enabled environment, optimize them, then commit the binary assets and switch the L1 loader to local paths.

# Project activity log

All timestamps use Europe/Berlin. Append-only. Every meaningful project action must be mirrored to the existing Notion working-history page.

## PSY-2026-12-25-006 — M4 Level 4 implementation started

- Date/time: 2026-12-25T18:00:00+01:00 (session-local; exact second not captured)
- Status: started
- Action: Begin a new M4 implementation on the existing `design/12-sites-gallery` branch, based on the actual four-level complexity system in the existing Notion project page.
- Purpose: Replace the incorrect assumption that M4 was complete; create a real Level 4 concept with lightweight 3D, motion, transitions and original psychologist copy.
- Scope planned: `public/sites/m4/index.html`; minimal M3-to-M4 navigation link; gallery links; copy the current M3 page and its required asset into the gallery branch without redesigning M3; add concise project documentation.
- Existing branch head before changes: `00f34a8da9169cb7a254c5b0776cdf698e4bc6e6`.
- Existing branch tree: `8c84b783ca1a7181c534ae77939dff3e038f20b8`.
- Existing M3 source: `design/m3-art-space:public/sites/m3/index.html`, blob `39e3fa3ffa08c893935a013b023dcd46dca9982f`.
- Checks before implementation: branch and tree inventory; confirmed M4 directory is absent from the 12-sites-gallery branch; confirmed public catalog currently marks M3/M4 as in progress.
- Not checked: browser rendering, WebGL support, actual mobile performance, deployment.
- Next: implement M4 and the requested navigation/catalog wiring; then run source checks and deploy through the Pages workflow after switching its source to the existing 12-sites branch.


## PSY-2026-12-25-006 — M4 first implementation and gallery wiring

- Date/time: 2026-12-25T17:49:05.067+01:00
- Status: implementation completed; deployment verification pending.
- Action: Implemented the first new M4 Level 4 concept on the existing `design/12-sites-gallery` branch; added the M3 → M4 link and activated M3/M4 in the gallery.
- Purpose: Follow the user's correction that M4 is not finished and Level 4 includes restrained 3D, floating elements, transitions and motion while remaining minimalist.
- Branch commits:
  - `f6d59823f937230bb5397c24bd03e7cac8d34414` — initial M4 page, M3 page copy/navigation, M3 local image asset, and project docs.
  - `6605474aebcd5963df98454913c29a9f9fa214ed` — gallery links and repository README.
  - `768ccdf59e308b64cc6a5adde0247aaac97feebb` — removed an unapproved assistant-written explanatory sentence; retained the psychologist's exact wording.
- Main workflow commits:
  - `9a012aba8624b1cf1e8ad211638e5f5b5d068c9a` — Pages source switched from `design/m3-art-space` to `design/12-sites-gallery`.
  - `eb7c216d15f74f844cd0618b37800a171c144bd3` — redeploy latest M4 revision.
- Files changed on gallery branch: `public/sites/m4/index.html`, `public/sites/m3/index.html`, `public/sites/m3/assets/therapy-room-front-v2.webp`, `public/index.html`, `README.md`, `docs/PROJECT_CONTEXT.md`, `docs/ACTIVITY_LOG.md`.
- M1/M2 source files were not changed. M3 design was not redesigned; the copied M3 page only received the requested M4 navigation link.
- Static checks: verified M1/M2/M3/M4 directories in the target branch; verified M3→M4 link; verified gallery M3/M4 links; verified copied M3 image asset; verified original group and individual text strings; verified 4 theme controls and reduced-motion handling.
- CI: Pages run #58 completed successfully. Run #59 was queued after the final copy correction; completion still pending.
- Not checked: real browser rendering, WebGL behaviour on actual Android, responsive visual quality, console errors and user acceptance.
- Next: verify run #59, then inspect the live M4 page on mobile/desktop. M4 remains unaccepted; do not begin M5.

## PSY-2026-12-25-007 — Pages deployment and Notion synchronization verified

- Date/time: 2026-12-25T17:49:39.989+01:00
- Status: completed
- Action: Verified GitHub Pages run #59 and updated the existing Notion project pages with the current M4 implementation and next step.
- Purpose: Confirm the target gallery branch is now the Pages source and ensure the project overview no longer points to the obsolete M4 branch/deployment source.
- CI: [GitHub Actions run #59](https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/51817105054) — completed / success.
- Pages workflow source: `design/12-sites-gallery`.
- Current gallery branch head at documentation update: `8e457d11b24d1d9f83a0468940ea94704d97a2de`.
- Notion updates: appended M4 level-4 correction and implementation/deployment record to the existing working-history page; updated existing main project properties `Ресурсы и инструменты` and `Следующий шаг`.
- Verification: GitHub workflow run status fetched; branch head and M4/M3/catalog files fetched; Notion main page and working-history updates returned successful responses.
- Not checked: real browser visual QA on Android/desktop, WebGL behaviour on physical devices, browser console, visual acceptance.
- Next: owner reviews the live M4 page; collect concrete visual defects and iterate. M4 remains unaccepted; do not start M5.


## PSY-2026-12-25-008 — Visual-system architecture reset and M4 rejected

- Date/time: 2026-12-25T18:04:10+01:00 (Europe/Berlin).
- Status: documentation updated; implementation reset not started.
- Action: Recorded the user's new architecture decision in the existing Notion working-history page and superseded the previous M4 implementation direction in project documentation.
- Purpose: The project is not merely 12 static websites. It is evolving into a reusable visual-system builder with independent configuration axes inside each concept.
- Decisions recorded:
  - Color is one independent setting, not the only customization. M4 starts with two palettes; architecture should permit three or more later.
  - Geometry / visual density is independently adjustable (from minimal to more blocks, walls, spheres or other geometry).
  - Image choice and image presentation are independent settings where imagery is used.
  - Architecture / room selection and central artwork selection remain independent where relevant; preserve the M3 room/art separation.
  - Motion and 3D are concept-specific, restrained and subject to performance and reduced-motion handling.
  - M1–M4 Minimalism, B1–B4 Brutalism, L1–L4 Lost Places remain three directions × four complexity levels. Brutalism follows M4; Lost Places follows Brutalism.
  - Minimalism is smoother/lighter; Brutalism is more material, concrete/metal and block-oriented. Lost Places is its own later direction; do not make abandoned buildings the M4 theme.
  - The user supplied architectural references including abandoned corridors/rooms, concrete spaces, church/cathedral images and exterior architecture. They are references, not approved production assets.
  - Екатерина liked the corridor concept and a concept with text over photography. A colleague's nearly blank white page is considered too bare, not the target.
  - M4 previous implementation is rejected. Two directions remain to compare before implementation: White Spatial Minimalism with restrained 3D geometry, and Experimental Minimalism with editorial/photo-led composition. These may be two variants in one demonstrator, not automatically two separate sites.
  - Do not delete M4 code until the new concept and cleanup scope are agreed and the current branch/files are checked. Do not modify M1/M2/M3.
  - The editor is primarily a design-selection tool for showing Екатерина combinations. The final public site may use one fixed selected composition without editor controls; decide later.
- Files changed: documentation only (docs/ACTIVITY_LOG.md, docs/PROJECT_CONTEXT.md) on design/12-sites-gallery. No website code, branch, deployment workflow, M1/M2/M3 files or M4 implementation were deleted or changed.
- Notion: updated the existing working-history page https://app.notion.com/p/44189dc36bd1818e9001dc59b28375a8; no new Notion pages created.
- Checks: read existing project overview and working history; inspected all 10 images attached in this turn; fetched current GitHub project context and activity log before editing.
- Not checked: browser rendering, any code deletion, new M4 implementation, legal permission for use of supplied photos, or final choice between the two M4 visual directions.
- Next: compare the two M4 directions and define the exact independent controls; only then prepare a safe M4-only cleanup and implementation plan. User-facing replies should include only live site links when a site preview is relevant; do not send GitHub/code links.


## PSY-2026-12-25-009 — Palette system, M4 reassessment and unified navigation

- Date/time: 2026-12-25T18:13:00+01:00 (Europe/Berlin).
- Status: requirements clarified and documented; no implementation changes in this entry.
- User clarified that color exploration should be much broader than two simple themes; three-color palettes are under consideration. Do not hardcode a two-palette limit. Distinguish multiple palette presets from the number of colors in each palette and semantic color roles. Exact counts/roles remain open.
- M4 status clarified: user says the fourth site is not bad and should be improved. The previous M4 was created by the assistant. Its animated 3D sphere/rings are visible in the supplied 27.6-second screen recording. Treat it as a useful prototype/variant to audit, not as accepted final design and not as disposable code. Preserve good parts until a deliberate refactor decision.
- Existing concept controls reaffirmed: M1 geometry levels; M2 image choice plus image-treatment/display mode; M3 minimalist room plus independently changing central artwork; M4 current animated 3D sphere/rings and spatial composition to be refined.
- New system requirement: create consistent, unified navigation/catalog so M1 and M2 can reach M3/M4 and all concepts are accessible from one place. Navigation should be a separate system layer and should not require redesigning each concept.
- Project intent: portfolio-worthy first major web project and foundation for an extensible, reusable visual builder. User supplies product/design concepts; assistant should translate them into a clear specification and reliable implementation, not claim authorship or silently simplify.
- Communication: no GitHub/code links in routine replies; provide live site previews only when relevant or explicitly requested.
- Checks: reviewed five supplied screenshots and sampled the uploaded 27.6-second M4 screen recording. Not checked: browser console, source implementation details, cross-site navigation behavior, or exact visual fidelity of the 3D model.
- Notion: added clarification to existing working-history page. No new Notion page created.
- Next: inventory current M1–M4 features and navigation, then propose a system map and implementation sequence. No deletion or concept redesign in this entry.


## PSY-2026-12-25-010 — Source inventory of M1–M4 and navigation

- Date/time: 2026-12-25T18:18:00+01:00 (Europe/Berlin).
- Checked source files in design/12-sites-gallery via GitHub Contents/Raw API. This is source inspection only, not live browser QA.
- M1: 8 CSS theme definitions; geometry selector with 4 levels (none, lines, layer, free form); source header links to M1/M2/M3/M4.
- M2: same 8 CSS theme definitions; photo selection and separate image-shape/treatment selector with 4 modes (straight, wave, side-cut, offset); source header links to M1/M2/M3/M4.
- M3: palette swatches; separate photographic-room/concept-room mode; 9 artwork/image choices; source header links to M1/M2/M3/M4.
- M4: 4 themes (chalk, rose, sage, graphite); DE/RU; Three.js scene with icosahedron, torus rings, torus-knot and small sphere, pointer interaction and fallback. Header has M3 and M4 only; missing direct M1/M2 links. No independent geometry-density control or scene/object/image selector found in source.
- Root public/index.html is already a central catalog listing M1–M4 and marking later concepts In Arbeit.
- Important correction: source code contradicts the assumption that M1/M2 have no links to M3/M4. Those links are present in their header. If not visible/working on user's phone, likely causes to investigate include deployed version/cache or navigation visibility; do not assume without runtime test. M4's navigation is demonstrably incomplete in source.
- Next: test live mobile navigation and deployed version; then unify navigation visually and functionally. Audit exact visible palette controls and define shared configurable palette model. Do not change concepts until inventory is complete.
- Not checked: live browser/mobile runtime, cache behavior, WebGL runtime or console errors. No code was changed in this audit.
- Notion: inventory appended to existing project working-history page.


## PSY-2026-12-25-011 — Расширение проекта до универсальной визуальной системы

- Date/time: 2026-12-25T18:30:00+01:00 (Europe/Berlin).
- Trigger: user explicitly expanded project intent beyond the psychologist website toward a reusable visual platform adaptable to companies in different industries, with the psychologist site as the first client case and portfolio foundation.
- New global axis: typography. Curated library of 3–5 typefaces/pairs, not dozens. Define roles and verify Latin/Cyrillic/German diacritics, license, loading and fallback. Reference 11424 was praised by Ekaterina for readable/calm typography; exact font family is not identified. Do not guess it.
- Color: multiple extensible palette presets, including 3-color combinations. Warm light orange-brown direction is a preference; candidate descriptors amber/ochre/caramel/copper/terracotta/burnt orange, not approved HEX values. Keep neutral and darker combinations available.
- New candidate axes: shadows/light/depth and optional greenery/natural elements. Greenery is a reusable optional module, not mandatory decoration on every site.
- Reference 11481: warm reddish-brown textured architectural hero, dark translucent overlay panel and light typography. Study its compositional/material principles; do not copy brand identity.
- Separate product layers: (1) psychologist-specific 12 concepts and content; (2) reusable visual system with tokens, font/palette library, modules and interaction patterns adaptable to other industries. Never carry client-specific content/assets into unrelated sites.
- Target window: user hopes to complete meaningful project work by New Year, with 2027-01-07 as a fallback target. Treat as a planning target, not a promise that the entire platform will be finished.
- User reported working all night without sleep and underestimating scope. Avoid encouraging night marathons; break work into stages and defer major decisions when sleep-deprived.
- Method: capture candidate ideas first, then evaluate purpose, independence, industry fit, accessibility, performance, licensing and testability before implementation. No code changed in this entry.
- Checks: reviewed both newly uploaded 707×1536 reference screenshots; read the project page and work history; confirmed the exact font name is not present in the Notion search excerpts. Full Web Design Guidelines reference command.md was read. Frontend Design Skill was loaded. UI/UX Pro Max remains archived and is not used.
- Notion: update planned for existing project main/work-history pages only; no new Notion pages or databases.
- Next: create a first system map covering design tokens, 3–5 typeface candidates, palette architecture, shadows/light, optional greenery, image treatments, geometry/space and motion/3D; then a realistic staged plan through 2026-12-31 and 2027-01-07.


## PSY-2026-12-25-012 — Составлена карта универсальной визуальной системы v0.1

- Date/time: 2026-12-25T18:35:00+01:00 (Europe/Berlin).
- Added system layers: brand/context, foundations, visual modules, composition presets, interaction layer and delivery layer.
- Added candidate axes: palette roles, 3–5 curated typefaces, shadows/light, geometry, image selection/treatment, architecture/space, optional greenery, materials, motion, 3D and navigation.
- Clarified that three-color palettes mean three brand colors plus semantic neutrals/states, not only three total UI tokens.
- Added typography validation requirements: mobile readability, German diacritics, Cyrillic/Latin coverage, variable weights, loading/fallback/CLS and license. Font in reference 11424 remains unidentified; no family name guessed.
- Added quality requirements: independent state, reproducible presets, accessible controls, reduced motion, animation pause for long autoplay, mobile/desktop QA and asset licensing.
- Added staged target plan: system map Dec 25–26; token/typography shortlist Dec 27–28; 1–2 high-value mechanisms Dec 29–31; QA and portfolio/second-industry transfer test Jan 1–7.
- No website code changed. This is a planning map, not an approved final UI or delivery guarantee.
- Notion existing work-history and project pages updated; no new Notion pages/databases.
- Next: identify the exact 11424 typeface if possible, then prepare 3–5 licensed font candidates and 3–5 color palette directions with semantic roles before implementation.


## PSY-2026-12-25-013 — Первичный shortlist типографики

- Date/time: 2026-12-25T18:38:00+01:00 (Europe/Berlin).
- Prepared four typeface candidates: Cormorant Garamond (display serif), Lora (screen-oriented text serif), Manrope (neutral sans), Onest (variable modern sans).
- Verified preliminary script/weight/license metadata from font repositories and developer sources. All are candidates, not selected production fonts.
- Reference 11424 exact font remains unidentified. No guess is presented as fact.
- Next: create side-by-side DE/RU specimen with H1, 16–18px body and UI labels; compare readability and visual character before selecting 3–5 font families for the global selector.
- No website code changed; shortlist and sources documented in Project Context.


## PSY-2026-12-25-014 — Возврат к приоритету 12 концепций для психолога

- Date/time: 2026-12-25T18:45:00+01:00 (Europe/Berlin).
- User decision supersedes the earlier roadmap for immediate development of a reusable visual platform and broad settings library.
- Current priority: finish 12 independent concepts for Ekaterina first — M1–M4 Minimalism, B1–B4 Brutalism, L1–L4 Lost Places.
- Settings now stay minimal and concept-specific. Do not spend time on global font libraries, dozens of palettes, shadows/greenery controls or a general website builder before the 12 concepts are complete.
- Brutalism direction must explore black, metal, silver, concrete and industrial materials, with a small relevant settings set.
- Lost Places concepts may have image/photo, crop, color and atmosphere settings.
- M3 concept note: minimalist room/cabinet composition with a central replaceable artwork/picture; not an empty generic minimal page. Do not change M3 now without separate authorization.
- Immediate next task: finish M4 as concept 4, including responsive layout and actual visual QA. A successful deployment alone is not acceptance.
- After all 12: present them to Ekaterina, capture her choice, then develop the selected concept into the full client website.
- Broad reusable visual system remains a later opportunity after client delivery; do not treat it as current scope.
- Target: finish the 12 concepts by New Year or, if needed, by 2027-01-07; target only, not a quality waiver.
- No website source code changed in this decision update.
- Next: update existing Notion project pages, then resume M4. No new Notion pages/databases.


## PSY-2026-12-25-015 — M4 responsive and palette repair

- Date/time: 2026-12-25T18:58:00+01:00 (Europe/Berlin; approximate session timestamp).
- User-provided mobile screenshots exposed desktop 3D clipping, text/layout overflow, and an incomplete palette control in M4.
- Changed only `public/sites/m4/index.html` on `design/12-sites-gallery`.
- Responsive 3D framing: object scale and camera distance now adapt to the hero-art aspect ratio; wide/desktop canvas gets more camera distance and a smaller sculpture, while landscape/mobile retains the larger composition.
- Overflow safeguards: constrained grid children, added safe wrapping and balanced headings, adjusted mobile hero typography, made header controls wrap, and constrained long contact/email text.
- Palette selector expanded from 4 incomplete themes to 7 complete coordinated themes: 5 light (Atelier, Terracotta, Rose, Botanical, Silver) and 2 dark (Noir Signal, Deep Forest). Each defines page, surface, text, muted text, line, accent, secondary accent, model, metal and shadow tokens.
- 3D material colors now read the active CSS theme tokens and update when a palette is selected. CSS fallback sculpture also follows the palette.
- Removed duplicated repeated heading from the introspection section.
- Palette relationships were selected using standard analogous/triadic/complementary harmony principles; dominant/supporting/accent roles retained. Reference: Figma color palette guidance https://www.figma.com/resource-library/types-of-color-palettes/ and https://www.figma.com/resource-library/color-combinations/.
- Commits on `design/12-sites-gallery`: `49ff2f57362f13e67080bd7675af130b006386c4` (responsive layout and palette expansion), `e2ddc9a47832eb34071631a09b438c5bed70550d` (default theme/fallback), `4e46437638a6aa42aff673ee64f9b5e08cd4d677` (small-text contrast).
- Deploy trigger on `main`: `388b5ce4b72ffefa64e18cfd8c0e6b1ed3dd95f7`; GitHub Actions run #61 / ID `51825530444` was queued at last check. Do not claim deployed until the run completes successfully.
- Source readback: GitHub raw content reflects the new seven palettes, responsive camera fit, dynamic 3D material theme updates, and fallback tokens.
- Contrast calculation (WCAG relative luminance) for small muted text against page backgrounds: Atelier 4.89:1; Terracotta 4.94:1; Rose 4.76:1; Botanical 4.83:1; Silver 4.74:1; Noir Signal 8.82:1; Deep Forest 8.15:1.
- Not yet verified: actual desktop/mobile rendering after deployment, browser console, WebGL behaviour on the user's device, Google Translate interference, and whether every section now fits at the user's exact viewport.
- Next: wait for run #61; ask user to reopen M4 after deployment and capture the same desktop/mobile positions. Iterate from those screenshots. Do not alter M1–M3 in this pass.


## PSY-2026-12-25-016 — GitHub Pages deployment retry

- Date/time: 2026-12-25T18:59:00+01:00 (Europe/Berlin; approximate).
- Run #61 / ID `51825530444` attempted to deploy the updated gallery branch.
- Checkout, Pages configuration and artifact upload succeeded. The Deploy step failed because the GitHub Pages action API returned `Found 0 artifact(s)` immediately after upload, despite the upload step confirming artifact `github-pages` (ID `17863633026`) was finalized successfully.
- This is an Actions/Pages artifact lookup failure, not a reported HTML/CSS build failure.
- Retried only the failed Deploy job using GitHub Actions rerun; run attempt 2 was queued at last check.
- No claim of publication until retry reports success and the published URL is rechecked.


## PSY-2026-12-25-017 — Fresh Pages deployment after duplicate artifact retry

- Date/time: 2026-12-25T19:00:00+01:00 (Europe/Berlin; approximate).
- Run #61 attempt 2 failed because rerunning the failed Deploy job re-executed artifact upload and left two artifacts named `github-pages`; deploy-pages rejects multiple matching artifacts.
- Started a fresh workflow run via a new comment-only commit to `main`: `80752f60e83509a14a9cb33b0ce9b7b756d17e3c`.
- New run #62 / ID `51825677846` was queued at last check. This new run should have a single artifact; verify its final result before claiming publication.
- No changes to site source were made for this retry; M4 source remains at `4e46437638a6aa42aff673ee64f9b5e08cd4d677`.


## PSY-2026-12-25-018 — M4 fixes published

- Date/time: 2026-12-25T19:01:00+01:00 (Europe/Berlin; approximate).
- Fresh GitHub Pages run #62 / ID `51825677846` completed with conclusion `success`.
- Deploy step completed successfully. The new M4 source from `design/12-sites-gallery` was included in the uploaded Pages artifact.
- Published URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/
- Run: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/51825677846
- Deployment is confirmed; live browser rendering is not independently accessible from the current inspection environment. User-side visual QA remains pending.
- M4 is still not accepted. Request user to reload the URL and review the same desktop/mobile viewport positions after cache refresh.


## PSY-2026-12-25-019 — M4: ручной выбор геометрии

- Date/time: 2026-12-25T19:05:00+01:00 (Europe/Berlin; approximate).
- User reviewed the latest published responsive M4 on mobile. Feedback: 3D figure now fits and looks acceptable on both phone and desktop; the text itself is fine. Do not change text/layout based on this feedback.
- Decision: add manual geometry selection only. No automatic carousel/rotation between shape variants.
- Planned selectable forms: sphere (smooth, no sharp facets), cube (prefer subtly softened edges), tetrahedron, diamond/octahedron-like form, and torus.
- Keep the existing orbital/material visual language where appropriate. Each selected object must remain fully inside the reserved 3D viewport and never overlap or push into the text.
- Scope constraint: no additional interaction mechanics for now. Finish the 12 psychologist concepts first; defer advanced interactions and broader platform expansion.
- Status: decision recorded; implementation of geometry selector is not yet done or deployed. M4 remains in progress, not accepted.
- Next: implement only the manual geometry selector, verify each form's bounds on desktop and mobile, then publish and ask for review.


## PSY-2026-12-25-020 — M4 manual 3D geometry selector

- Date/time: 2026-12-25T19:12:00+01:00 (Europe/Berlin; approximate).
- Implemented in `public/sites/m4/index.html` on `design/12-sites-gallery`.
- Added five accessible native-button choices: sphere, softly rounded cube, tetrahedron, diamond/octahedron and torus. Selection is manual; no automatic shape cycling.
- The selected central mesh geometry is replaced in-place while the existing orbital sculpture, materials, palette system, copy and page layout remain unchanged.
- Added a restrained responsive control strip above the sculpture; active choice is exposed through `aria-pressed`, buttons support keyboard operation, and reduced-motion mode still permits static manual selection.
- Three.js and RoundedBoxGeometry are loaded from the same pinned Three.js CDN version. If the imports fail, the existing static fallback remains and geometry controls are disabled rather than left misleadingly interactive.
- GitHub commits: initial implementation `1c029f30626348ac4c2848f738da62a5445d77cd`; rounded cube/fallback correction `8bd7e42761bde264c5274d01d6bacaa8c7ac42b1`.
- Source readback checks passed: all five controls and geometry constructors are present; native buttons and pressed-state updates are present; reduced-motion static render path is present; rounded cube constructor is present; existing copy remains.
- Not yet verified: browser JavaScript execution, actual WebGL/addon CDN load, each geometry's visual framing on real desktop/mobile, and deployment. No claim of visual acceptance.
- Next: trigger a fresh Pages deployment from `main`, verify the Actions run, then request user-side visual review. M4 remains in progress, not accepted.


## PSY-2026-12-25-021 — M4 import-map correction and deployment

- Date/time: 2026-12-25T19:16:00+01:00 (Europe/Berlin; approximate).
- Follow-up source review identified that Three.js example modules import the bare specifier `three`; browsers need an import map to resolve it. Added an import map mapping `three` to the exact pinned Three.js 0.180.0 module URL.
- Source commit: `8a3208491fff466dc3508be469542e68c5f5932b`.
- Deployment run #63 (`51827475480`) completed successfully, but it was triggered before the import-map correction; it is not relied on as proof that the final source revision was published.
- Triggered fresh Pages run #64 via main commit `6efee6d7662844b356fe814658092700b6458441`; run ID `51827526408` was queued at the last check.
- Pending: confirm run #64 success and verify the deployed page contains the import map and five geometry controls. Browser/WebGL and visual checks on real devices remain outstanding.


## PSY-2026-12-25-022 — M4 geometry selector deployment confirmed

- Date/time: 2026-12-25T19:19:00+01:00 (Europe/Berlin; approximate).
- GitHub Pages run #64 / ID `51827526408` completed with conclusion `success`; deploy job completed successfully and artifact `github-pages` (ID `17864532019`) exists.
- Readback of `design/12-sites-gallery/public/sites/m4/index.html` confirms latest source SHA `29608b61c1f2431cf557fd59844c49a6eb994c77`, import map present, and all five geometry controls present.
- Published URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/
- Browser rendering could not be independently opened from the inspection environment. Therefore deployment is confirmed, but actual WebGL/addon execution and mobile/desktop visual QA remain unverified.
- Next: user reloads M4 and checks manual switching through all five shapes on phone; then verify desktop if available. Fix only reported shape framing/visual defects. M4 remains in progress, not accepted.


## PSY-2026-12-26-023 — M4: исправление раннего выбора 3D-форм и варианты нижней анимации

- Date: 2026-12-26 (Europe/Berlin).
- User-side feedback from mobile screenshots: geometry buttons showed focus/pressed outlines but the central object remained a sphere; user also requested selectable variants for the lower animated divider.
- Diagnosis: geometry click listeners were registered only after asynchronous Three.js and RoundedBoxGeometry imports completed. A tap made before those CDN imports resolved was lost; there was no early selection state to replay after scene initialization. This is a confirmed race condition from source inspection, consistent with the reported behavior; browser reproduction is still pending.
- Fix in public/sites/m4/index.html: register geometry button listeners synchronously before the dynamic imports; keep the selected geometry in selectedGeometry; apply the latest selection once the Three.js mesh exists. This preserves manual-only switching and all five shapes.
- Added five manual variants for the lower divider: orbit, wave, rings, geometry and particle. Added accessible native buttons, aria-pressed states, localized DE/RU labels, responsive sizing and reduced-motion-compatible static rendering.
- Branch: design/12-sites-gallery. Source commit: d933db90b0d1b4fb5838e988a0740fadd3a2fa6c. File: public/sites/m4/index.html.
- Source readback checks: early selection state precedes dynamic import; geometry listeners are registered once before import; selected geometry is replayed after mesh initialization; all five divider styles and controls are present. These are source checks, not browser interaction tests.
- Not yet verified: real mobile browser tap behavior, WebGL geometry changes, divider visual variants, desktop layout, console errors, and deployment.
- M1–M3 and the separate application were not modified. M4 remains in progress and is not accepted.
- Next: trigger GitHub Pages from the existing workflow, verify deployment run and published output, then ask the user to test the five geometry choices and five divider choices on mobile.


## PSY-2026-12-26-024 — M4: отдельные 3D-меши и многослойная анимация разделителя

- Date: 2026-12-26 (Europe/Berlin).
- User retest after PSY-2026-12-26-023: the large 3D selector still changed its button state but did not change the visible object. The lower selector changed visual style, but motion remained limited mainly to the central pulse.
- The previous geometry fix was insufficient. Replaced single-mesh geometry mutation/disposal with five independently constructed Three.js meshes (sphere, rounded cube, tetrahedron, octahedron/diamond, torus). Selection now toggles mesh visibility explicitly and animates the newly active mesh scale. All share the same palette-aware material.
- Lower divider now has four independent moving orbiters plus motion per selected style: orbit rotation, wave drift, breathing/rotating rings, rotating geometry and drifting particles. Reduced-motion disables decorative animation. Replaced transition:all in divider controls with explicit properties.
- Source: public/sites/m4/index.html, branch design/12-sites-gallery. Commit: 9799f96997511c76dadc7ca4f07718be5291007f.
- Source readback checks passed: all five meshes defined; explicit visibility switching; active mesh scale animation; four orbiter elements; five style-specific animation keyframes; reduced-motion override; no transition:all in divider CSS.
- Not verified: browser/WebGL runtime, actual touch switching, visual framing, animation smoothness, desktop/mobile rendering. Pages deployment pending.
- M1–M3 and the separate app were not modified. M4 remains under review and is not accepted.
- Next: trigger Pages from main, verify run and artifact, then request user-side retest of all five geometry options and divider options.


## PSY-2026-12-26-025 — M4 revision published and artifact verified

- Date: 2026-12-26 (Europe/Berlin).
- GitHub Pages run #66 / ID 51936226977 completed successfully; deploy job and all steps succeeded.
- Pages artifact ID 17907437062 was downloaded and inspected. Nested artifact.tar contains ./sites/m4/index.html with the new five-mesh visibility switching, four orbiter elements and five style-specific motion keyframe groups.
- Published URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/.
- Deployment and artifact contents are confirmed. Actual browser touch/WebGL interaction and visual QA remain user-side checks; do not mark M4 accepted yet.


## PSY-2026-12-26-026 — M4: общая палитра M1–M3 — 26.12.2026

- User confirmed that the five 3D geometry options now switch correctly. The remaining requested change: use the same palette as M1/M2/M3 rather than M4's unrelated seven themes.
- Compared M1, M2 and M3 source: shared palette is eight themes/buttons — Opaline (default), Sage, Night Teal, Wine, Blue, Clay, Concrete, Steel. M1/M2/M3 share the same palette tokens and swatch design.
- Replaced M4's Atelier/Terracotta/Rose/Botanical/Silver/Noir/Forest palette with the exact shared theme names and the same paper/surface/ink/muted/line/accent values from M1–M3. Kept M4-only 3D model/metal/accent-2 variables harmonized with each shared theme, and updated swatches, default theme, theme-color metadata and saved-theme fallback.
- M4 source commit: af9ad10cc683178593529efdccc37530d0191760. File: public/sites/m4/index.html, branch design/12-sites-gallery.
- Next: verify eight palette controls and source tokens, trigger GitHub Pages, confirm deployed artifact. M1–M3 are read-only references and were not modified.


## PSY-2026-12-26-027 — M4 shared palette deployed and verified

- GitHub Pages run #67 / ID 51936872965 completed successfully; deploy job and all steps succeeded.
- Pages artifact ID 17908340091 was downloaded and inspected. Its nested `sites/m4/index.html` contains the exact eight palette choice IDs in the same order as M1: opaline, sage, night-teal, wine, blue, clay, concrete, steel. All eight corresponding CSS theme definitions are present.
- Published URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/.
- Deployment and artifact contents confirmed. User visual review of all themes remains pending.


## PSY-2026-12-26-028 — User accepted M4 direction and approved B1–B4 Brutalism concept

- Date/time: 2026-12-26T12:08:24+01:00 (Europe/Berlin).
- Status: completed (decision recorded).
- User feedback: all M4 geometry, divider and palette switching works; user agreed to finish M4 and move to B1.
- Decision: define B1–B4 as material/architectural Brutalism (concrete, metal, mass, visible structure, light/shadow), not merely a dark or recolored Minimalism family.
- Levels: B1 Concrete Structure (simple grid and blocks, no 3D/complex motion); B2 Material Brutalism (stronger material expression and imagery); B3 Spatial Brutalism (concrete rooms, perspective, light/shadow); B4 Digital Brutalism (advanced spatial/3D and motion).
- Controls: retain the shared eight palette choices and DE/RU; B1 defaults to Concrete. Additional concept-specific switches are deferred for later design, not added to B1.
- M4 is considered closed for current scope by user agreement; no further changes planned unless a concrete defect is reported.
- Next: build and review a simple B1 first version, then user reviews actual mobile and desktop rendering. M1–M4 remain untouched.

## PSY-2026-12-26-029 — B1 Concrete Structure first source draft

- Date/time: 2026-12-26T12:08:24+01:00 (Europe/Berlin; exact implementation seconds not captured).
- Status: completed; deployment/browser review pending.
- Branch: `design/12-sites-gallery`.
- Files: created `public/sites/b1/index.html`; updated `public/index.html` to link B1 and label it `Concrete Structure · Level 1`.
- Commits: B1 source `18cb0be824c6c4928f3ce291d7a86732339c0b26`; catalog `4f181703363306c198a81c8fc3c0a03c63d66d06`.
- Design: 12-column grid; visible structural borders; graphite panel; simple typographic hierarchy; boxed group facts and language panels; dark contact block. Default Concrete palette, with the same eight palette choices/order as M1–M4. DE/RU remains. No 3D, extra settings, complex motion or reference photos.
- Content: reused existing approved German/Russian copy and confirmed facts from M1; removed an initially drafted unapproved slogan before finalizing.
- Static source checks: eight palette buttons and ordering match M1; Concrete is default; DE/RU toggle exists; responsive breakpoint, visible keyboard focus and reduced-motion handling exist; phone/email links and approved group facts exist; no Three.js or geometry selector. The initial check script's CSS-selector-count check was refined: Concrete is defined by the root tokens, while the other seven themes are explicit selectors.
- Not checked: browser rendering, actual touch behavior, visual quality at mobile/desktop widths, deployment, full WCAG audit.
- M1–M4 and the separate app were not modified.
- Next: publish B1 preview only after the deployment step is authorized/confirmed; then user reviews mobile first and desktop second.


## PSY-2026-12-26-030 — Единая ручная локализация DE/RU для M1–M4 и B1

- Date: 2026-12-26 (Europe/Berlin).
- User clarification: убрать автоматический перевод Google; использовать только встроенный переключатель DE/RU на всех существующих концепциях. Русское название практики в локализации: «Пространство для внутренних измерений» — формулировка по видению психолога.
- Updated files on `design/12-sites-gallery`: `public/sites/m1/index.html`, `m2/index.html`, `m3/index.html`, `m4/index.html`, `b1/index.html`.
- Changes: added Google Translate opt-out metadata and `translate="no"` / `notranslate` markers to each page; preserved native DE/RU toggles; localized visible hero titles/brand labels and browser tab titles to «Пространство для внутренних измерений» in RU mode.
- Commits: M1 `ec6a2c31232dc2dedcb9ab3f57fbbe35f16b32f3`; M2 `f2863ddae8838064e1bb517f26f298dad0ecd473`; M3 `1e00070021d8b57ec6b3d6188b46d74672d6cb45`; M4 `77177ff5a8daf16160d663d56b8f86468fcaed02`; B1 `a8f843eccf4ee22e291705f301148c77bb38d117`.
- Source readback: all five pages contain the opt-out metadata/attributes, native language switch, Russian title string and document-title update.
- Not verified: live GitHub Pages deployment, browser behavior on Android/Chrome, visual fit of the longer Russian title, and complete text-by-text QA of every localized label. The available GitHub actions integration does not expose a workflow-dispatch action in this session; no deployment is claimed.
- M1–M4/B1 visual layouts and other controls were not intentionally changed. No B2–B4/L pages existed in this current set and were not touched.
- Next: trigger the repository's existing Pages publishing workflow, then test native RU mode on each live page and correct any untranslated labels or mobile overflow.


### PSY-2026-12-26-030 addendum — localized footer names

- Follow-up source readback found the practice name still hardcoded in the footer of M3, M4 and B1. Added DE/RU data attributes so these footer instances also switch to «Пространство для внутренних измерений» in Russian mode.
- Additional commits: M3 `ab00954bacc293c59a5c38fd793cc1678c4f0e5a`; M4 `b7e80d088b7290ddeff3e936e737660d2634299f`; B1 `aae5801067b3b45cc8fc19b278a04b21cef82ed1`.


## PSY-2026-12-26-031 — Unified DE/RU localization published

- Date: 2026-12-26 (Europe/Berlin).
- User requested publishing the native DE/RU localization and moving on.
- Triggered the existing GitHub Pages workflow with a controlled comment-only commit to `main`: `c89eb21c207eb84cc79fd68c3987d45197bc590b`. The workflow checks out the latest `design/12-sites-gallery` source; no design branch was merged into main.
- GitHub Actions run #73 / ID `51944610699`: completed SUCCESS. Deploy job and Deploy step succeeded.
- Pages artifact ID `17910483985` downloaded and inspected. Its nested tar contains M1, M2, M3, M4 and B1 HTML; all five contain `translate="no"`, Google notranslate metadata and the Russian practice-name phrase «Пространство для внутренних измерений».
- Published gallery: https://vladkovskii3-collab.github.io/website-psychotherapie/.
- Individual concepts: /sites/m1/ · /sites/m2/ · /sites/m3/ · /sites/m4/ · /sites/b1/.
- Verified: workflow deployment and artifact contents. Not verified: live browser rendering, Android Chrome's actual translation UI behavior, tap-through language toggles and visual fit of long RU text. The Pages site could not be opened by the available browser reader in this session.
- Localization task for the five existing pages is published. Next project step remains B1 visual review/finalization before advancing to B2; M1–M4 remain untouched beyond the approved localization changes.


## PSY-2026-12-26-032 — B1 mobile RU title and M4 RU microcopy repair

- Date/time: 2026-12-26 (Europe/Berlin; work performed after the user's mobile review around 13:03).
- User-reported findings: B1 Russian hero title overflows/clips at the right edge on mobile; M4 has small labels and interface text that do not switch to Russian.
- B1: added a Russian-language-specific heading scale and tighter tracking/line-height, with a separate mobile rule. German typography and other layout rules remain unchanged. Source commit: `37a109519c81f1a38a7946de50d5dc75a6b3e45d`.
- M4: localized navigation labels, palette control accessible names, geometry control group name, hero caption, section indices, missing group-intro sentence, contact details label, waiting-room heading and note; translated the previously German-only individual-session paragraph. Added a shared language application routine for visible text and aria-labels. DE strings and the existing content/design/3D controls remain intact. Source commit: `6ca381279d39638d285be9a211066449d1e01d25`.
- Branch: `design/12-sites-gallery`. Only `public/sites/b1/index.html` and `public/sites/m4/index.html` changed in this repair; M1–M3 were not touched.
- Source readback checks: B1 RU and mobile CSS rules present; M4 language routine present; newly localized strings and labels present; the only equal DE/RU data pairs remaining are the language-neutral navigation identifiers `← M3` and `M4`.
- Not yet verified: real-browser visual rendering after this change, Android Chrome width/font metrics, actual tap behavior, and Pages deployment. Do not mark the visual issue closed until the user checks the live mobile page.
- Next: deploy the repaired source, inspect the Pages artifact, then ask the user to recheck B1 and M4 on phone.


### PSY-2026-12-26-032 deployment confirmation

- Pages trigger commit on `main`: `d8ac37436bb65d0134d6ca9ff5f9c1632e3dc3b0` (comment-only tree, no design branch merge).
- GitHub Actions run #74 / ID `51945665292`: completed SUCCESS; Deploy step succeeded. Run: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/51945665292.
- Pages artifact `17911585890` downloaded and inspected. Nested `artifact.tar` contains B1 and M4; B1 includes both RU heading CSS rules, and M4 includes the new Russian labels, translated paragraphs and `applyLanguage()` handler.
- Published B1: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1/ · M4: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/.
- Deployment and artifact contents confirmed. Real-browser post-deploy rendering/touch QA is still pending; user must recheck the mobile result.


### PSY-2026-12-26-033 — M4 final RU text pass

- User confirmed that the Russian view must contain no German-language UI/copy; all remaining German text should be localized.
- Added RU values and bilingual switching to the two language-group headings, section indices 02/03/04, psychologist credential labels in hero/contact/footer. Existing personal name, email, model identifiers (M3/M4), language abbreviations and practice branding are retained as names/identifiers, not untranslated copy.
- Source: `public/sites/m4/index.html`; commit: `27afad2eef978cab07b6a328ab2ebb868452d180`.
- Static source audit: 53 DE/RU pairs; the only equal pairs are `← M3` and `M4`; no remaining visible German text outside localized values was found in the page body. This is a source audit, not a browser test.
- Deployment pending. M1–M3 and B1 unchanged.


### PSY-2026-12-26-033 deployment confirmation

- Pages run #75 / ID `51946300196` completed SUCCESS; Deploy step succeeded. Trigger commit on `main`: `13b9e25b65674057d8639c0bd4b199e3f4ac3f47`.
- Artifact `17911800139` downloaded and inspected. Published `sites/m4/index.html` contains the added Russian group headings, section labels 02/03/04 and localized credential labels.
- M4 published at https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/.
- Source audit and artifact checks passed. Real-browser visual/tap QA remains for the user's phone. M1–M3 and B1 unchanged.


## PSY-2026-12-26-034 — M4 and B1 accepted; B2 started

- Date: 2026-12-26 (Europe/Berlin).
- User explicitly confirmed that M4 and B1 are satisfactory and should be closed; this is the acceptance point for both concepts.
- Status: M1, M2, M3, M4, B1 — completed/accepted for the current 12-concept gallery stage. No further edits to these concepts unless the user reports a concrete defect or requests a change.
- Next active concept: **B2 — Material Brutalism (Level 2)**.
- Approved B1–B4 family direction remains: architectural/material brutalism, not a recolored minimalism theme. B2 should add stronger material expression (concrete, metal, graphite/steel, surface/light contrast) and carefully selected architectural imagery while staying distinct from B1's simple grid. Do not add 3D/spatial complexity reserved for B3/B4. Reuse the established eight palette options in the same order and DE/RU behavior; Concrete is a suitable default for the material concept.
- Constraints: only one concept at a time; preserve psychologist's confirmed content; do not use user-supplied reference images as production assets without permission; no invented qualifications/services/dates/guarantees. Keep scope lean and avoid broad editor/platform features.
- No B2 source file has been changed in this status update. Next implementation target: public/sites/b2/index.html, then gallery navigation, source/browser QA and user review.


## PSY-2026-12-26-035 — B2 Material Brutalism first implementation

- Date: 2026-12-26 (Europe/Berlin).
- User approved proceeding with B2 based on the second supplied architectural reference: monumental concrete interior, strong perspective, geometric stair forms, natural light and deep shadow. User reference image remains a direction reference, not a production asset.
- Created `public/sites/b2/index.html` on `design/12-sites-gallery`. Visual direction: photographic architectural hero, secondary geometric concrete image, dark material information panel, editorial sections and high-contrast type; intentionally no 3D or advanced spatial animation (reserved for B3/B4).
- Reused the eight shared palettes in the established order with Concrete default, added B2 to the concept navigation inside the B2 page, and added a live B2 link to `public/index.html`.
- Native DE/RU switch, Russian practice name «Пространство для внутренних измерений», no-translate metadata, localized copy, responsive layout, skip link, focus-visible states, reduced-motion handling, descriptive image alt text, image dimensions and lazy loading for the below-fold image are included.
- Architectural images are sourced from Unsplash pages marked free under the Unsplash License; creator/source links are displayed on the page. These are external CDN images, not local repository assets.
- Source commits: B2 create `08a59cbcec1e208c7a21cbb7f5e722dd11e0f0c7`; gallery link `674d7ebae20498500daa2a121f66b6de783bb6e0`; bilingual hero refinement `8d8028fa0e3f561554bc6af6687b3a86b8d9b758`; contrast/interaction refinement `361a27ad34302414dca6305ec9fb3972653282ba`.
- Static source checks: B2 file exists; eight palette controls and Concrete default confirmed; DE/RU switch and page title localization present; Google/browser translation opt-out present; responsive breakpoint, focus-visible, reduced-motion, skip link, alt text, image dimensions, contact links and gallery link confirmed. Theme foreground/background pairs were checked for contrast; all eight primary pairs exceed 4.5:1. Muted text tokens were aligned to theme foreground colors.
- Not performed: actual browser rendering, mobile/desktop interaction test, external image availability/performance verification, screen-reader test, and live Pages deployment. Do not mark B2 accepted yet.
- Next: deploy the current gallery branch through the controlled Pages workflow, inspect the published artifact, then request user visual review. M1–M4 and B1 were not modified.


### PSY-2026-12-26-035 — B2 GitHub Pages deployment

- GitHub Pages run #76 / `51948127405` completed with conclusion SUCCESS. Deploy job and Deploy step both succeeded.
- Trigger commit on `main`: `7e88de57d32f49d102259ec397caeadce4fe1b40` (empty commit to start the controlled workflow; workflow checks out `design/12-sites-gallery`; no design branch merge into main).
- Artifact `17912107505` downloaded and inspected. Nested `artifact.tar` contains `sites/b2/index.html`; verified eight palette controls, Russian practice name, hero image reference, no-translate metadata, skip link, and B2 link in the gallery index.
- Published B2: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b2/ · Gallery: https://vladkovskii3-collab.github.io/website-psychotherapie/.
- Deployment and artifact contents confirmed. Actual browser rendering, Android Chrome/touch behavior, image CDN loading and screen-reader testing are not confirmed. B2 remains a first draft pending user review.


## PSY-2026-12-26-036 — B2 visual revision + cross-concept navigation

- Date: 2026-12-26 (Europe/Berlin). User reviewed B2 on Android and requested a more distinct layout from B1, a coordinated photo composition with selectable image sets, warmer/lighter concrete, stronger light/shadow, and direct B2 navigation from the other concepts.
- Reframed B2 as **Light & Shadow Brutalism**: warm limestone default palette instead of cold concrete grey; directional sunlight, strong shadow shapes and editorial architecture-led hierarchy.
- Rebuilt `public/sites/b2/index.html`: one large hero image, a coordinated two-image architectural diptych, three selectable photo sequences (hero + two supporting views), asymmetric editorial story section, open metric row, two separate language-group cards, and revised contact composition. This replaces B1-like repeated split-section/table layout.
- Preserved eight palettes, native DE/RU switch, no-translate, approved practice/group content, contact details, responsive mobile layout, skip link, focus states, reduced-motion handling, descriptive alt text, image dimensions and lazy loading for below-fold images.
- Photo source pages: Unsplash pages by Anastashia Nadya Angkasa, Claudio Poggio, Margo Evardson and Sylwia Bartyzel; source pages state free use under Unsplash License. All creator/source links are credited on B2. Photos remain external Unsplash CDN assets.
- Added direct B2 navigation from M1, M2, M3, M4 and B1. No other design or content changes were intended in those pages.
- B2 implementation commit: `313389cf4d95d646f42e5e238ebd3289d79b0f85`. Navigation commits: M1 `0529c04f479cd4c7253acaa418a3f6b114741f58`; M2 `d098818d4eb68b53415851b5ef7e954bbde64157`; M3 `dc72ff6327d1f78ae1a7725e7da96a127b6faa00`; M4 `3cbb8fc5e9db6e3e946c9f67ba92e7bda8b96828`; B1 `9e437c73cb741b74cddf418048dae90d67cf7de1`.
- Static checks passed: 8 palettes; Limestone default; 3 photo sequences and 3 controls; all three image targets; DE/RU handler and text; no-translate metadata; responsive/mobile breakpoint; focus-visible; reduced motion; image alt/dimensions; new B2 layout distinct from B1; B2 links present in M1–M4 and B1.
- Not performed yet: live browser visual QA after this revision, mobile touch/photo switching, actual CDN image availability in the user's browser, screen-reader test, and Pages deployment. Do not mark B2 accepted yet.
- Next: deploy current `design/12-sites-gallery` through the controlled Pages workflow, inspect the artifact, then ask the user to review the revised B2 and confirm whether the warmer Limestone direction works.


### PSY-2026-12-26-036 — revised B2 deployment evidence

- GitHub Pages run #77 / `51949736616` completed with conclusion SUCCESS. Deploy job completed successfully.
- Trigger commit on `main`: `ae1522aa8e20a856b5b233ea0572ff98c213bac4`. Workflow checks out `design/12-sites-gallery`; no design branch merge into main.
- Artifact `17913021355` downloaded and inspected. `artifact.tar` contains B2 and M1–M4/B1. Confirmed revised B2 Limestone default, three photo sets, photo controls, both paired image targets, native DE/RU, no-translate, and new story/framework lower layout. Confirmed `href="../b2/"` in M1, M2, M3, M4 and B1.
- Published B2: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b2/ · Catalog: https://vladkovskii3-collab.github.io/website-psychotherapie/.
- Artifact/deployment confirmed. Real browser rendering, Android touch behavior, live CDN image availability and screen-reader testing remain unverified. B2 is still pending user review.

## PSY-2026-12-26-036 — B2 visual redesign after mobile review

- Date: 2026-12-26 (Europe/Berlin).
- User reviewed B2 on Android and requested a more distinctive lower-page grid than B1, a coordinated main + secondary architectural photo composition, selectable photos, a lighter warmer stone palette with stronger daylight/shadows, and verified navigation from other concepts.
- Reframed B2 as **Light & Shadow Brutalism**. The first large image is now a warm, sunlit architectural passage; a second fixed wide image shows illuminated concrete balconies; a three-image selector switches the main hero photograph and caption without opening a separate viewer.
- Replaced the previous repeated two-column text layout with a new composition: asymmetric hero, large photographic pair with dark text panel, image-selector strip, split editorial content, oversized single group-size statement with language-group cards, and separate contact block.
- Default palette changed from cold concrete grey to warm limestone (#e9e3d8). Eight B2 palettes retained with warm-white, sand, sage, terracotta, night, blue-stone and charcoal alternatives. Primary foreground/background contrast measured 6.16:1 minimum across all eight palettes.
- B2 imagery uses three separate Unsplash images, each with a distinct photo ID and photographer/source credit; none reuse B1 image URLs. Sources are marked free to use under Unsplash License: Anastashia Nadya Angkasa, Kto.to. Radek, Sylwia Bartyzel.
- Navigation verification: catalog links to B2; M1, M2, M3, M4 and B1 each already contain a direct B2 navigation link; B2 links back to M1–M4 and B1. These existing links were verified and not duplicated or needlessly edited.
- B2 source commit: 022f96214a42b3802d750f74b52db85dbff59308; gallery refinement commit: 8dc9e6f49fc1d6bf1706f5177b1f306f4b9e98b8.
- Static checks: eight palette controls; three distinct photo IDs; native DE/RU switch; translated title/captions/alt text; no-translate metadata; B2 links across all six pages and catalog; responsive breakpoints; focus-visible; reduced motion; phone/email links. No B1 image IDs reused. Palette contrast checks passed.
- Not performed: actual browser/Android test after this revision, CDN image load test on device, touch test, screen-reader test, and new GitHub Pages deployment. Current live B2 still shows the previous deployed version until the next deployment completes.
- Next: deploy this revision, inspect the Pages artifact, then ask the user to re-check B2 on Android. M1–M4 and B1 source files were not changed.

### B2 redesign deployment — GitHub Pages run #78

- Run: 51950637656; status completed; conclusion SUCCESS. Deploy job succeeded.
- Trigger commit on main: 3db1da4aca75702f2b615f71fe8e4d35d55f51e8. Workflow checks out design/12-sites-gallery; no merge into main.
- Artifact ID: 17912927774. Downloaded and inspected nested artifact.tar. Verified ./sites/b2/index.html (29,585 bytes) contains Light & Shadow hero, Limestone default palette, all three photo IDs, image selector, Russian practice name and links back to M1–M4/B1.
- Published B2: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b2/
- Deployment and artifact contents confirmed. Browser rendering and real Android/touch interaction after this revision remain untested.

## PSY-2026-12-26-037 — B2: восстановление оригинального текста и новая editorial-сетка

- Date: 2026-12-26, Europe/Berlin.
- User feedback after Android review: the light limestone direction is approved in principle; assistant-invented copy replaced the psychologist's real text; the secondary architectural photo looked identical to the selected hero image; lower-page grid remained too close to B1.
- Loaded and applied current Notion design skills: Brutalist & Neo-Brutalist Web Design, Grid Architect, Color System Designer, Typography Director, Visual Style & Material Designer, Web Art Director, Frontend Design, Accessibility Auditor, and Web Design Guidelines. Downloaded Web Design Guidelines bundled command.md and AGENTS.md.
- Restored the exact German short and extended psychologist-authored group-therapy text from the project's content specification. Removed invented B2 promotional copy ("Material Brutalism — eine Studie…", "Schwere Formen. Leichtes Licht.", and "Die Architektur bleibt…"). Existing Russian text remains an editorial translation, not a newly approved psychologist translation.
- Replaced the lower B1-like numbered side-rail sections with a distinct B2 editorial structure: full-width oversized therapy heading; dark quotation panel using the psychologist's short original paragraph; two-column extended copy; three-part horizontal metrics; offset paired language cards; separate note.
- Replaced the fixed secondary image with a different photograph: Kto.to. Radek, “A view through concrete pillars into a courtyard with dark walls and warm light” (Walden 7, Barcelona), Unsplash photo ID photo-1795257854646-866a15a7d5eb. Hero image selector retains three unique photos; the second photo is now visibly distinct even when the hero is set to image 02. Photo creator credit already present in footer.
- Main image remains selectable from three unique thumbnails; removed hidden duplicate gallery-main image node that unnecessarily loaded a repeated hero image. Added explicit width/height to all thumbnails.
- Changed page title to “B2 · Licht und Raum” to remove redundant technical concept tagline from the browser title.
- File: public/sites/b2/index.html only. Source commits: d662a5df9377f6cada5b41cf84f4d349c6863f40; 4c5fed77195b423385877bcb0ea06429f466cd66.
- Static source checks passed: exact German original copy, removal of assistant-invented copy, distinct story image, three unique selector photos, no duplicate hidden gallery image, image dimensions, new grid differs structurally from B1, DE/RU switch, no-translate metadata, responsive breakpoints, reduced motion, skip link, navigation to M1–M4/B1 and catalog → B2. B1 source SHA unchanged.
- Not yet performed: browser rendering after this revision, Android touch/photo switching test, external image fetch on device, screen-reader audit. No new GitHub Pages deployment at time of this entry.
- Next: deploy current design branch, inspect Pages artifact, then user checks B2 on Android. Do not modify M1–M4 or B1.

### B2 redeploy trigger — queued

- Trigger commit on main: 891c9baf0af0e3cec3fed9f4a6b2effd81232d76 (comment-only tree; no design branch merge).
- GitHub Pages run #79 / 51952083521: queued; deploy job queued. Not yet a successful deployment.
- Run URL: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/51952083521
- Wait for run completion, inspect artifact, then update deployment status. Do not tell the user the live page is updated until success is confirmed.

### B2 corrected version published — GitHub Pages run #79

- Run #79 / 51952083521 completed with conclusion SUCCESS; deploy job and Deploy step succeeded.
- Trigger commit on main: 891c9baf0af0e3cec3fed9f4a6b2effd81232d76. Workflow checks out design/12-sites-gallery; no design-branch merge into main.
- Artifact ID: 17913203369. Downloaded and inspected nested artifact.tar. Published ./sites/b2/index.html contains the restored short and extended German psychologist copy, removed invented copy, the distinct secondary photo ID photo-1795257854646-866a15a7d5eb, new editorial therapy/group layout and all three photo selector IDs.
- Published URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b2/
- Artifact content verified. Real browser rendering, Android touch/photo switching and CDN image availability on the user's device remain untested.

### B2 final hero copy adjustment and deployment — Pages run #80

- Replaced the invented hero slogan “Licht formt den Raum” with the actual service title “Psychodynamische Gruppentherapie”; removed the duplicate short quote from the hero. The psychologist's short quote remains in the dedicated quote panel below the fold.
- Source commit: 3c209a0aa87b857ddae1b03c33d43b1103f7080b.
- Trigger commit on main: 444a96c4aef728b7e9c5a36331ff0b5bc8f6175e. GitHub Pages run #80 / 51952307611 completed SUCCESS; deploy job and Deploy step succeeded.
- Artifact ID: 17913737576. Downloaded and inspected nested artifact.tar. Confirmed the actual hero heading, absence of old slogan, exact psychologist-authored German copy, distinct second photo and new B2 editorial grid.
- Published URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b2/
- Artifact verified; actual Android/browser rendering and touch/photo switching remain untested.

### B2 hero responsive correction — 2026-12-26

- User reviewed the live B2 on Android and reported two issues: on desktop the hero image covers/overlaps the heading; on mobile the heading “Psychodynamische Gruppentherapie” is too long/oversized.
- Changed only `public/sites/b2/index.html` (source commit a706493d26b626947fe78c794553140d72034cfd).
- Desktop grid now uses zero-minimum fractional columns and a narrower responsive title size to prevent the long word from overflowing into the image column. At tablet/mobile widths (<=900px), hero becomes a single-column stack, with the heading above the image. At <=600px, title scales down to 34–54px rather than the previous 52–82px; hero image height is responsive.
- Trigger commit on main: 7c0bf9619fb3ee741347e7dbbd329677d56d7713. Pages run #81 / 51953158536 created and queued at time of log. Deployment not yet confirmed.
- No other concept files modified. Next: verify run #81 and inspect artifact, then ask user to recheck B2 on phone and desktop.

- Deployment follow-up: GitHub Pages run #81 / 51953158536 completed SUCCESS; deploy job and Deploy step succeeded. Artifact 17914535083 downloaded and inspected. Published B2 artifact contains desktop fractional columns with minmax(0), <=900px single-column stack, <=600px reduced heading clamp(34px,8.8vw,54px), and responsive image height. Published URL remains https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b2/. Static artifact checks passed; no actual browser screenshot was rendered in this environment.


### B2 palette alignment and freeze — 2026-12-26 14:25 Europe/Berlin

- Пользователь одобрил B2 и попросил перед заморозкой привести палитру к тому же виду, что на предыдущих сайтах.
- Изменён только блок палитры в `public/sites/b2/index.html`: восемь существующих B2-тем сохранены, но swatches теперь квадратные, с диагональным разделением двух цветов, общими размерами/интервалами и обводкой выбранного варианта как в B1/M4. Текущие B2 цветовые значения и тема Limestone по умолчанию не менялись.
- Source commit: 1541eb8eb9252c2c968c4b609d6ff53d64ad49a5.
- Статическая проверка исходника: 8 theme buttons; 8 diagonal gradients; square swatches; existing theme keys and switching script preserved. Другие концепты не изменялись.
- Следующий шаг: опубликовать B2, проверить артефакт Pages и заморозить B2 после подтверждения пользователя. Затем перейти к B3.


#### B2 palette alignment — deployment confirmed and concept frozen

- GitHub Pages run #82 / `51954342623` completed SUCCESS. Deploy job and Deploy step both succeeded.
- Trigger commit in main: `7c963808abc960d9dc8e3b2ec38a7419f771fb48`; source branch remains `design/12-sites-gallery`, no design-branch merge into main.
- Artifact `17914786284` downloaded and inspected. Published `sites/b2/index.html` contains 8 palette controls, 8 diagonal split gradients, square swatches and shared spacing/selected-state styling. Existing B2 theme names, colors, default Limestone selection, theme switching and persistence remain intact.
- B2 URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b2/.
- User approved B2's design and requested only the palette presentation to match earlier sites. B2 is now frozen; no further changes without explicit request. Next concept: B3.
- Deployment and artifact contents verified. No live browser screenshot, touch test or device-level rendering test was performed by the agent. User has already checked the live B2 layout; this final palette update was verified through the published artifact.
- Source commit: `1541eb8eb9252c2c968c4b609d6ff53d64ad49a5`; Activity Log commit preceding this confirmation: `dd7c773b74669b908922a9184949789293e2aef0`; Project Context commit preceding this confirmation: `4b662b700dc48a517bdfadb69cd93ec47df29c93`.


### Deferred polish backlog before psychologist presentation — 2026-12-26 14:30 Europe/Berlin

User explicitly asked to pause cosmetic fixes on completed concepts, record them as additional changes, and continue with B3.

Deferred items (do not interrupt B3 implementation; address in final cross-site QA before presentation):
1. M1 Russian localization: the payment phrase `Alle Kassen und privat` is not translated in the Russian view. Review the DE/RU text mapping and choose an accurate Russian equivalent without changing the underlying payment fact.
2. Cross-site navigation: links between concepts are broken on some sites. Audit all navigation links in M1–M4 and B1–B2, verify targets and relative paths, and repair only after the remaining concepts are built or when needed to prevent blocking navigation during review.
3. Run a unified final QA for language switching, navigation, responsive layouts and contact/payment facts across all 12 concepts before sharing with the psychologist.

Scope: backlog only. No site code changed for these items. Current active concept is B3 — Spatial Brutalism (Level 3): concrete interior/room compositions, perspective, directional light and shadow, layered architectural depth. Keep it distinct from B2's photography-led Light & Shadow Brutalism and B4's advanced digital/3D motion. No B3 source file exists yet at this checkpoint.

Schedule intent from user: finish concepts today/tomorrow and present the result to the psychologist. Prioritize concept completion over non-blocking cosmetic polish; reserve a focused final QA/fix pass before presentation.


### B3 — Spatial Brutalism — first implementation — 2026-12-26 14:45 Europe/Berlin

- User asked to make B3 clearly distinct from B2 and specifically encouraged exploring geometry beyond the square/rectangular language used across earlier sites: diagonal transitions, triangles and unusual forms.
- Created `public/sites/b3/index.html` on `design/12-sites-gallery`.
- Visual direction: **Spatial Brutalism — Planes in Perspective**. The hero is an original inline SVG architectural volume rather than another architectural photograph. It uses intersecting planes, a diagonal cut-out stage, a floating triangular accent, perspective edges and directional light/shadow. Section transitions and supporting geometry use slanted clipping, triangular shapes and rotated planes instead of repeating rectangular cards.
- The concept deliberately differentiates B3 from B2: B2 is photography-led Light & Shadow Brutalism; B3 is a constructed spatial composition with no hero photography. B4 retains advanced 3D/motion scope.
- Preserved confirmed German group-therapy copy, Russian editorial equivalents, contact details, 18+ audience, group size 3–9, separate RU/DE groups and pre-meeting/start-condition note. No new service, qualification or date added.
- Preserved the eight shared palette choices in the same order, native DE/RU toggle, language-specific document title, navigation links to M1–M4 and B1–B3, responsive mobile composition, and prefers-reduced-motion fallback.
- Source commit: `12a87f5fbda9a548d92d26de8a433eb1ee43a29f`.
- Gallery link commit: `2bef0ead8bbc0d8bb830664ffb884b4d1e29afd2`.
- Static authoring checks at creation: 8 palette controls; 30 DE text mappings; 9 polygon/clip-path declarations; one inline SVG architecture; no external hero image. Browser rendering, Android touch behavior, screen-reader/keyboard testing and Pages deployment are not yet verified.
- B3 is a first draft for user visual review, not frozen or approved. Next: inspect the live draft on phone and desktop, then refine only against concrete feedback. Do not modify B1/B2 or M1–M4.


#### B3 first draft — GitHub Pages deployment confirmed

- Pages run #83 / `51956851029` completed with conclusion SUCCESS. Deploy job and Deploy step both succeeded.
- Artifact `17915595990` (`github-pages`) was created for the successful run.
- Published B3 URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b3/.
- Published gallery URL: https://vladkovskii3-collab.github.io/website-psychotherapie/.
- Source commit: `12a87f5fbda9a548d92d26de8a433eb1ee43a29f`; gallery link commit: `2bef0ead8bbc0d8bb830664ffb884b4d1e29afd2`; deploy trigger commit: `ddf9b311927330965461abffc85890200705be2e`.
- Deployment success is confirmed by Actions status and job steps. Live browser visual rendering and real-device interaction have not been independently tested. User review is required before B3 can be accepted/frozen.


### B3 — hero contrast and selectable geometry — 2026-12-26 15:10 Europe/Berlin

- User confirmed the overall B3 direction and reported a real responsive/color issue: the main title overlaps the dark spatial object and loses contrast in several palettes. User requested selectable central forms, similar to M4.
- Updated only `public/sites/b3/index.html` on `design/12-sites-gallery`.
- Hero now uses two equal, min-width-safe columns with a smaller fluid title scale and no intentional title/object overlap. At tablet/mobile breakpoints it becomes a single-column stack. This resolves the screenshot's title collision structurally rather than trying to compensate with palette-specific text colors.
- Added five selectable SVG geometry variants in the central stage: cube (default), tetrahedron, diamond/rhombus, sphere, and torus. Selection updates the active SVG group and button state; choice persists in localStorage under `b3-shape`. Existing eight palettes and native DE/RU remain intact.
- Added reduced-motion-compatible short transition; existing prefers-reduced-motion rule disables animation. No changes to B1/B2/M1–M4.
- Source commit: `09b3dafefda1076d29ce18ae70baa603af9d3cd9`.
- Static source checks: five geometry controls and five SVG variants present; title sizing and two-column grid correction present. Live browser rendering and real-device interaction still need visual QA.
- Next: deploy B3 update, inspect artifact, ask user to verify the title no longer crosses the geometry and all five shapes switch correctly on mobile/desktop.


#### B3 refinement — Pages deployment confirmed

- GitHub Pages run #84 / `51957670354` completed SUCCESS. Deploy job and Deploy step succeeded.
- Artifact `17916180401` (`github-pages`) created successfully.
- Updated preview: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b3/.
- Deployment status is confirmed. Browser rendering and actual Android/desktop interaction are not independently verified; user visual review remains necessary.


### B3 — final RU labels and decorative triangle layering — 2026-12-26

- User reviewed the new geometry selector and identified two remaining issues: several German UI labels remained visible in Russian mode, and the decorative triangle on the middle geometry card covered paragraph text.
- Updated only `public/sites/b3/index.html` on `design/12-sites-gallery`.
- Added DE/RU strings for remaining section indices, geometry-card indices, stage label, form selector label, and SVG accessible title/description. Existing text translations remain unchanged.
- Moved decorative shapes behind card copy using explicit stacking order; reduced the center triangle and shifted it down/right with lower opacity. Text is now above decorative geometry at desktop and mobile widths.
- Source commit: `545f86e822341e73875debb048ac5054d25e0b48`.
- Static scan found remaining unpaired text only for navigation codes, neutral metadata, contact details, and numeric metrics (not untranslated German prose). No browser-based test performed yet.
- Next: deploy, inspect artifact, then user visual QA before B4.


#### B3 final localization/card overlap deployment confirmed

- GitHub Pages run #85 / `51958784820` completed SUCCESS; deploy job and Deploy step succeeded.
- Artifact `17916201725` downloaded and inspected. Published `sites/b3/index.html` contains all newly added Russian section/card labels, the Russian form-selector label, five geometry variants, and the card stacking/reduced-triangle CSS.
- Updated preview: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b3/.
- Deployment artifact is verified. Real browser/device visual testing is still pending; ask user to confirm the visible fixes on the live page.


## PSY-2026-12-26-B4-001 — B4 Digital Brutalism first draft

- Date: 2026-12-26 (Europe/Berlin).
- User confirmed B3 is complete and asked to proceed to B4.
- Direction: **Digital Brutalism / Kinetic Architecture** (Level 4). Distinguish from B1's exposed concrete structure, B2's photography-led material/light treatment and B3's static perspective geometry. B4 uses a constructed CSS 3D assembly of offset concrete/metal planes, a suspended crossbar and orbiting wire rings; slow motion and three user-selectable structural states (open, compressed, suspended) make motion/interaction the signature rather than another static hero object.
- Source created: `public/sites/b4/index.html` on `design/12-sites-gallery`.
- Gallery entry enabled in `public/index.html`.
- Preserved eight shared palette choices and their order, native DE/RU switch, localized practice name, existing confirmed therapy copy/facts, contact details, responsive layout, visible focus, and reduced-motion fallback. No new services, dates, qualifications, promises or testimonials.
- B4 uses CSS 3D and lightweight CSS motion; no external hero photo and no third-party image asset.
- Source commits: B4 `047133de3ec078bf5c486fa09c580adc636b4087`; gallery link `015f86adb22919889ff194cc658f253006bd4675`; final RU label correction `c2c72ec8d40e86f121577112d7a2104165d41698`.
- Static checks: eight palette controls, three structural states, CSS 3D transforms, slow motion keyframes, prefers-reduced-motion fallback, DE/RU labels, and gallery link present. No browser rendering, device interaction, keyboard or screen-reader QA performed yet.
- Status: first draft, awaiting user visual review. Next: deploy and inspect the published artifact, then ask for mobile/desktop review before treating B4 as accepted.


#### B4 first draft — GitHub Pages deployment confirmed

- Pages run #86 / `51960177217` completed SUCCESS; deploy job and Deploy step succeeded.
- Artifact `17916966706` downloaded and inspected. The published archive contains `sites/b4/index.html` and the gallery link. Artifact checks: 8 palette controls, 3 structural-state controls, Russian label for the digital-brutalism stage, CSS 3D assembly, and reduced-motion fallback are present.
- Published B4: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b4/.
- Published gallery: https://vladkovskii3-collab.github.io/website-psychotherapie/.
- Deployment and artifact contents are verified. Actual browser/device rendering, touch interactions and desktop/mobile visual QA remain pending user review.


## PSY-2026-12-26-B4-002 — B4 concept and composition redesign

- Date: 2026-12-26 (Europe/Berlin).
- User reviewed the first B4 draft and said it felt too similar to B3 with one added 3D figure; the 3D assembly looked crude. User liked the general atmosphere but requested a stronger concept, better organization, and floating fragments/shapes across the site.
- Reworked only `public/sites/b4/index.html` on `design/12-sites-gallery`.
- New direction: **Fragmented Digital Brutalism** — a kinetic architectural installation. Replaced the crude stacked-slab assembly with a faceted 3D core, four hard-surface planes, three floating metallic/copper shards and intersecting orbital rings. Added six independent floating fragments within the hero stage and nine low-opacity drifting fragments distributed vertically through the full page.
- Reorganized the hero grid to give title and 3D composition separate responsive space; reduced title scale and added robust wrapping; mobile/tablet layout explicitly stacks the title and stage to prevent overlap.
- Kept the three structural states, eight shared palettes, native DE/RU, existing approved copy/facts, contact details, motion pause, and prefers-reduced-motion behavior. Floating pieces are decorative and pointer-inert; no external imagery or additional dependencies.
- Source commit: `eec738a62a2657b9c90994576109645c37561970`.
- Static source readback confirms the new facets/shards, 9 full-page debris elements, 6 stage fragments, 3 structure states, 8 palette controls, responsive stack and reduced-motion rules. This is source-level verification only; no actual browser/device render or motion-performance test has been performed.
- Status: revised B4 draft, awaiting deployment and user review. Do not alter B1–B3 or M1–M4.


#### B4 fragmented architecture redesign — Pages deployment confirmed

- Pages run #87 / `51960845256` completed SUCCESS; deploy job and Deploy step succeeded.
- Artifact `17916942019` downloaded and inspected. Published `sites/b4/index.html` is 35,712 bytes and contains 9 full-page drifting debris elements, the stage fragment layer, 4 faceted planes, 3 shards and reduced-motion rules.
- Updated B4 URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b4/.
- Deployment and artifact contents verified. Actual browser/device rendering, touch behavior, visual overlap and animation performance are still unverified and require user review.


## PSY-2026-12-26-B4-003 — Palette-linked 3D materials and motion optimization

- Date: 2026-12-26 (Europe/Berlin).
- User reviewed B4 on mobile across several palettes. The page composition was accepted, but the 3D assembly remained nearly the same grey/graphite color across themes; user also reported lag during fast scrolling/navigation and a ChatGPT app crash during review.
- Changed only `public/sites/b4/index.html` on `design/12-sites-gallery`.
- Added dedicated material tokens for all eight themes: metallic highlight, mid-tone, dark base, warm metal and ring tint. Applied these variables to the 3D core, four facets, three shards, orbital rings and floating stage fragments so the sculpture now follows the selected palette instead of staying grey.
- Reduced rendering cost: removed drop-shadow filters from moving 3D/debris elements; reduced visible page debris to five; reduced visible stage fragments to three on desktop and two on mobile; slowed assembly/orbit/fragment motion; constrained the stage paint/layout area; and tied the page-wide decorative motion to the existing pause control. Existing reduced-motion support remains.
- Kept the eight palettes, DE/RU, composition, structural states, content and all other concepts unchanged.
- Source commit: `5b50a0f4c62a490c8a80dd48f9e89c847bbc58da`.
- Static source checks passed: material token sets exist for all eight themes; facets and shards use palette variables; pause control now covers page-wide motion; reduced-motion and mobile fragment limits remain; all eight palette controls remain. No actual browser profiling, device GPU measurement or live visual verification has been performed.
- Next: publish the update, then ask user to check whether the sculpture colors track the palette and whether scrolling feels smoother. Do not claim performance improvement is measured until device testing.


#### B4 palette-linked 3D materials and motion optimization — deployment confirmed

- GitHub Pages run #88 / `51961784000` completed SUCCESS; deploy job and Deploy step succeeded.
- Artifact `17917536241` downloaded and inspected. Published `sites/b4/index.html` contains all eight theme-specific material token sets, palette-driven 3D facets/shards and the motion pause integration.
- Updated B4 URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b4/.
- Deployment and artifact contents verified. Actual browser rendering, GPU/scroll profiling and subjective device performance remain unverified; user needs to check whether the sculpture changes color with each palette and whether scrolling is smoother.


## PSY-2026-12-26-B4-004 — Restore floating details

- User confirmed the B4 palette/material update and noted the page now scrolls without the previous lag, but the small floating details across the page were part of the concept and should return.
- Restored all 9 page-wide debris elements and all 6 stage fragments on desktop and mobile in `public/sites/b4/index.html`.
- Kept performance-oriented changes: no drop-shadow filters on moving details/facets, slower motion timings, paint/layout containment, and reduced-motion support. Palette-linked 3D material colors remain intact.
- Commit: `46e0981438d0255081361192cb0b7d1142d682c1`.
- Static source checks: 9 debris and 6 stage fragments are present; hide rules removed; filter removal and palette tokens preserved. Device performance after restoring details is not yet verified.
- Next: deploy and have user confirm the detail density/performance, then proceed to L1 as the next concept.


## PSY-2026-12-26-L1-003 — Restore approved copy, palette and mobile layout

- User feedback: overall L1 Lost Places concept is approved; the acid yellow/orange/white combination was not. The third light grey/sage swatch is preferred as the default. User wants the shared eight-theme palette used across the other concepts.
- User approved the Drapetsona factory imagery but rejected the palace, hospital and church photo choices. Those locations are removed from the active photo selector for now; the factory series remains the only visible/active series. User will choose the remaining photos.
- Replaced the invented hero slogan with the approved title “Räume für innere Bewegung” and subtitle “Psychotherapeutische Praxis in Mainz.” Confirmed and retained the complete four-paragraph original German group-therapy text from the psychologist's supplied copy. Removed invented editorial slogans from the photo chapter, group section labels and contact section.
- Changed display type from Playfair Display to Cormorant Garamond; retained DM Sans body and DM Mono labels.
- Replaced the 3-color palette with eight theme variants (opaline, sage, night-teal, wine, blue, clay, concrete, steel), defaulting to light sage-grey; palette controls remain visible on mobile.
- Improved mobile hero and story image sizing; palette selector event handling is scoped to palette controls.
- Files changed: only `public/sites/l1/index.html` on `design/12-sites-gallery`. Latest commit: `739f5bfc48519d5842b4e912dd52140b473a1874`.
- Static readback confirms the approved text and UI state. No browser/device screenshot test was available; mobile image appearance remains to be verified by the user.
- Next: trigger Pages deployment. Do not add unapproved photos; wait for user's selected images.


### L1 correction deployment — confirmed

- GitHub Pages run #94 / `51976852008` completed SUCCESS. Checkout, Configure Pages, Upload gallery and Deploy all succeeded.
- Artifact: `github-pages` / `17922972073` / 97,507 bytes.
- Trigger commit: `9e1a8ad36a9b9486edc064889500bf1559adcc5c`; deployed source branch: `design/12-sites-gallery`; latest L1 code commit: `739f5bfc48519d5842b4e912dd52140b473a1874`.
- URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l1/.
- Deployment success does not confirm actual browser rendering or mobile image appearance. User review remains pending. Do not select replacement palace/hospital/church photos until the user supplies them.


## PSY-2026-12-26-L1-JALOWKA-001 — Add user-selected Jałówka photo series

- User supplied eight Wikimedia Commons gallery screenshots for the ruins of Saint Anthony's church in Jałówka, Poland, and explicitly selected the first image (Mateusz Koc) as the hero. The other seven are to be distributed through the L1 photo essay.
- Updated only `public/sites/l1/index.html` on `design/12-sites-gallery`. Jałówka now has an eight-image sequence; the first image is the main/hero image when the Jałówka location is selected. The remaining seven are assigned across the story image, mosaic and lower atmospheric photo sections. Other location series are unchanged.
- Sources use Wikimedia Commons `Special:FilePath` URLs and each image's Commons file page is linked in the photo credits. Visible credits include the author and license details shown in the supplied Commons screenshots. Russian captions/credits were added.
- L1 source commits: `c9adec0b2c3e0a5fee1e13f232f8822aa2bec8ed` (photo sequence) and `03430392a3c36462c5da023db4b89ef2a344bd28` (RU credits).
- Static source readback confirms eight Jałówka photos, first-photo hero mapping, distribution of the remaining seven, and no edits outside L1. External image loading, author/license metadata for every individual Commons file, and actual mobile/desktop browser rendering remain to be verified; this is not visual acceptance.
- Next: run the existing controlled GitHub Pages deployment workflow, then verify deployment and have the user review the Jałówka hero and all seven supporting images.


### PSY-2026-12-26-L1-JALOWKA-001 — GitHub Pages deployment confirmed

- Pages run #107 / ID `51986292156` completed `completed / success`; Checkout, Configure Pages, Upload gallery and Deploy all succeeded.
- Artifact: `github-pages` / ID `17926977877` / 100,507 bytes.
- Trigger commit on `main`: `637c6479072bdb9736a91134ed2959bb9edbe72e`; deployed source branch: `design/12-sites-gallery`; L1 photo-series source commit: `03430392a3c36462c5da023db4b89ef2a344bd28`.
- Public URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l1/.
- Workflow and artifact are confirmed. Actual browser rendering, external Commons image loading, attribution display, and Android/desktop visual QA are not independently verified. User review remains required.


## PSY-2026-12-26-L1-IMG-001 — Repair Drapetsona image assets (started)

- Date/time: 2026-12-26T20:00:00+01:00 (approximate; Europe/Berlin)
- Status: started
- Action: Diagnose and repair the eight-image Drapetsona series in L1 after the owner reported that some photographs do not display.
- Purpose: Restore all eight approved photographs without changing L1 layout, copy, palette, other locations, or M1–M3.
- Scope: branch `design/12-sites-gallery`; `public/assets/drapetsona/`; `public/sites/l1/index.html`; later, controlled Pages trigger via the existing `main` workflow if source checks pass.
- Evidence: source inspection found malformed/truncated Base64 assets among the Drapetsona image files; the page references these files through `.b64` fetch/decode logic. The repository branch head before changes was `b49375360b790b5c704232c9b0f02ab909218a21`.
- Planned repair: replace the damaged image payloads with optimized binary WebP files derived from the owner-approved original uploads; preserve the three already valid assets and all eight photo order/roles.
- Checks performed: inspected the L1 asset mapping, decoded the current Base64 payload headers/lengths, inspected the uploaded original image files and confirmed the selected six-image sequence plus photos 38 and 46.
- Not checked: browser rendering, actual GitHub Pages delivery, Android/desktop visual QA, and final user acceptance.
- Next: write and verify repaired assets/source on this branch, append completion evidence, then trigger and inspect the existing Pages workflow.


## PSY-2026-12-26-L1-IMG-001 — Drapetsona asset repair blocked at binary transfer

- Date/time: 2026-12-26T20:20:00+01:00 (approximate; Europe/Berlin)
- Status: blocked
- Action: Completed source-level diagnosis of the L1 Drapetsona photo failures; attempted to prepare replacements from the owner-approved original uploads.
- Purpose: Restore the eight approved photographs without changing L1 layout, copy, palette, other locations, or M1–M3.
- Scope: branch `design/12-sites-gallery`; `public/assets/drapetsona/`; `public/sites/l1/index.html`.
- Evidence: Base64 payloads for `01-main.webp.b64`, `02-bridge.webp.b64`, `03-roof.webp.b64`, `04-interior.webp.b64` and `06-bw-interior.webp.b64` are malformed; `05-exterior-dusk.webp.b64`, `07-photo38-silo.webp.b64` and `08-photo46-interior.webp.b64` decode as WebP. The current HTML already has an error path but no usable recovery source for malformed payloads.
- Result: No site asset, HTML or deployment source was changed in this attempt. Replacement WebP files were prepared in the working container, but the available GitHub connector exposes text/blob APIs only and the prepared local binary bytes were not transferred into GitHub. The earlier assistant message saying the fix was being applied should not be read as a completed repair.
- Checks performed: inspected the eight current asset files and all eight source image uploads; verified the three working Base64 files by their RIFF/WEBP headers and file lengths; identified five damaged payloads.
- Not checked: browser rendering, live Pages delivery, Android/desktop visual QA, and final user acceptance.
- Next: use a supported binary upload path to commit the five repaired assets, verify their WebP signatures after GitHub readback, then deploy and inspect the published L1 page.


## L4 — STRATA / Layered Architecture Study — 2026-12-27

- L4 implemented as the fourth and final Lost Places concept. The direction is an interactive architectural survey atlas, not another photo archive, corridor tour, or 3D object.
- New file: `public/sites/l4/index.html`; catalog updated at `public/index.html`; design passport: `docs/L4_DESIGN_PASSPORT.md`.
- Core interaction: three orthographic views (section, floor plan, elevation); independent structure/traces/regrowth layers; three light presets; 0–100 analysis-overlay slider; 12 shared palette themes; DE/RU toggle.
- Visual language: archival paper, survey grid, architectural ink, blueprint blue, oxidized-rust accent; Newsreader / DM Sans / DM Mono. The architectural SVG is an abstract original diagram, explicitly not a real location or historical survey. No external image assets or 3D/WebGL dependency.
- Practice content uses confirmed details only: adults, 3–9 participants, separate German/Russian groups, personal preliminary meeting, Mainz, email/phone and Monday phone availability, Alle Kassen und privat. No dates, street address, guarantees, or building history invented.
- Scope isolation: no changes to M1–M4, B1–B4, L1–L3.
- Source commits: L4 page `334fdf15af8611604f11e7041d559eb3ba4bb52e`; copy/initial-layer correction `b9419c3a4be2a4af863179698b699729b05bc77c`; catalog `552855c3d7bd8c8f0b5ba132625fea3c0b49229a`; passport `ae19dfebe9e623c77260efbe7f6cde17f3f6b199`.
- Static code review and deployment are pending. Need validate HTML/JS, controls, accessibility, responsive behavior, reduced motion, then publish using existing Pages workflow. User review on Android and desktop remains mandatory; do not call L4 accepted based on source commit or deployment alone.


### L4 STRATA — Pages deployment confirmed — 2026-12-27

- GitHub Actions run #149 / ID `52067947922` completed `success`; all 11 steps succeeded, including the dedicated L4 validation step and Deploy.
- Artifact `github-pages` ID `17958802917` downloaded and inspected. Archive contains `./sites/l4/index.html` (34,065 bytes) and root `./index.html`; catalog contains the active `./sites/l4/` link.
- Artifact inspection confirms all 3 view modes, all 12 theme tokens, DE/RU content, and L4 catalog entry. Dedicated workflow validation also confirms 3 views, 3 layers, 12 palettes, reduced-motion/focus hooks, catalog link and Node.js inline-script syntax.
- Published URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l4/ . Catalog: https://vladkovskii3-collab.github.io/website-psychotherapie/ . Workflow: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52067947922 .
- Actual live browser URL could not be independently fetched from this environment (DNS/network restriction). Local Chromium screenshot attempt timed out. Do not claim real browser/device visual QA or user acceptance. User should review on Android and desktop and test every control.


## L4 AFTERIMAGE — replacement of rejected STRATA draft — 2026-12-27

- User reviewed L4 STRATA on mobile and rejected it: architectural illustration did not read as an abandoned building, visual grid repeated M/B design language, and controls did not provide meaningful value. STRATA is superseded and must not be restored.
- New direction: **AFTERIMAGE — Interactive Darkroom / Photo Archive**. The photograph is the interface material, not a background/hero or standard gallery. Visual language: charcoal darkroom, warm paper print, safelight orange, Space Grotesk + IBM Plex Mono, perforated film rail; distinct from L1 photo stories, L2 room rail, L3 single poster.
- New interactions: six-frame film rail; frame selection updates the main print, title, photographer credit and index; development/exposure slider; COLOR/SILVER monochrome toggle; magnifier mode with pointer tracking and keyboard-usable position slider; contact-sheet modal with direct frame selection; full-screen viewer with previous/next, keyboard arrows and Escape; DE/RU; native reduced-motion support.
- Six Pexels photographs are downloaded by the workflow, stored locally and credited with photographer + source link; no runtime hotlinking. Files in `public/assets/l4/`: 01-overgrowth.jpg 862,527 B (2400×1600); 02-remains.jpg 935,407 B (2400×1600); 03-stairwell.jpg 747,604 B (2400×3600); 04-industrial.jpg 1,136,006 B (2400×1600); 05-daylight.jpg 419,301 B (2400×1597); 06-silver.jpg 348,845 B (2400×1530). Total 4,449,690 bytes. Pexels license: https://www.pexels.com/license/ .
- Location names were removed from captions to avoid inventing exact building locations. Images are conceptual photographs, not photographs of the psychotherapist's real practice premises.
- New L4 file: `public/sites/l4/index.html`; catalog label is AFTERIMAGE in `public/index.html`; design passport: `docs/L4_DESIGN_PASSPORT.md`. M1–M4, B1–B4 and L1–L3 are untouched.
- Commits: initial AFTERIMAGE implementation `339e5af9edad2232c3ebfb30d4de5358e1d503a1`; catalog `4446c066723dad14d71e20e3e12cae5481da9159`; passport `3fec5c5b41a9a801c7b39470056a0b1748886c2a`; asset/caption correction `3ed009d2df49f28f5b15bb07652f4dd427126050`; passport caption update `08a8b144488d5a7cf1f9663cfa645b6af7cf6d78`; mobile navigation fix `7e79636c2ffca7e6d0399e5aa06bd6707a8bd09c`; touch-target update `cef244c6530a885e8ed6c5f4541b7d933df13833`.
- GitHub Actions: run #150 `52070037794` and run #151 `52070310473` succeeded on the initial AFTERIMAGE version and its caption corrections. Current run #152 `52070549601` is queued after the mobile/touch-size refinements and enhanced validator. Do not call the latest build deployed until #152 reaches success.
- Workflow now downloads six 2400px Pexels JPEGs, checks JPEG signatures/dimensions/file sizes, commits the local assets to the design branch, then validates the six frames and every interaction control, rejects remote Pexels hotlinks/STRATA remnants, checks DE/RU/content, 44px controls and reduced-motion/focus hooks, runs Node.js syntax validation, and finally deploys Pages.
- Local Chromium QA using the exported Pages artifact and locally intercepted image assets was run at 360, 390, 768 and 1440 CSS px. Six photos loaded at 2400px width; frame selection, exposure, monochrome mode, magnifier, contact sheet/frame selection, full-screen viewer/Escape and DE/RU passed; no page errors and no horizontal overflow. Touch controls measured 44px minimum after the latest CSS adjustment. These are local browser checks, not real Android device/user acceptance.
- Remaining: confirm workflow run #152 success, then user inspects the actual published L4 on Android and reports any visual adjustment. Do not add a thirteenth concept or reopen STRATA.


### L4 AFTERIMAGE — final Pages publication and artifact QA — 2026-12-27

- GitHub Actions run #153 / ID `52070649090` completed `success`: six Pexels photo downloads, local JPEG validation, AFTERIMAGE HTML/control validation, 44px target checks, no unverified city names, Pages configure/upload/deploy all succeeded.
- Published artifact: `github-pages` ID `17960681306` (77,387,880 bytes). Archive was downloaded and extracted. Confirmed L4 HTML in artifact is 44,344 bytes, root catalog says AFTERIMAGE, and all six local photo assets are present at 2400px width. Verified no STRATA string and no unverified city-name alt labels in L4.
- Final public pages: [L4 AFTERIMAGE](https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l4/) · [12-concept catalog](https://vladkovskii3-collab.github.io/website-psychotherapie/) · [Pages run #153](https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52070649090).
- Final artifact was smoke-tested again in local Chromium at 360×800, 390×844, 768×1024 and 1440×1000: all six assets loaded; frame selection, exposure, silver mode, magnifier, contact sheet and frame selection, full viewer/Escape, and DE/RU passed; no JavaScript errors or horizontal overflow. The language control, arrows, pill switches, and tool buttons measured at least 44px in their relevant viewport styles.
- Desktop and mobile screenshots from the extracted artifact visually inspected in the local browser. This is simulated local browser QA, not physical-device user acceptance. Next step is the user's own Android review and visual approval.
- No files from M1–M4, B1–B4 or L1–L3 were modified. No Cloudflare or TinyFish actions were performed.


### PSY-2026-12-27-L4-REVISION-001 — started — 2026-12-27T08:04:43+01:00

- **Action:** Apply owner feedback to L4 AFTERIMAGE: make frame 03's vertical photograph legible without cropping; preserve and improve the loupe's touch-slider interaction; add the 12-colour palette system from L3 while retaining the existing Darkroom palette; replace the public AFTERIMAGE headline with the practice name “Räume für innere Bewegung”; add the psychologist's exact waiting-room/doorbell notice at the end in German and Russian.
- **Purpose:** Align the live L4 concept with the owner's Android review and the psychologist's supplied content without changing the concept's photographic-darkroom direction.
- **Scope:** branch `design/12-sites-gallery`; target `public/sites/l4/index.html`; no other concept files. Pages workflow remains the controlled deployment workflow on `main`, sourcing `design/12-sites-gallery`.
- **Evidence:** owner screenshots/video uploaded in this conversation; current L4 source SHA `20b8359fc65961ee7937c620a657088d108e62d3`; frame 03 asset verified from current Pages artifact as 2400×3600 JPEG.
- **Checks planned:** inspect diff; Node.js syntax check; validator update if needed; responsive browser QA at 360/390/768/1440 CSS px; verify all palette states, frame 03 main/contact/rail presentation, magnifier slider/touch interaction, DE/RU copy and waiting-room note; run Pages workflow and inspect final artifact.
- **Not checked yet:** actual physical Android device after new deployment; user's final acceptance.
- **Next:** implement the smallest coherent changes on the L4 file, then run tests and deploy through the existing workflow.


### PSY-2026-12-27-L4-REVISION-001 — completed — 2026-12-27T08:13:45+01:00

- Applied all five owner requests to L4: dedicated full portrait presentation for frame 03 in main print/film/contact sheet; horizontal + vertical magnifier sliders with clamped positioning; 12 L3 palettes plus default Darkroom (13 total) with 44×44px hit areas; public hero/title/footer use “Räume für innere Bewegung” instead of AFTERIMAGE; psychologist's exact German no-waiting-room notice plus Russian translation at the end of the page.
- Current L4 source commit: `4a7b14e12771cdb8969ca3fd75d57af466a56791` on `design/12-sites-gallery`.
- Pages workflow validator was updated to check the 13 palette options, 44px palette targets, portrait frame treatment, both loupe sliders, exact German/Russian notice and practice-name heading.
- GitHub Actions run #157 / ID `52073494433` completed SUCCESS. The job checked out exact source commit `4a7b14e12771cdb8969ca3fd75d57af466a56791`, validated all L4 checks, uploaded Pages artifact `17960849301` (77,388,579 bytes) and deployed successfully.
- Downloaded final artifact and verified Node.js syntax; 13 palette buttons; two-axis loupe code; portrait main/contact/film treatment; practice heading; both waiting-room copy variants; no public AFTERIMAGE heading/footer; all six local JPEGs valid.
- Local Playwright navigation was blocked by sandbox local-URL restrictions during this turn. Do not claim fresh browser interaction QA for this revision. Physical Android visual acceptance is still pending from the owner.
- Final links: [L4](https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l4/) · [Pages run #157](https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52073494433) · [12-concept catalog](https://vladkovskii3-collab.github.io/website-psychotherapie/).
- No other design concepts or photo assets were changed.


## PSY-2026-12-27-L4-LOUPE-REMOVE-001 — STARTED

- Date/time: 2026-12-27T08:29:30+01:00 (Europe/Berlin).
- Status: started.
- Action: remove the unreliable magnifier/loupe feature from L4 while preserving the approved photo archive, film-strip frame selection, exposure slider, colour/monochrome switch, 13-theme palette, contact sheet, full-size viewer, DE/RU toggle, content and layout.
- Purpose: owner explicitly requested removing the loupe because it works poorly and closing the L4 iteration without further design changes.
- Scope: public/sites/l4/index.html on design/12-sites-gallery; existing Pages validator/deploy trigger on main/.github/workflows/pages.yml. No other concept or assets are in scope.
- Evidence before edit: L4 source blob d8cd93c397574070ae4f80772dcdcc6f84f0c291; prior published loupe controls are wired to lensToggle, two range inputs and pointermove. Existing workflow validator requires those controls and must be adjusted to the new accepted scope.
- Planned checks: no remaining loupe/lens code or visible copy; exactly six film frames and 13 palette buttons; previous/next, exposure, silver mode, contact sheet, full viewer, DE/RU retained; Node.js syntax check; updated L4 validator; exact Pages run and URL check.
- Not checked: real Android browser QA after publication; user acceptance of final no-loupe version.
- Next: update only L4 and its validator, deploy through the established workflow, verify Actions run and mirror the result to Notion.


## PSY-2026-12-27-L4-LOUPE-REMOVE-001 — COMPLETED / PUBLISHED

- Date/time: 2026-12-27T08:30:44+01:00 (Europe/Berlin).
- Status: completed and deployed; owner visual check remains optional final confirmation.
- Action: removed the loupe completely from L4: lens overlay, lens toggle, both position sliders, pointer-follow behavior, CSS, JS state and loupe-related helper functions. Updated the control guidance so it no longer references the loupe.
- Preserved: all six locally hosted photographs and their sequence; portrait treatment for frame 03; previous/next frame controls and film-strip selector; exposure slider; colour/monochrome switch; all 13 palette options; contact sheet and its frame selection; full-size viewer and previous/next navigation; DE/RU switch; practice name, psychologist-approved waiting-room note, contacts, layout and remaining visual styling.
- Scope: only public/sites/l4/index.html on design/12-sites-gallery, plus the L4 validator and deployment trigger in main/.github/workflows/pages.yml. No other concept pages or photo assets changed.
- Source commit: b500d6adaebf559a26037565985ea9005ab75026. Activity-log start record: 01189abcaa4652bd1b4bc039f902aaa94909b051. Workflow/validator commit: fd1f4eec6b726d988801d78bebeaa9cba9faa5c4.
- Static checks: JavaScript syntax parsed successfully in the editing environment; exactly six film-frame buttons and 13 palette buttons; all retained controls present; no loupe/lens identifiers or visible copy remain.
- CI/deployment: GitHub Pages run #161 / ID 52075289920 completed / success. L4 asset validation, L4 interaction validator, Configure Pages, Upload gallery and Deploy all passed. The validator now requires the loupe to be absent and verifies the retained controls. Run: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52075289920.
- Public URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l4/.
- Not checked: independent browser E2E on a physical Android device after this deployment. The Pages URL could not be opened by the current web preview tool. CI/deployment success does not prove physical-device behavior.
- Next: no further design work planned. Owner can sleep; if desired, refresh L4 later and check the remaining controls. Do not reintroduce the loupe or change other parts without a new request.


## PSY-2026-12-27-PROJECT-CLOSE-PALETTES-001 — DESIGN SHOWCASE CLOSED

- Date/time: 2026-12-27T08:31+01:00 (Europe/Berlin).
- Owner request: add all 12 palettes from earlier concepts, then close the current website-design project.
- Verification: the 12 unique palette buttons in L3 (`public/sites/l3/index.html`) are all already present in L4 (`public/sites/l4/index.html`). Exact set: opaline, sage, night-teal, wine, blue, clay, concrete, steel, pure-white, pure-black, graphite, forest. L4 additionally retains its original Darkroom palette, for 13 total choices. No palette implementation change was necessary; avoid duplicating buttons or touching the working palette.
- L4 source SHA checked: `97e8f8f2c39ae816893da15cc77638ebc8f6c2a7`; L3 source SHA checked: `41472c594186d470d05081859b37c02c58620d5c`.
- Final L4 loupe-free deployment: GitHub Pages run #161 / ID `52075289920`, completed / success. The L4 validator and deployment steps passed.
- Scope closed: the 12-concept visual showcase/editor phase. This does not claim that a separate production website has been built or launched; any future production implementation depends on Katya selecting a concept and confirming content.
- Remaining handoff item: owner has already drafted a letter to Katya and will provide it for formatting/organization. No further design/code changes planned.
- No other site concepts, assets, branches, repository visibility, or infrastructure changed in this closure step.


## PSY-2026-12-27-B1-VISUAL-REVIEW-DEPLOY-002 — THREE OPTIONS PUBLISHED

- Date/time: 2026-12-27T20:10+01:00 (Europe/Berlin).
- Status: GitHub Pages deployment completed successfully; browser/device visual QA not completed.
- User request: publish the three B1 variants so they can be opened and compared.
- Publication strategy: kept the isolated development branch `design/b1-visual-directions`; copied only the four preview HTML files into the existing Pages source branch `design/12-sites-gallery`. The original `public/sites/b1/index.html` and existing concepts were not edited.
- Published paths: `public/sites/b1-review/index.html`, `public/sites/b1-a/index.html`, `public/sites/b1-b/index.html`, `public/sites/b1-c/index.html`.
- Public URLs:
  - Review index: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-review/
  - B1-A: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-a/
  - B1-B: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-b/
  - B1-C: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-c/
- Pages workflow trigger: minimal comment-only commit to `.github/workflows/pages.yml` on `main`, commit `00a2849cb3fa0290f9be5a9dc89f7abc4a55d5d7`. Existing workflow still checks out `design/12-sites-gallery`; no workflow deployment source or domain settings changed.
- GitHub Actions run #162 / ID `52164758467`: completed / success. Checkout, existing L2/L3/L4 validations, Pages configuration, artifact upload and Deploy all succeeded. Run: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52164758467.
- Readback: fetched all four published-source HTML files from `design/12-sites-gallery`; each contains a closing HTML document. Three variant pages contain the B1 back-link and the gallery image reference; review index links to A/B/C and original B1.
- Not checked: live HTTP response, browser rendering, image host availability, mobile/desktop layout, keyboard/focus behavior and physical Android review. Web preview and container network could not access GitHub Pages in this session. A successful Pages deployment confirms publication of the artifact, not visual acceptance.
- Next: owner opens the review index on Android and compares A/B/C; collect a selection before changing the visual direction or creating a production site.

## PSY-2026-12-27-B1-MOBILE-HERO-003 — PROFILE CARD BELOW PHOTO

- Date: 2026-12-27.
- User feedback: B1-B is preferred, especially on desktop. On phones, the profile/qualification card covers too much of the photograph and should move below it.
- Change: added a mobile-only layout override to B1-A, B1-B and B1-C. The photographic hero remains a distinct upper section; the profile card becomes a full-width opaque block beneath it. Desktop rules are unchanged.
- Scope: only the three isolated B1 visual-direction previews. Other concepts and the original B1 page are unchanged because they do not use this same photo-overlay card composition.
- Development branch: `design/b1-visual-directions`; published source branch: `design/12-sites-gallery`.
- Browser/mobile visual QA remains required; static source readback alone does not confirm the rendered result on Android.

## PSY-2026-12-27-B1-NUMBERING-CLEANUP-004 — REMOVE DUPLICATE 01 PREFIXES

- User feedback: the B1-B hero footer and the first concept section both displayed "01", creating redundant numbering.
- Change: removed the "01 —" prefix from the hero footer and "01 /" from the concept section label. The labels remain as "Gruppenpsychotherapie" / "Групповая психотерапия" and "Konzept" / "Концепция".
- Scope: B1-B only, in both `design/12-sites-gallery` and `design/b1-visual-directions`. Other concepts and page content unchanged.
- Pages deployment: run #165 / ID `52167853572`, currently queued at time of this log entry.

## PSY-2026-12-27-B1-CARD-LABEL-005 — REMOVE CONCEPT LABEL FROM PROFILE CARD

- User requested removal of the redundant "B1 / Concrete Structure" text from the B1-B profile card.
- Removed the visible label and its DE/RU data attributes entirely; psychologist name and qualification remain.
- Scope: B1-B only, in Pages source branch `design/12-sites-gallery` and development branch `design/b1-visual-directions`.
- Pages deployment run #166 / ID `52168005611` was queued at the time of this log entry.

## PSY-2026-12-27-B1-SECTION-NUMBERING-006 — REMOVE 02/03 PREFIXES

- User clarified that after removing numbering from the first B1-B sections, the remaining "02" and "03" labels should also be removed for consistency.
- Removed "02 /" from the Rahmen/Формат label and "03 /" from the Kontakt/Контакты label. Section names and content remain unchanged.
- Scope: B1-B only, in Pages source and development branches.
- Pages run #167 / ID `52168250890` was queued at the time of this log entry.

## PSY-2026-12-27-B1-UNIFIED-PHOTO-STUDY-007 — THREE VARIANTS ON CLEAN B1-B BASE

- User decision: all three previews should use the clean B1-B composition, typography, profile card, mobile layout, palette controls, language switch and page content. Only the hero photograph/treatment varies.
- B1-A: cloned clean B1-B; same Palermo gallery image, now natural color with `opacity:1` and `filter:none`; overlay removed.
- B1-B: unchanged reference version.
- B1-C: cloned clean B1-B; hero image switched to L3 asset `../../assets/l3/lipotmez-opni-corridor.jpg`. Added visible source and CC BY-SA 4.0 attribution linking to Wikimedia Commons and the license.
- Comparison index updated to describe the actual differences. Both A/C and the index synced to `design/b1-visual-directions`; Pages source updated on `design/12-sites-gallery`.
- Static comparison: after normalizing the intentional image, metadata and class differences, A and C match B's HTML/CSS exactly. L3 image path and attribution are present.
- Browser/Android visual QA is still pending. Deployment run #168 / ID `52168980070` was queued at the time of this log entry.

## PSY-2026-12-27-B1-C-NATURAL-PHOTO-008 — REMOVE WASHED-OUT TREATMENT

- User feedback on B1-C: the L3 corridor photograph should appear as a normal, natural photograph, not whitened.
- Updated B1-C on `design/12-sites-gallery` and `design/b1-visual-directions`: hero image opacity set to 1, filter removed, white/grey overlay removed. Layout, typography, content and mobile sizing unchanged.
- Pages deployment run #169 / ID `52169705510` was waiting at time of record. Visual QA remains pending.

## PSY-2026-12-27-B1-C-PROFILE-PANEL-009 — DESKTOP CARD BELOW PHOTO STUDY

- User requested a one-variant test before applying globally: move the psychologist profile card from overlaying the desktop hero photograph to a wide rectangular panel directly below the photo, matching the mobile arrangement. Keep only the practice slogan on the photo and lower its placement.
- Implemented in B1-C only. Desktop hero photo is a separate upper area; title is bottom-aligned with more breathing room. Profile name and role are arranged as a wide horizontal panel below. Footer and photo credit are outside the image. Mobile remains below-photo with stacked profile text.
- B1-A/B and all other concepts unchanged.
- Development branch synced. Pages run #170 / ID `52170046902` status `queued`.
- Visual QA on Android/desktop remains pending.

## PSY-2026-12-27-B1-C-SLOGAN-LEFT-010 — LEFT ALIGN HERO SLOGAN

- User requested moving the B1-C hero slogan from centered alignment toward the left edge.
- Updated B1-C hero copy to left-align the eyebrow and heading, with a consistent left inset on desktop; mobile retains its existing page-edge alignment.
- Profile panel layout and all other concepts remain unchanged.
- Development branch synced. Pages run #171 / ID `52170280110` is waiting.

## PSY-2026-12-27-B1-SHARED-HERO-LAYOUT-011 — APPLY APPROVED PROFILE PANEL TO A/B

- User approved the B1-C composition: slogan/heading left-aligned over the photo; psychologist name and qualification moved into a full-width rectangular panel directly below the photo; no profile card overlay on the image.
- Applied the exact approved B1-C layout CSS to B1-A and B1-B. Their individual hero photographs/treatments remain unchanged. B1-C remains the reference.
- Synced A/B into `design/b1-visual-directions`. Other concepts and the original B1 page unchanged.
- Static checks confirm shared layout marker on A/B and preserved original image URLs. GitHub Pages run #173 / ID `52170925951` queued; visual review after deploy still recommended.

## PSY-2026-12-27-B1-DE-PHOTO-EXPANSION-012 — ADD TWO MORE B1 PHOTO VARIANTS

- User requested two additional copies of B1-A to continue comparing photographs while retaining the approved B1 layout (left-aligned slogan over image; profile panel below).
- Added `public/sites/b1-d/index.html`: duplicate of B1-A with the same Palermo photograph and natural-color treatment, same approved layout.
- Added `public/sites/b1-e/index.html`: same B1-A layout with the L1 default Drapetsona hero photograph (`Lipasmata2.jpg`, Wikimedia Commons) replacing the Palermo image. Added visible author/source and CC BY-SA 4.0 attribution.
- Updated `public/sites/b1-review/index.html` to show five choices A–E. Existing A/B/C were not modified by this task.
- Both new files and comparison index synced to `design/b1-visual-directions`; Pages source is `design/12-sites-gallery`.
- Static checks: both new pages contain shared approved profile layout; E contains the exact L1 image URL and attribution; comparison index has five cards. Browser rendering and Android/desktop visual QA remain pending.
- GitHub Pages run #174 / ID `52171539135` queued at time of record.

## PSY-2026-12-27-B1-D-L1-HERO-B1-GRID-013 — PRESERVE L1 HERO, USE B1 GRID

- User direction: keep L1's homepage/hero visually unchanged; replace the photo-gallery continuation with B1's content-grid layout; apply only to B1-D.
- Replaced B1-D hero markup with the L1 hero markup: same heading, identity text, contact CTA, background/photo composition, vertical stamp and photo caption. Set its default image to the same L1 Drapetsona / Lipasmata2.jpg source and the L1 sage theme.
- Kept B1-D's text-first sections and facts/language-group grid; no L1 place selector, chapter photo gallery, mosaic or other photo-gallery markup remains.
- Other variants A/B/C/E and the original L1 file were not changed.
- Static source checks: hero is first section; expected L1 hero elements exist; B1 content grid, facts and language groups exist; L1 gallery markup absent; mobile hero breakpoint present. Real browser render, image network loading and Android/desktop visual QA remain pending.

## PSY-2026-12-27-B1-D-CLEAN-HERO-F-ALTERNATIVE-014

- User feedback on B1-D: mobile view looked like two competing hero photographs / gallery image below the title.
- B1-D corrected: removed the separate `.hero-visual` photo card and stamp completely; removed the leftover B1 background-image pseudo-element that was layering a second, unrelated photo over L1's hero background. Kept one full-bleed L1 Drapetsona image, L1 title/profile/CTA, and B1 content grid below.
- Added B1-F as a distinct alternative: same single-photo L1 hero, with the profile and CTA moved into a separate horizontal band immediately below the image; B1 content grid follows. No gallery or second hero image.
- Updated comparison index with D and F descriptions.
- Only B1-D, new B1-F and comparison index changed. L1 and A/B/C/E remain untouched.
- Static source checks: D/F hero has no second image element or gallery visual; D retains B1 grid; F has separate profile band and B1 grid; comparison index links both. Browser/network/mobile visual QA pending.

## PSY-2026-12-27-A1-A5-NAVIGATION-015 — ADD SECOND VARIANT NAVIGATION

- Added a third navigation row directly below the existing concept directory on the original B1 page and B1-A through B1-E.
- New labels map consistently: A1 → B1-A, A2 → B1-B, A3 → B1-C, A4 → B1-D, A5 → B1-E.
- Active variant is indicated with `aria-current="page"`; row supports horizontal scrolling on narrow mobile screens and follows the current theme.
- Original concept navigation remains unchanged. No content or layouts changed beyond the new navigation row.
- Files synced to `design/b1-visual-directions`; Pages source is `design/12-sites-gallery`.

## PSY-2026-12-27-A1-A5-NAVIGATION-015 — ADD SECOND VARIANT NAVIGATION

- Added a third navigation row directly below the existing concept directory on the original B1 page and B1-A through B1-E.
- New labels map consistently: A1 → B1-A, A2 → B1-B, A3 → B1-C, A4 → B1-D, A5 → B1-E.
- Active variant is indicated with `aria-current="page"`; row supports horizontal scrolling on narrow mobile screens and follows the current theme.
- Original concept navigation remains unchanged. No content or layouts changed beyond the new navigation row.
- Pages source is `design/12-sites-gallery`.

## PSY-2026-12-27-A5-L1-LARGE-HERO-016

- Updated A5 (B1-E) to use the large L1 Drapetsona hero photograph as a full-bleed background with the L1-like restrained desaturation/soft overlay.
- Increased hero height to give the photograph a more prominent, spacious presentation.
- Preserved B1 content grid, profile band, footer details, and A1–A5 navigation. No other concept pages changed.
- Static checks confirm the B1 content section, profile block, and A-series navigation remain in the file. Browser/mobile visual QA pending.

## PSY-2026-12-27-A5-L1-HERO-B1-GRID-017

- Rebuilt A5 using the L1 hero section unchanged: full-bleed Drapetsona background, L1 hero visual/card and original L1 hero layout.
- Replaced the previous A5/B1 hero composition and removed L1 gallery/places sections.
- Below the L1 hero, A5 now uses the B1 information architecture and grid: concept copy, group framework, language groups and contact panel.
- Kept the A1–A5 navigation. No L1 or B1 source pages changed.
- Static source checks: L1 hero markup retained byte-for-byte; B1 copy-grid/facts/contact sections present; L1 gallery switch/mosaic removed. Browser/mobile visual QA pending.

## PSY-2026-12-27-A5-MOBILE-GRID-018

- Matched A5 mobile information layout to A4's responsive rules.
- At <=760px: information sections collapse to one column; section labels move above content; the concept copy columns stack; language-group cards stack vertically; contact panel becomes one column.
- The three metric cards (18+, 3–9, 2) remain in one row, matching A4's mobile layout.
- Desktop layout and L1 hero are unchanged. Static CSS checks passed; physical-device/browser visual QA pending.

## PSY-2026-12-27-B1-A1-A3-PHOTO-DIRECTIONS-018 — 2026-12-27

- Reworked B1-A (A1) into a four-image hero photo selector using existing local L3/L4 assets; only the hero image changes.
- Reworked B1-B (A2) into a dark wine atmospheric treatment with a muted corridor hero and translucent architectural imagery behind content sections.
- Reworked B1-C (A3) into a light editorial treatment with serif display typography, a framed architectural hero image, and subtle imagery in content sections.
- Simplified `public/sites/b1-review/index.html` to show only A1–A3.
- Kept the existing A1–A5 navigation and B1 content. Did not modify original B1, A4/A5, M1–M4, B2–B4, or L1–L4.
- Source branch: `design/12-sites-gallery`; development branch synced: `design/b1-visual-directions`.
- Static checks passed for all four HTML documents (doctype, viewport, closing html), A1 selector hooks, A2/A3 design markers, and three-option review page.
- Deployment trigger: GitHub Pages run #189 / 52179308911. Deployment was in progress at the time of this log entry; do not mark as successful until the run reports success.
- Not yet verified: rendered browser appearance, actual mobile/desktop layout, photo crop, and touch behavior on Android. A1 uses existing L3/L4 photo assets; check source/attribution before production reuse.

## PSY-2026-12-27-B1-A1-A7-EDITORIAL-EXPANSION-019 — 2026-12-27

- Preserved the existing A1–A3 pages as their own versions; retained A4/A5 and existing B1-F without overwriting them.
- A1: restored a fifth photo-selector control and added the existing local L4 asset `public/assets/l4/06-silver.jpg`; selector now has five buttons and displays a 01 / 05 counter.
- A2 and A3: removed the fixed wine/ivory body color overrides from their effective cascade. Page backgrounds, text, surfaces, hero/profile areas, section borders and contact panel now resolve through the existing palette variables (`--paper`, `--surface`, `--ink`, `--muted`, `--line`, `--deep`, `--deep-ink`, `--accent`). Palette switching remains the source of color.
- A6 created at `public/sites/b1-g/index.html`: immersive full-bleed photo hero, large uppercase display title, profile band, and architectural image column in the concept section.
- A7 created at `public/sites/b1-h/index.html`: warm editorial layout, serif title, framed hero photo/profile card, and architectural image column in the concept section.
- Comparison page now lists A1–A7. Navigation links A6/A7 were added to A1–A5 and the B1 entry; A6/A7 have their own active navigation state.
- All variants preserve the supplied B1 German/Russian copy, facts, contact data, and existing palette selector. No M1–M4, B2–B4, or L1–L4 pages were edited.
- Development branch `design/b1-visual-directions` synced with A1–A7, comparison, and B1 navigation updates.
- Static checks passed: doctype, closing HTML, viewport; A1 has five photo buttons and a 5-photo counter; A2/A3/A6/A7 include palette-variable overrides; all A1–A7 pages have correct A6/A7 destinations; comparison includes seven cards.
- Not yet verified: live browser rendering, Android touch behavior, photo crops, and palette switching in a real browser. These require user visual QA after deployment. The fifth A1 photo uses the existing local L4 asset `06-silver.jpg`; verify it is the exact intended gallery frame during visual review.


## PSY-2026-12-28-A9-A11-LOST-PLACES-001 — Созданы три варианта Lost Places — 2026-12-28

- Статус: исходники созданы; публикация и визуальная проверка ожидаются.
- Запрос: расширить одобренную A8-сетку до четырёх атмосфер Lost Places: A8 светлая архитектура/окна; A9 мрачная заброшка; A10 кирпичная архитектура; A11 заброшенная архитектура с зеленью.
- Ветка: `design/12-sites-gallery`.
- Созданы страницы:
  - `public/sites/b1-j/index.html` — A9 / Dark Passage; commit `9413f75a4feaee3725ceded49bb60be41e669d2d`.
  - `public/sites/b1-k/index.html` — A10 / Brick Archive; commit `4b58068ab24050d0cbfcce790ddb12cac4fcec57`.
  - `public/sites/b1-l/index.html` — A11 / Green Reclaim; commit `633b2b1090e001475062561b4d1f64f6dacda78f`.
- Обновлена A-series navigation A1–A11 в A1–A8 (только блок новой A-навигации; существующая M/B/L навигация сохранена). Добавлены ссылки A9–A11 в `public/sites/a-series/index.html`; карточки и нумерация обновлены до 11 вариантов. Каталог commit `74ecdd6a074d61e960dd7463628d7405316339b2`, коррекция нумерации `a6edbe099e1d78657732337d579204ee1c8f1f61`.
- Проверки исходников: inline JavaScript в A9/A10/A11 и A-series overview проходит `new Function` syntax parse; проверены наличие hero/concept/group/contact sections, ссылки A9–A11, отсутствие старого префикса `a8-` в новых страницах. Это статическая проверка, не browser rendering.
- Изменён только A-series nav-блок в A1–A8; содержимое A1–A7 вне этого блока не менялось. Общая M/B/L навигация не менялась.
- Фото: временно переиспользованы существующие A8 Pexels URLs. Финальные изображения для Dark Passage, Brick Archive и Green Reclaim ещё не подобраны/сгенерированы; авторские кредиты и выдвижной credits drawer пока не реализованы, так как финальный набор изображений отсутствует.
- Deployment trigger commit на `main`: `f0a68576075d31dcf16a5cd634bb281e6bc561f2`.
- Не проверено: фактическая загрузка изображений в браузере, Android/desktop screenshot QA, визуальное соответствие атмосферам и live Pages deployment.
- Следующий шаг: проверить GitHub Pages Actions run; затем открыть A9–A11 на телефоне и desktop. После этого отдельно подобрать/создать фото, собрать авторов/источники и сделать общий выдвижной credits drawer.


## PSY-2026-12-28-A9-A11-DEPLOY-002 — GitHub Pages успешно опубликовал A9–A11 — 2026-12-28

- Статус: deployment completed / success.
- Workflow: [run #208](https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52199743191), run ID `52199743191`; все 12 шагов job `deploy` завершились success, включая Upload gallery и Deploy.
- Artifact: `github-pages`, ID `18012400509`, 77,509,095 bytes, digest `sha256:4621fef6157482e8e4f5dbb265b3c84c35f12d45ed1762c4e7a1b84479b15a6c`, expired=false.
- Published URLs: `/sites/b1-j/` (A9), `/sites/b1-k/` (A10), `/sites/b1-l/` (A11), `/sites/a-series/` (updated overview).
- Browser limitation: web browser fetch tool could not access GitHub Pages URLs in this session; no actual Android/desktop browser screenshot or visual inspection was performed. Deployment success confirms publication pipeline, not visual QA.
- Next: user checks A9–A11 on phone/desktop; then replace provisional A8-derived images with a curated set for dark, brick and green atmospheres, and add one footer credits drawer for all image authors/sources.

## 2026-12-28 — A7 concept removed
- Removed `public/sites/b1-h/index.html` (A7 — Architektur der Bewegung) from `design/12-sites-gallery` at the user's request.
- Removed only the A7 card from `public/sites/a-series/index.html` and the A7 item from the A-series navigation on A1–A6 and A8–A11.
- Preserved A1–A6, A8–A11, the global M/B/L navigation, and all other navigation entries.
- Verified the A7 file returns 404 on the source branch and checked representative A-series pages for remaining A7 links.
- GitHub Pages deployment requested through the main-branch workflow trigger; deployment run pending at the time of this log entry.

## 2026-12-28 — A6 concept removed; A-series count corrected to nine
- Removed A6 (Editorial Rooms) by deleting `public/sites/b1-g/index.html` from `design/12-sites-gallery`.
- Removed the A6 card from `public/sites/a-series/index.html` and removed the A6 navigation item from A1–A5 and A8–A11.
- Corrected the catalog card totals to `/ 9`, the catalog accessible label to `A-Serie — 9 Konzepte`, and the footer to `A-SERIE · 9 KONZEPTE`.
- Updated the A-series navigation labels to state 9 concepts. The remaining nine pages are A1–A5 and A8–A11; their public IDs/names were intentionally preserved.
- Verified all nine remaining A pages have nine A-series navigation links, no remaining `b1-g/` links, and no old A1–A11 / 11-count label. The A6 source file returns 404 on the branch.
- Deployment trigger and live Pages verification pending.

## 2026-12-28 — A8 hero photograph selected from GitHub intake
- User supplied a reference screenshot of an abandoned interior: doorway framing a multi-pane window, graffiti and sunlight on the floor; explicitly requested this photo as the A8 main image.
- Located the A8 photo intake in GitHub Issue #9, first A8 comment. Selected candidate #13, `pexels-hakan-bicak-2156466064-39071503` (original 3046 × 4546 px), attachment `https://github.com/user-attachments/assets/1d8d7bd4-1f33-4ab4-ba9d-e0095a21e4f8`. Prior A8 visual shortlist describes #13 as a strong vertical window image. Exact pixel-level comparison of the attachment against the newly supplied screenshot was not available in this runtime; treat the visual match as a best-supported identification pending owner confirmation.
- In `public/sites/b1-i/index.html`, replaced only the two A8 hero-background references (base and theme override) from the temporary Pexels image to the selected GitHub attachment. Preserved existing gradient overlay, `center 48% / cover`, layout, content, other A8 photos, navigation and all other concepts.
- Source commit: `94b16fd0526b20a47106c4312ac0c0e91837efc2` on `design/12-sites-gallery`.
- Source verification: exactly two hero URL occurrences now point to the selected attachment; old Pexels hero URL no longer appears in A8 HTML. Live browser rendering and mobile/desktop crop verification remain pending.

## 2026-12-28 — Correct A8 hero and small hero card after exact visual comparison
- User supplied a second reference screenshot and clarified placement: this photo belongs in the small card opposite the hero heading `Psychotherapeutische Praxis in Mainz. Räume für innere Bewegung`, above/on the main hero composition. The prior candidate #13 was not the requested photo.
- Downloaded and visually compared all 13 original A8 attachments from GitHub Issue #9 against both supplied screenshots. Exact visual matches:
  - Main hero background: A8 photo #6, `pexels-zhro-164968584-31067859`, 4640 × 6960 px, attachment `https://github.com/user-attachments/assets/35bb0381-6659-4de1-b9d6-a0e41af99a46` (doorway, graffiti, large central window and sunlight on floor).
  - Small image card beside the heading: A8 photo #2, `pexels-liuuu-_61-2383408-35408828`, 4032 × 6048 px, attachment `https://github.com/user-attachments/assets/395ebe0a-e79e-423e-97b0-9dedeba7bbc6` (damaged room, broken window on left and sunlight across the wall).
- Corrected only the two CSS background URLs for `.a8-hero-bg` and the `src` of `#a8-hero-card-image` in `public/sites/b1-i/index.html`. Existing overlays, crop/position, card dimensions, text, layout, navigation and all other concepts remain unchanged. The earlier #13 choice was superseded and is no longer used as the hero image.
- Source commit: `d951fbb8ed13888e53b2f6cce67b86dd6b076e7f` on `design/12-sites-gallery`. Source re-read confirms exactly two main-background references to photo #6 and one card image reference to photo #2; the mistaken #13 and prior temporary card URL are absent.
- Pages deployment for this corrected commit is pending; browser visual QA and owner confirmation remain outstanding.

## 2026-12-28 — A8 contact thumbnail replaced with exact spiral-staircase original
- User supplied a screenshot of a spiral staircase and requested it for the small image beside “Wartezimmer und Türöffnung”.
- Compared the screenshot against all 13 original A8 Light images attached to GitHub Issue #9 (comment #8135963336), not against external search results. Exact match: photo #5, `pexels-pham-huynh-tuan-vy-903011268-32804897`, 6000 × 4000 px; attachment `https://github.com/user-attachments/assets/fd976d8d-0178-441b-b2c0-fc08eeee2fa8`.
- In `public/sites/b1-i/index.html`, changed only the `.a8-contact-image` element's `src` to that exact attachment. Preserved image element, alt text, dimensions, layout, and all other page content.
- Verified A8 image mapping after the edit: hero background still points to selected #6 `pexels-zhro-164968584-31067859` (two CSS occurrences); small hero card still points to #2 `pexels-liuuu-_61-2383408-35408828` (one occurrence); contact thumbnail now points to #5 (one occurrence).
- Source commit: `b7997a9c0369efe14c87d0fb017b3dc02804b48f` on `design/12-sites-gallery`. Pages deployment pending.

## 2026-12-28 — A8/A9/A11 group note aligned to A10 offset
- User asked to inspect A10's positioning for the group note beginning “Vor der Teilnahme findet ein individuelles Vorgespräch statt.” and apply the same settings to A8, A9 and A11.
- Compared the actual CSS in all four source files. A10 uses `margin: 1.8vw 0 0 4%`; A8/A9/A11 incorrectly used `margin: 1.8vw 0 0 -19.5%`. The same mismatch existed in both base and mobile rules.
- Changed only the left margin from `-19.5%` to `4%` in the base and mobile declarations for `.a8-frame-note`, `.a9-frame-note` and `.a11-frame-note`. Preserved width (87%), top margin (1.8vw), font family, size (1.25vw), line height (1.45), color tokens, exact German/Russian text, markup and all other page content.
- Files: `public/sites/b1-i/index.html`, `public/sites/b1-j/index.html`, `public/sites/b1-l/index.html` on `design/12-sites-gallery`.
- Source commits: A8 `a3bb89aea4c577692efa26b57bd6d8f4ac1f0d95`; A9 `e432f47b097d867fb68f890c96e4f08b6a2f030c`; A11 `58f3e8700a3aeb201e855a55a8c80cd312873148`.
- Readback verification: all four pages (including A10 reference) now have `4%` left margin in both base and mobile rules; all three target pages contain the exact original note; old `-19.5%` declarations are absent from A8/A9/A11. No other page files changed in this task.
- Browser screenshot/mobile/desktop visual QA and Pages deployment remain pending.


## PSY-2026-12-28-A9-IMAGE-MAPPING-001 — Финальная карта фотографий A9 и разбор ошибок — 2026-12-28

- Дата/время ретроспективной фиксации: 2026-12-28T08:11:29+01:00 (Europe/Berlin, CET).
- Запрос владельца: найти в GitHub Issue #9 точные оригиналы присланных фотографий и поставить их в четыре конкретных места A9; затем исправить счётчик концептов в каталоге A-series с 8 на 9.
- Источник изображений: комментарий GitHub Issue #9, ID 8135977983, «А9 Дарк», содержит 12 оригиналов. Совпадения подтверждены по alt/name, attachment URL и размеру из исходного комментария:
  - Hero background — фото #6 `pexels-onkysf-27530488`, 6000×4000, attachment `2cd29255-9b0c-4c3f-ba38-f259b26c1f50`. Используется в background rules `.a9-hero-bg` для базовой/тематической палитры.
  - Hero card поверх фона — фото #2 `pexels-mogilat-5525034`, 7952×5304, attachment `a23ed6e0-a2fb-42dc-be4d-991985355919`; отдельная карточка затемняется через существующий CSS `brightness(.82)`.
  - Полупрозрачный фон секции «Der Rahmen der Gruppen» — фото #4 `pexels-betusmusum-13967486`, 5184×3456, attachment `4cae22e5-c670-4d61-9e57-13c1369d80d4`; сохранён текстовый overlay.
  - Маленькое фото напротив «Wartezimmer und Türöffnung» — фото #5 `pexels-faceless-36449565`, 3993×2994, attachment `021a8437-1c1f-416c-b764-bc7bf114ca48`.
- Дополнительная правка: A-series overview `public/sites/a-series/index.html` — заголовок, описание и метаданные исправлены на 9 концептов (DE/RU и SEO). A6 и A7 удалены ранее; оставшиеся ID A1–A5 и A8–A11 дают 9 карточек.
- Изменения исходников в `design/12-sites-gallery`:
  - A9 group-note offset по образцу A10: `e432f47b097d867fb68f890c96e4f08b6a2f030c` (вместе с A8/A11 commits, уже отражено в предыдущем Notion record).
  - A9 Hero background: `1222b6bcd3c8d3c4aa890b043439b4335b3f70c0`.
  - A9 Hero card: `fb06f0796696e6a5ea2ddabb31d9b09fd1503c9d`.
  - A9 group background: `fbf51571095a8091ee45588b3d8b661713380be3`.
  - A9 contact thumbnail: `722ac0740456fdbb77fe339c65eee01ce43ee393`.
  - A-series count correction: `a16ad51999b0a98c017458e0c61e3bbcb70ecdd5`.
- Readback of the final `public/sites/b1-j/index.html` confirmed: Hero background URL points to photo #6 in both theme-specific rules; Hero card src points to #2 and the existing `brightness(.82)` remains; group background points to #4 with translucent overlay; contact image src points to #5. Other site sections were not part of these targeted edits.
- GitHub Pages runs: A9 Hero background run ID `52239519668` — success; Hero card `52240005473` — success; group section `52240755132` — success; contact thumbnail `52241245584` — success. A-series overview count run `52242106613` — success. Run success confirms publication pipeline, not independent browser/network QA.
- Owner reviewed the live mobile page/screenshots and explicitly approved the final sequence with feedback («Аллилуйя», «Красавчик», «Супер», «Наконец то»). Agent-side live browser, HTTP/content-type, console/network and desktop viewport checks were not performed.
- Incident: the initial A9 photo mapping was wrong several times, leading to repeated corrective commits and unnecessary user re-checks. The A9 work was not appended to this activity log at the time it was performed, despite the README requirement. This entry is a retrospective repair; earlier incorrect intermediate assignments are superseded by the final mapping above.
- Skills audit: no relevant Notion Skills were loaded before the original A9 edits, so none are claimed as applied during implementation. After-the-fact review loaded GitHub Repository Operator, GitHub Media & Image Asset Pipeline and GitHub Pages & Deployment Verifier. Their checklists identify missed preflight/diff discipline and missing live URL/browser smoke tests. All three remain «На проверке»; no status was promoted to «Проверено». Individual audit notes were appended to their existing Notion Skill cards.
- Root cause: mandatory project README and Notion agent/Skills protocol were not followed at task start; no pre-edit inventory/mapping plan was prepared; deployment success was treated as if it confirmed visual output. No additional regulation is required from the owner.
- Next: use the existing Notion get-context + project guide + GitHub README/PROJECT_CONTEXT + relevant 1–3 Skills before the next non-trivial task; record every meaningful source change in this log and mirror it to the existing Notion project working-history page before reporting completion.


## PSY-2026-12-29-FINALISTS-ISOLATION-001 — создание независимых F1–F4 — 29.12.2026 (Europe/Berlin)

- Решение владельца: дальнейшая работа ведётся только над четырьмя финалистами; исходные A1, A2, A9 и A11 должны остаться нетронутыми.
- Созданы самостоятельные страницы-копии на ветке `design/12-sites-gallery`:
  - F1: `public/sites/f1/index.html` — исходник A1 `public/sites/b1-a/index.html`.
  - F2: `public/sites/f2/index.html` — исходник A2 `public/sites/b1-b/index.html`.
  - F3: `public/sites/f3/index.html` — исходник A9 `public/sites/b1-j/index.html`.
  - F4: `public/sites/f4/index.html` — исходник A11 `public/sites/b1-l/index.html`.
- Копии содержат независимый HTML каждого исходного концепта. Общие ресурсы и относительные пути сохранены, поскольку папки находятся на том же уровне вложенности.
- Внутри только F-навигации копий ссылки перенаправлены на `../f1/`, `../f2/`, `../f3/`, `../f4/`. В каждой копии сохранён один активный пункт. Остальные навигационные ряды и ссылки исходного дизайна оставлены как в оригинале.
- Создание файлов (отдельные Git commits): F1 `23ccd73de50b16fbfb9b8b037830c9c6cd88144c`; F2 `31b30ea846812c199833a99ee9951f4c66046588`; F3 `954411396c1789eb67e5dcde746b01dec5f341e2`; F4 `6c616651c85e7e7515ae240ff440860c773c9a94`.
- Проверка readback: все четыре новые страницы существуют; F-навигация каждой содержит все четыре F-пути и ровно один `aria-current="page"`. Повторное чтение оригиналов показало исходные SHA без изменений: A1 `a22ab531b4d4fdd72d9bf641225551087482204d`; A2 `b77fded2d44b29fe5456d47fb7abdf223ee4dbdc`; A9 `15d78f27b73a5e6df3fa1dccde91cad7e3e23c32`; A11 `bccfe4bd3715e9bc70e1d9b21b041795796f05c0`.
- Ограничения проверки: исходные ссылки на общие страницы/галереи в других навигационных рядах намеренно сохранены; визуальная проверка браузером, проверка HTTP-загрузки ресурсов и Pages deployment в этой задаче не выполнялись.
- Дальнейшие визуальные и контентные изменения выполнять только в `public/sites/f1/`–`f4/`. Не редактировать `b1-a`, `b1-b`, `b1-j`, `b1-l`.


## PSY-2026-12-29-FINALISTS-GROUP-SIZE-001 — замена 3–9 на 3+ во всех финалистах

- Запрос владельца: первое общее изменение применить ко всем четырём изолированным сайтам F1–F4 в рабочей ветке `design/12-sites-gallery`.
- В каждом файле заменено только отображаемое значение `3–9` на `3+` в блоке количества участников группы:
  - F1 `public/sites/f1/index.html` — commit `e04e855e02b0eee70a2bf70d9494a6d8ff87e789`.
  - F2 `public/sites/f2/index.html` — commit `6b51822adab6949413c69a26d2b792c52281e8f0`.
  - F3 `public/sites/f3/index.html` — commit `7c10894c52cf1914f3454d2398d23cb92ffde90e`.
  - F4 `public/sites/f4/index.html` — commit `7ee6bbb7a8c47ee3814dd8ceb95d1d28ab0fbd16`.
- Readback: все четыре F-файла содержат `<strong>3+</strong>` и не содержат старое значение `3–9`.
- Оригиналы A1/A2/A9/A11 не изменены; их SHA остались прежними: `a22ab531b4d4fdd72d9bf641225551087482204d`, `b77fded2d44b29fe5456d47fb7abdf223ee4dbdc`, `15d78f27b73a5e6df3fa1dccde91cad7e3e23c32`, `bccfe4bd3715e9bc70e1d9b21b041795796f05c0`.
- Другие значения, тексты, стили и навигация не менялись. Deployment и browser visual QA не выполнялись.

## PSY-2026-12-30-CLOUDFLARE-CMS-001 — изолированный backend scaffold

- Date: 2026-12-30.
- Created branch `feature/admin-cms-cloudflare` from `design/12-sites-gallery`; current design branch and original concepts were not modified.
- Added isolated Cloudflare CMS scaffold:
  - `cloudflare/cms/src/index.js`: Worker API with public content read, Access JWT signature/issuer/audience/expiry/email allowlist validation for writes, strict origin allowlist, optimistic revision check and revision snapshots.
  - `cloudflare/cms/schema.sql`: D1 tables for current content and immutable revision history.
  - `cloudflare/cms/wrangler.toml`: deployment config with explicit placeholders; no credentials or real IDs committed.
  - `cloudflare/cms/README.md`: resource setup and deployment gates.
- No Supabase project was created or modified. Both WortKontext projects remain untouched.
- Readback: all four finalist HTML pages fetched; F1/F2 each contain 27 DE + 27 RU data attributes; F3/F4 each contain 26 DE + 26 RU data attributes. This is a preliminary inventory only, not proof that all visible text is covered. Full field mapping and non-data-attribute visible text still need audit.
- No Worker/D1 resources deployed. No live authentication or database write test performed. Cloudflare account access is not connected in this environment.
- Security gate before production: configure Cloudflare Access, D1, real account values, exact allowed origins; verify preflight/login behavior and authenticated writes in a browser. Do not deploy until these tests pass.

## PSY-2026-12-30-PAGES-FUNCTIONS-002 — перейти на встроенные Cloudflare Pages Functions

- Date: 2026-12-30.
- Based on the confirmed existing Cloudflare Pages project `website-psychotherapie.pages.dev`, automatic GitHub deployments, and branch Preview deployments, the standalone Worker scaffold was replaced with Pages Functions in the same project.
- Added `functions/api/content.js` for public GET of the shared content record.
- Added `functions/api/admin/content.js` for PUT protected by Cloudflare Access JWT verification (RS256 signature, issuer, audience, expiry, nbf and explicit email allowlist), request size validation and optimistic revision control.
- D1 binding name is `DB`; schema remains in `cloudflare/cms/schema.sql`. Snapshot insert is conditional on successful update to avoid writing duplicate revisions during concurrent saves.
- Updated `cloudflare/cms/README.md` with Pages setup steps. Removed the obsolete standalone Worker entrypoint and its Wrangler configuration. No separate Worker is required.
- No Cloudflare dashboard resources/settings were changed. D1 has not yet been created or bound; Access application and Pages environment variables are not configured. Backend is not live/production-ready.
- Next: configure D1 + binding + Pages environment variables for Preview, protect only the preview `/api/admin/*` path with Access, verify GET/PUT/auth/conflict behavior, then implement admin UI and shared text catalog. Production configuration only after Preview acceptance.

## PSY-2026-12-30-SELF-HOSTED-ADMIN-AUTH-003 — авторизация без Zero Trust

- Date: 2026-12-30.
- Cloudflare Zero Trust onboarding was cancelled by the user because it required authorization for charges beyond free limits. No paid plan was activated and no billing approval was completed.
- Replaced Access JWT dependency with a self-managed Pages Functions login flow:
  - `POST /api/admin/login`: checks a server-side `ADMIN_PASSWORD` secret, applies five failed attempts per hashed client IP per rolling 15-minute window, and creates a random 256-bit session token.
  - `GET /api/admin/session`: checks the opaque session against D1.
  - `POST /api/admin/logout`: revokes the session and expires the cookie.
  - `PUT /api/admin/content`: requires a valid session and same-origin Origin header; applies optimistic revision checking and stores a revision snapshot in D1.
  - `functions/api/admin/_auth.js`: shared session/password/cookie helpers.
- Session cookie: HttpOnly, Secure, SameSite=Strict, Path=/, 8-hour expiry. Only the SHA-256 token hash is stored in D1.
- Updated `cloudflare/cms/schema.sql` and added migration `cloudflare/cms/migrations/0002-admin-auth.sql` for `admin_sessions` and `admin_login_attempts`. Existing content tables are preserved.
- Updated CMS README to document the no-Zero-Trust setup and Preview-first configuration. Password is expected only as a Cloudflare Pages secret `ADMIN_PASSWORD`, never committed to Git.
- Not yet complete: admin editor UI, full inventory and stable mapping of all visible text on F1–F4, D1 migration application, Pages Preview secret configuration, browser auth/save tests, and Production setup. No Cloudflare dashboard resources were changed by the assistant.
- Next implementation step: establish stable keys for every editable DE/RU text node across F1–F4, add shared content loader, build mobile-friendly text-only admin UI, then seed D1 and test Preview.

## PSY-2026-12-30-ADMIN-EDITOR-FOUR-INDEPENDENT-PANELS-004 — редактор текстов F1–F4

- Date: 2026-12-30.
- Added stable `data-cms-key` identifiers to all bilingual text nodes in the four finalist HTML files. Inventory: F1 27 fields, F2 27, F3 26, F4 26. The different counts reflect actual page content; no structural content was added or removed.
- Created independent defaults files: `public/sites/f1/content-defaults.json` through `f4/content-defaults.json`.
- Updated each finalist's loader to read its own defaults and request `GET /api/content?site=fN`. The loader updates text content while retaining the existing DE/RU language attributes and layout.
- Created the same mobile-friendly text-only admin UI in each finalist: `public/sites/fN/admin/index.html` and `admin.js`. It includes login, DE/RU tabs, search, save, reload, logout, status feedback, and revision-conflict handling. No site selector, media editor, or design controls.
- Changed backend content APIs to use an explicit allowlist of `f1`–`f4` and separate D1 records. Added `cloudflare/cms/migrations/0003-independent-finalist-content.sql` for `finalist_content` and `finalist_content_revisions`.
- Updated `cloudflare/cms/README.md` to describe four independent panels and separate data records.
- Important: source implementation only. D1 migrations 0002/0003 have not been applied; Cloudflare Pages Preview secret has not been configured; no Preview deployment or browser QA is confirmed. Do not claim production readiness.
- Next: inspect the diff and syntax, run build/CI on the feature branch, then apply migrations and configure Preview only after user-controlled Cloudflare setup is ready.

## PSY-2026-12-30-ADMIN-ISOLATION-CORRECTION-005 — отдельные данные для каждого финалиста

- Date: 2026-12-30.
- Corrected the initial shared-record approach: each finalist now has an independent seed JSON and independent D1 record keyed by `f1`, `f2`, `f3`, or `f4`. No shared text record and no site selector.
- Added `cloudflare/cms/migrations/0003-independent-finalist-content.sql`.
- Updated public and admin content APIs to require the explicit finalist key and use separate content/revision rows.
- Updated each finalist's frontend loader to use its own `content-defaults.json` and `GET /api/content?site=fN`.
- Removed obsolete root-level shared `public/content-defaults.json`.
- Added four copies of the same mobile editor at `public/sites/fN/admin/`; each copy is configured for its own finalist. Text editor currently exposes bilingual nodes carrying `data-de` and `data-ru` (F1/F2: 27 fields each; F3/F4: 26 each).
- Remaining gap: static visible text without bilingual data attributes (e.g. some names, numeric labels, phone/email text and navigation text) has not yet been fully inventoried or made editable. Do not describe the current field list as complete.
- Not deployed or tested in a browser. D1 migrations, Pages secret, Preview deployment and mobile QA remain pending.

## PSY-2026-12-30-ADMIN-TEXT-INVENTORY-006 — expanded editable text inventory and consistency audit

- Date: 2026-12-30.
- Added remaining static visible text fields to F1–F4: practice name, phone, email, brand/location or wordmark, footer copyright, repeated navigation labels (M/B/L/A/F), and numeric values 18+, 3+, 2.
- Final CMS inventory: F1 60 unique fields / 65 HTML nodes; F2 60 / 65; F3 59 / 59; F4 59 / 59. Repeated F1/F2 navigation labels intentionally share a key so matching navigation copies stay synchronized within that finalist.
- Readback consistency audit across each HTML and its own `content-defaults.json`: missing keys 0; DE/RU seed mismatches 0.
- Corrected Russian practice name from the incorrect “Пространство для внутренних измерений” to “Пространство для внутренних изменений” in F1/F2 HTML and all four defaults.
- Fixed Base64URL character replacement in the IP-hash helper used for login rate limiting.
- Remaining: browser-visible dynamic photo counter and language toggle are UI controls, not CMS content; document `<title>` is not exposed in the editor. Browser QA, CI, D1 migration application, Cloudflare Preview secret and deployment remain unverified.

## PSY-2026-12-30-ADMIN-TEXT-INVENTORY-007 — final hero and navigation fields

- Added the B2 external navigation label to F1/F2 and split the F3/F4 hero title into three editable text spans while preserving the visual emphasis and line break.
- Final verified inventory: F1 61 unique fields / 66 HTML nodes; F2 61 / 66; F3 62 / 62; F4 62 / 62.
- Per-site readback confirms every CMS key exists in its own seed and every DE/RU value matches its HTML data attributes: missing keys 0, mismatches 0.
- Browser document titles remain outside the editor (metadata, not visible page copy); language switch and dynamic photo counter are interface controls, not editable page content.
- No browser/Pages deployment or live D1 validation is implied.

## PSY-2026-12-30-ADMIN-COPY-CONSISTENCY-008 — align shared practice facts across F1–F4

- User clarified that the four finalist websites must carry the same actual copy/content; the different field counts are not permission for different site content.
- Audit identified two factual content differences: F1/F2 displayed the shorter “Mainz · DE / RU” descriptor while F3/F4 displayed “Mainz · Erwachsene · Deutsch / Russisch”; the payment note “Alle Kassen und Selbstzahler” was present in F1/F2 but absent in F3/F4.
- Aligned F1/F2 location descriptor to the same German/Russian wording already used by F3/F4.
- Added the same bilingual payment note to F3/F4 footers, preserving their footer design and existing copyright.
- Re-read all four HTML files and CMS seed JSON files. All visible CMS keys have matching seed entries; DE/RU data attributes match their respective seed values: 0 missing keys, 0 mismatches per finalist.
- Field counts remain structurally different because F3/F4 split hero heading and professional descriptor into multiple editable spans, while F1/F2 keep some phrases in single fields. This is layout structure, not differing copy. The external B2 navigation label is specific to F1/F2.
- Hero headings are HTML overlays, not image-baked text. No image assets were edited.
- No production deployment or browser QA was performed.


## PSY-2026-12-31-CMS-EDITOR-SCOPE-009 — сузить редактор до реального контента практики

- Date: 2026-12-31 (Europe/Berlin).
- Причина: владелец обнаружил, что CMS показывала 59–62 поля, включая навигацию между дизайн-концепциями, служебные подписи секций «01 / Konzept», «02 / Rahmen», декоративные числовые показатели и другие неизменяемые элементы.
- Исправление в ветке `feature/admin-cms-cloudflare`: редактор F1–F4 теперь применяет явный allowlist только к контенту практики. Разрешены: заголовок/название практики и профессиональная шапка; описание групповой психотерапии и её условия; блок саморефлексии; контактная информация (адрес, телефон, email, часы связи, оплата и текст о входе).
- Удалены из интерфейса редактора все ключи навигации M/B/L/A/F, ссылки/названия каталогов, технические маркеры секций, декоративные footer-тексты и числовые показатели. Технические идентификаторы полей также скрыты.
- Область применения: четыре независимые панели F1–F4. Каждый редактор продолжает загружать данные только своего сайта; переключателя между сайтами нет.
- Для уже сохранённого D1-контента применяется тот же allowlist при загрузке, поэтому старые записи не возвращают лишние поля. Следующее сохранение отправляет только разрешённые поля.
- Изменены 8 файлов: четыре `content-defaults.json` и четыре `admin/admin.js`. Публичные HTML/дизайн, навигация, backend API, схема D1, авторизация и Production не изменялись.
- Ограничения проверки: изменения GitHub записаны, но Preview deployment и браузерная проверка четырёх панелей ещё не выполнены. Не считать исправление визуально принятым до проверки Preview.
- Следующий шаг: проверить на Preview каждую панель F1–F4, DE/RU, что видны только разрешённые поля; проверить загрузку старого D1 content и сохранение allowlist без изменения публичного оформления.


## PSY-2026-12-31-CMS-GROUP-COUNT-RESTORE-010 — вернуть редактирование размера группы

- Date: 2026-12-31.
- Исправлена ошибка в allowlist после сужения CMS: ключ `stat-3plus` был ошибочно исключён, поэтому Катя не могла редактировать количество участников группы.
- Ключ `stat-3plus` возвращён в allowlist всех четырёх редакторов F1–F4 и добавлен в defaults каждого сайта со значением 3+ для DE/RU.
- Остальные исключённые поля навигации и декоративные маркеры не возвращались.
- Изменены 8 файлов: 4 defaults JSON + 4 admin.js. Preview deployment и браузерная проверка после исправления ещё не подтверждены.

## PSY-2026-12-31-F1-GALLERY-CLEANUP-003
- Removed the unverified fifth F1 gallery image loaded from `https://festivation.com/images/authentic-palermo-neighborhoods.webp`.
- Updated F1 gallery selector from 5 to 4 images, including visible counter and button count.
- Removed the decorative empty card-tag element and its CSS from F3 and F4 hero cards; this was the small white square visible at the top-right of each hero image.
- Scope: `public/sites/f1/index.html`, `public/sites/f3/index.html`, `public/sites/f4/index.html`.
- Branch: `feature/admin-cms-cloudflare`.
- Verified by reading back all three files: Festivation URL absent, exactly four F1 photo buttons, counter 01 / 04, and no F3/F4 card-tag markup or CSS.
- No CMS, database, authentication, secrets, other photos, F2, production deployment, or other branches changed.
- Preview deployment/browser visual QA still pending.
