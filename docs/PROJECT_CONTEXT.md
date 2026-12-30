# Project context — website for a psychotherapeutic practice

Last reconciled: 2026-12-28  
Status: active; multiple concept families are maintained independently. The current owner-designated A-series focus is A9.

## 1. Purpose and audience

Build and present bilingual German/Russian website concepts for the psychotherapeutic practice **Räume für innere Bewegung** in Mainz, Germany. The principal content focus is psychodynamic group psychotherapy. The primary audience includes Russian-speaking adults in Germany; German-speaking visitors are also included. All public facts and copy must come from the psychologist's confirmed materials.

This is the developer's first real client website project and a portfolio case. Do not present an unselected design concept as the final accepted practice website.

## 2. Source of truth

- **Project intent, client feedback, original copy and owner decisions:** the two existing Notion pages below.
- **Technical implementation, files, branches, commits and CI/deployment evidence:** GitHub repository and the active source branch.
- **Chronology:** `docs/ACTIVITY_LOG.md` and the matching Notion working-history page.
- **Durable technical/design decisions:** `docs/DECISIONS.md` and Notion working history.
- **Mandatory workflow:** `AGENTS.md` and `docs/OPERATING_PROTOCOL.md`.

Notion:
- Main project page: https://app.notion.com/p/43f89dc36bd1816092faf84d0faf5f8f
- Working history, decisions, original text and design matrix: https://app.notion.com/p/44189dc36bd1818e9001dc59b28375a8

When sources conflict, follow the current explicit owner instruction for intent and the current repository/workflow for technical facts. Record and correct the stale document; do not preserve an obsolete instruction as if it were current.

## 3. Separate design programmes

### 3.1 Original 12-concept programme

The original design programme consists of three families with four complexity levels each:

- M1–M4 — Minimalism.
- B1–B4 — Brutalism.
- L1–L4 — Lost Places.

Concepts must differ in composition, interaction and visual language, not merely in palette. Acceptance is per concept. Do not apply a historical M4-specific gate as a global blocker for work the owner explicitly requests elsewhere.

### 3.2 Additional A-series

The A-series is a separate nine-entry design gallery, not a renumbering of the M/B/L programme.

- Active public IDs: A1, A2, A3, A4, A5, A8, A9, A10 and A11.
- A6 and A7 were removed at the owner's request. Do not recreate them or renumber the remaining IDs without explicit instruction.
- A-series overview source: `public/sites/a-series/index.html`.
- Public overview: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/a-series/
- A8 — Light Editorial.
- A9 — Dark Passage.
- A10 — Brick Archive.
- A11 — Green Reclaim.
- A1–A5 remain existing earlier A-series variants.

On 2026-12-28 the owner said A9 appears to be the last A-series site still to finish. Therefore A9 is the current owner-designated focus. This does not imply that every other concept is accepted or that all client presentation decisions are closed.

## 4. Current A9 state

Source: `public/sites/b1-j/index.html` on `design/12-sites-gallery`.

Final photo mapping recovered from GitHub Issue #9, A9 Dark comment:
- Hero background: photo #6, `pexels-onkysf-27530488`, 6000×4000.
- Separate Hero card: photo #2, `pexels-mogilat-5525034`, 7952×5304; subtle `brightness(.82)` retained.
- Translucent background under “Der Rahmen der Gruppen”: photo #4, `pexels-betusmusum-13967486`, 5184×3456.
- Small image beside “Wartezimmer und Türöffnung”: photo #5, `pexels-faceless-36449565`, 3993×2994.

The group-note horizontal offset was aligned to A10: `margin-left:4%` in both base and mobile CSS. The exact German/Russian note, typography and other layout properties were preserved.

A-series overview copy and metadata now state nine concepts. A6/A7 are absent; A1–A5 and A8–A11 remain.

The final source mappings were re-read and the related Pages runs completed successfully. The owner reviewed the mobile result and approved the final photo sequence. Agent-side independent browser/network and desktop viewport QA were not performed; do not claim those checks.

See the dated A9 entries in `docs/ACTIVITY_LOG.md` and the Notion working history for exact commits, run IDs and correction history.

## 5. Repository and deployment architecture — verified 2026-12-28

Repository: https://github.com/vladkovskii3-collab/website-psychotherapie  
Default branch: `main`  
Website source branch: `design/12-sites-gallery`  
Current source head at this reconciliation: `7b15d8daf5cf02bcb735d724ca9195dc9c790d20` (documentation-history commit; source pages contain the preceding A9/A-series changes).

GitHub Pages:
- The workflow is triggered from `main`.
- The workflow checks out `design/12-sites-gallery`.
- It publishes the `public/` directory from that source branch.
- The root catalogue is `public/index.html`.
- The A-series overview is `public/sites/a-series/index.html`.
- Individual concept pages are under `public/sites/`.

Always inspect `.github/workflows/pages.yml` before deployment; this description is a dated snapshot, not a substitute for checking the actual workflow. A commit to `main` can trigger publication but does not itself supply the website HTML.

Documentation:
- Repository-wide operating documentation is maintained separately on `docs/project-operating-system`.
- Draft PR #6: https://github.com/vladkovskii3-collab/website-psychotherapie/pull/6
- PR #6 is open, Draft and unmerged. Documentation updates belong on that existing branch/PR. Do not merge it or change `main` without explicit owner authorization.
- The active design branch also has its own activity log; keep the two records aligned where the current work is mirrored.

## 6. Content boundaries

- Use only facts and original copy confirmed by the psychologist.
- Do not invent qualifications, services, testimonials, outcomes, fees, dates, opening hours, group schedules or insurance guarantees.
- Keep the psychologist's original German text distinct from editorial Russian translations.
- Do not imply that individual-therapy availability or terms automatically apply to future group therapy.
- Do not add an online booking system or FAQ unless the owner explicitly changes scope.
- See the detailed confirmed content passport and historical source notes below before changing public copy.

## 7. Image and asset rules

- Recover exact selections from the current conversation, Notion history and GitHub Issue #9 / activity log before asking the owner to repeat them.
- A direct owner instruction to use a specific original in a specific page location is explicit authorization for that placement. Do not extend that permission to other pages or uses.
- Preserve the original source, dimensions, author/credit and permission information. Do not substitute similar images for exact selected images.
- Check every mapping and image reference independently. Deployment success does not prove that the correct image rendered in the browser.

## 8. Verification and acceptance

Report evidence separately:
1. source/diff readback;
2. static validation or automated tests;
3. Pages workflow and artifact;
4. actual browser rendering/network behavior at named viewports;
5. owner visual acceptance.

A commit or successful Pages run is not browser QA. A user screenshot/approval is valid owner feedback, but does not imply that the agent independently ran browser checks. Acceptance is tracked per concept.

## 9. Current next action

Continue with A9 as the current owner-designated A-series focus. Do not start a different concept, change unrelated pages, alter global navigation or redesign the site unless the owner asks. If A9 is considered complete after the current visual review, ask for/record explicit closure rather than assuming it.



## 10. Psychologist-confirmed content and operational constraints — recovered from Notion

The working-history page contains the primary source text and a current content passport dated 2026-12-25. This section is a compact implementation summary; before publishing copy, consult the original Notion text and obtain any required approval.

### Professional identity and language

- Name used in the supplied materials: **Dipl.-Psych. Ekaterina Drunk**.
- Professional designation in the content passport: **Psychologische Psychotherapeutin für tiefenpsychologisch fundierte Psychotherapie**.
- Languages: Russian and German. She does not speak Ukrainian.
- Audience: adults 18+. Russian-language and German-language groups are separate; do not mix them or describe the service as Ukrainian-language therapy.
- Practice / project name: **Räume für innere Bewegung**.

### Group psychotherapy — confirmed details

- Central offer: psychodynamic group psychotherapy.
- Group size: 3–9 participants. Around 5 is the psychologist's expectation, not a guaranteed fixed size.
- Group starts as soon as the required number of participants has been recruited.
- Before joining, there is a preliminary individual meeting / meetings with the psychologist. The number of meetings is not specified.
- September 2027 (Russian group) and October 2027 (German group) were mentioned only as tentative ideas. Do not publish these months as confirmed start dates.
- The owner decided not to ask the psychologist again about the already-answered preliminary meeting or the phrase “Alle Kassen und privat”. Do not reopen closed questions without a real reason.
- Do not promise specific insurance reimbursement for a particular group beyond the wording supplied by the psychologist.

### Original group text supplied by the psychologist

Keep the German original distinct from any translation or assistant-edited version:

> Ein besonderer Schwerpunkt meiner Praxis liegt in der psychodynamischen Gruppentherapie.
>
> In der Gruppe begegnen sich Menschen mit unterschiedlichen Lebensgeschichten und Erfahrungen. Im gemeinsamen Erleben und im Austausch miteinander werden persönliche Themen, innere Konflikte und wiederkehrende Beziehungsmuster erfahrbar.
>
> Die Beziehungen innerhalb der Gruppe eröffnen die Möglichkeit, sich selbst und andere auf eine neue Weise wahrzunehmen und bisher wenig verstandene Zusammenhänge des eigenen Erlebens zu entdecken.
>
> So entsteht ein Raum, in dem persönliche Entwicklung, neue Erfahrungen und innere Veränderung möglich werden.

Short original accent:

> Die Gruppe ist mehr als ein Ort des Austauschs. Sie ist ein Beziehungsraum, in dem sich innere Konflikte und vertraute Beziehungsmuster im gemeinsamen Erleben zeigen und neu verstanden werden können.

The short version may be used as an accent; it does not replace the extended original. Any Russian translation remains an editorial translation until approved.

### Professional approach and content boundaries

- The psychologist identifies with psychoanalytic psychotherapy and depth psychology; do not present these terms as exact legal/professional synonyms in every context.
- Introspection / capacity for self-reflection is an important suitability condition for psychodynamic therapy. Explain this respectfully if it is included; do not use stigmatizing wording.
- Do not invent an explanatory paragraph in the psychologist's voice.
- The individual-therapy description and 50-minute session details in Notion refer to individual depth-psychologically oriented conversations. Do not imply those terms automatically apply to the future groups or that individual appointments are currently available.
- No FAQ is wanted.
- Keep biography and personal detail minimal.
- Do not add testimonials, outcome promises, unconfirmed credentials, additional services or marketing slogans.

### Contacts and form

- Email: **praxis-drunk@proton.me**.
- Phone: **0157 362 362 59**.
- Known telephone availability: Monday, 12:00–13:40. This is not a full set of practice opening hours.
- No online booking is required.
- People may express interest in a group by email or phone.
- A simple free-text contact form is agreed in principle. It must send to the psychologist's email and must not create a site-side CRM, inquiry database or persistent copy of messages.
- Warn visitors not to submit diagnoses, illness details, treatment history or other sensitive health information.
- Do not claim that email providers do not retain messages. Document the real provider and data flow in the privacy notice.

### Other details requiring care

- The psychologist supplied the wording **“Alle Kassen und privat”**. Keep it as supplied; do not expand it into unverified promises about coverage for every future group.
- The psychologist requested the organizational note “Ich biete kein Wartezimmer an. Bitte klingeln Sie zu dem vereinbarten Termin. Ich öffne Ihnen umgehend.” Place it only in an appropriate lower-page organizational section and confirm that it applies to the actual group venue before publication.
- Exact practice / group venue address, final group schedule, final copy approval, contact-form provider/data flow, Impressum details and Datenschutzerklärung details remain open.
- Visual preferences recorded in Notion: minimalism, little biography, and possible inspiration from Lost Places, old red-brick factories or an abandoned villa. These are references, not mandatory imagery. Do not copy the colleague reference site or its identity.
- The first M1 hero was strongly liked by the owner and was to be preserved as an original backup while M1 Extended was developed. Do not alter M1 during M4 work.

### Historical-note precedence

The Notion working page contains older records with earlier concept names, color-family assumptions, and old “do not start M3/M4” gates. Those are historical snapshots, not current instructions. Use the current owner-provided 12-concept structure and the latest dated project status above. Do not delete the historical records; record any future reconciliation as a new decision.


## L1 Lost Places — first implementation status (2026-12-26)

- L1 is implemented in the existing `design/12-sites-gallery` branch; no separate branch was created.
- Preview path: `/sites/l1/`; catalogue path: `/previews/concepts/` remains the root design gallery. Pages run #90 (ID `51972099477`) completed successfully; public L1 URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l1/.
- Four place options: Krowiarki Palace (Poland), a vacant factory in Duluth (USA), Swanbourne Hospital (Perth, Australia), and St Mary's abandoned church interior in Shalalth (Canada). Each location has one hero image, not a multi-angle gallery.
- Image credits are grouped at the bottom in `Bildnachweise`; no photographer names appear under the hero image.
- B2's primary intro now uses the psychologist's original opening sentence. The complete original four-paragraph group-therapy text remains intact.
- All existing pages M1–M4 and B1–B4 now link to all twelve concept slots. L2–L4 currently lead to their catalogue placeholders until those pages exist.
- Implementation commits: `4e3a98fe3f284e4733b4d44cebe64cda08c6d587`, `d8ce7a4b58e3c133bb49e22e02c59b8c09795177`.
- Deployment trigger commit on `main`: `3b1274b17cf77dac8885547fca735f57d09e4f3e`; run/public rendering not yet verified.
- Browser QA and image-load verification remain pending. Do not mark L1 accepted until the owner reviews the real mobile and desktop pages.


## B2 hero identity correction — 2026-12-26

B2's hero now uses the same practice identity as the other concepts: “Räume für innere Bewegung”, followed by Dipl.-Psych. Ekaterina Drunk and her confirmed professional designation. The full original four-paragraph group-therapy copy remains in the body. Source commit: `24b16ed4d21221a0c219bbe69e5b649cd6358df2` on `design/12-sites-gallery`. Pages run #92 was queued at the time of this note; deployment and browser QA remain separate checks.


## B2 hero correction — deployment verified (2026-12-26)

The B2 hero identity correction is deployed. GitHub Pages run #92 (`51972653659`) completed successfully; all deploy steps passed. The workflow source is `design/12-sites-gallery` / `public/`. B2 now uses “Räume für innere Bewegung” and the psychologist's name and confirmed professional designation; the original four-paragraph group-therapy copy remains. Source commit: `24b16ed4d21221a0c219bbe69e5b649cd6358df2`. Browser QA on mobile/desktop remains pending; deployment is not visual acceptance.


## B2 hero identity correction — deployment verified (2026-12-26)

- B2 now uses the practice identity “Räume für innere Bewegung”, with Dipl.-Psych. Ekaterina Drunk and her professional designation in the hero. The full original group-therapy copy remains in the body.
- Source commit: 24b16ed4d21221a0c219bbe69e5b649cd6358df2 on design/12-sites-gallery.
- Pages run #92 / 51972653659 completed successfully; artifact 17922040098 was created. This verifies deployment only, not browser rendering or user acceptance.
- Next: owner reviews B2 and L1 on a real phone; L2–L4 remain catalogue placeholders.


## L1 — Krowiarki Palace eight-image photo series — 2026-12-26

- User selected eight specific Wikimedia Commons photos for Krowiarki Palace, Poland. The first image (Ctt at Polish Wikipedia) is the hero; the other seven are distributed through L1's story, mosaic and lower photo slots.
- Original Commons JPEGs are saved locally in public/assets/krowiarki/ on design/12-sites-gallery. They were downloaded by the Pages workflow, validated as JPEGs and committed in asset commit 424da11a6ab53dfde4d1424da66d6cced2645cc5; source mapping commit 42fa1d9bc9386bf45f1de810df20193f429079ae.
- L1 loads these eight images from local paths; credits link to the original Commons file pages and include authors/licenses.
- Pages run #108 / ID 51987006151 completed successfully; artifact 17927695150 contains all eight local assets. Public URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l1/.
- Remaining gate: actual Android/desktop browser QA and owner visual acceptance. Deployment and asset inclusion are verified; rendered appearance is not yet accepted.


## L1 — Drapetsona Fertilizer Factory correction — 2026-12-26

- Correct location: former Drapetsona Fertilizer and Chemical Products Factory (Drapetsona Fertilizer Factory / Lipasmata Drapetsonas), Greece. Official history: https://lipasmatapark.gr/en/history/ ; Commons category: https://commons.wikimedia.org/wiki/Category:Drapetsona_Fertilizer_Factory ; coordinates 37.94321, 23.61678.
- L1 already has six Wikimedia Commons photo entries for Drapetsona as the first location tab. The user screenshot had Jałówka selected (third tab), which obscured the factory series.
- Fixed `setPlace()` crash: six-photo factory array was followed by unconditional reads of photos[6] and photos[7]. The factory now updates title, count and credits without out-of-range access.
- Kept the six-photo gallery unchanged. For Drapetsona only, four subtle image placements are mapped to hero background, two transition sections and the group-therapy section. Other location series retain their existing mapping with safe fallback.
- Source commit: 215e57519ed992498f0d5da797af5cf83ddaf92e on design/12-sites-gallery. Pages run #109 / 51987668729 succeeded. Public L1 URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l1/.
- Browser visual QA and user acceptance remain pending; successful deployment alone does not confirm the rendered result.


## L1 — Drapetsona: eight-photo gallery deployed (2026-12-26)

- The Drapetsona Fertilizer Factory tab now contains eight photos: the six previously selected images plus the two later selections, photo 38 (silos by the water) and photo 46 (black-and-white industrial hall).
- The two added WebP assets are stored locally in `public/assets/drapetsona/` and appear as gallery items 07 and 08. Existing six images were preserved.
- Source branch: `design/12-sites-gallery`; HTML commit: `1c661d3c33e37983fd0034d522349f78185f5588`; final asset commits: `d6c382b248e673cac5c40f291628d784c1b765cc` and `b49375360b790b5c704232c9b0f02ab909218a21`.
- Pages run #111 / `51995574180` completed successfully. Artifact `17930936176` contains the L1 HTML and both new local assets; decoded WebP validation and JavaScript syntax check passed.
- Public URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l1/.
- Browser QA and owner acceptance remain pending. Deployment success is not proof of correct mobile/desktop rendering.
- Next: owner checks all eight Drapetsona photos, gallery order/crops, location switching and DE/RU on phone and desktop.


## 2026-12-27 update — L2 accepted; L3 The Passage deployed; cross-concept navigation

- Owner explicitly confirmed: **L2 can be closed**. L2 remains accepted as a completed concept; do not redesign it without a concrete defect or a new explicit request.
- L3 — **The Passage** is implemented and deployed. It is intentionally distinct from L1's multi-location Field Archive and L2's five-room switcher: one full-width architectural photograph, no room selector, no photo gallery, and a concise information sequence beneath the hero.
- L3 uses the locally stored original `public/assets/l3/lipotmez-opni-corridor.jpg` (4096 × 3072, 2,310,955 bytes), credited to Random photos 1989 under CC BY-SA 4.0. The image is explicitly identified as an architectural visual, not a photograph of the psychologist's actual practice rooms. Source and license are recorded in `public/sites/l3/SOURCES.md`.
- L3 supports DE/RU, the shared twelve-theme palette, contact details, group information and direct navigation among concepts. The concept catalogue now links directly to L3.
- Direct L3 links replaced the former placeholders on M1–M4, B1–B4, L1 and L2. Only the navigation link was changed on these ten existing pages; their design and page copy were not redesigned.
- The earlier unrequested L2 individual-therapy copy expansion was reverted. L2 content is restored to the previously reviewed state.
- Deployment: Pages run #144 / ID `52042646633` completed successfully; artifact ID `17949301311` (72,471,754 bytes). The workflow passed L2 validation, L3 original-image download/JPEG validation, L3 single-image/palette/bilingual/navigation/contact/JS validation, artifact upload and Deploy.
- Source branch: `design/12-sites-gallery`; deployment trigger branch: `main`. L3's final HTML blob SHA: `a173331a6f08f373347a509f84222f0560ba2c82`. L3 catalog entry commit: `062e02808eb6ca03aed35406f188f27ba0e0a01c`. The workflow downloaded and committed the local image in asset commit `5cbe492beed70090e5c797620f65404af549c9bc`.
- **Not verified:** direct browser render, mobile/desktop crop, real-device interaction, runtime console/network, and owner visual acceptance. Pages success confirms publication and validated assets/source, not final visual approval.
- Next: owner reviews L3 on phone and desktop. L4 remains the next unimplemented Lost Places concept.
