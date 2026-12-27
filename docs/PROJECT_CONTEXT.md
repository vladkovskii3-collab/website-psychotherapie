# Project context — website for a psychotherapeutic practice

Last reconstructed: 2026-12-25  
Status: active project; M4 deployed but not accepted.

## 1. Goal and audience

Build a bilingual website for a psychologist's practice in Germany. The principal goal is to present and promote planned group psychotherapy. The primary audience is Russian-speaking people in Germany, including migrants from Ukraine and people from Russia. German-speaking visitors are also welcome.

This is a free first real web project for the developer's practice and portfolio. The developer is responsible for design, implementation and technical delivery.

## 2. Confirmed site scope

The site is expected to contain:
- psychologist profile and professional activity;
- group psychotherapy description;
- separate Russian-language and German-language group information;
- participation process and conditions, only when confirmed;
- phone and email contacts;
- later, a contact form that sends inquiries to email without permanent storage of inquiry content on the website.

Do not invent qualifications, services, testimonials, medical promises, prices, dates, therapy conditions or outcomes. Use source material confirmed by the psychologist.

## 3. Design programme

Twelve independent concepts are planned:
- M1–M4: Minimal;
- B1–B4: Brutalism;
- L1–L4: Lost Places.

The concepts must differ in visual language, composition and spatial logic, not only in color. Work one concept at a time.

Developed concepts:
- M1 — Minimal / Extended.
- M2 — Image / Nature / Form.
- M3 — Art Space / Wechselbild.
- M4 — Experimental Minimalism.

M4 is the active concept. Do not start M5 or B/L concepts until M4 is explicitly accepted.

## 4. M4 design brief

M4 is an independent editorial/architectural direction:
- oversized typography as a structural part of the layout;
- deliberate layering and asymmetry;
- geometric constructions and framing;
- architectural photography, light and material texture;
- restrained motion;
- no heavy 3D.

The first implementation uses a mineral off-white background, graphite text, cobalt blue and orange accents, Space Grotesk display typography and DM Sans body typography. This is an implementation record, not proof that the design succeeded.

The owner reviewed the published first implementation and considered it unsuccessful. M4 is **not accepted**. The next design task is to diagnose the actual visual shortcomings and redesign the page. Do not defend the first version merely because it was implemented or deployed.

## 5. Repository and deployment architecture — verified 2026-12-25

Repository: [website-psychotherapie](https://github.com/vladkovskii3-collab/website-psychotherapie)  
Default branch: `main`  
Current `main` head at reconstruction: `ea6d0d6a0e45340cbd27b8a5251fdd4bbd42fd42`.

Important distinction:
- `main` is the repository default branch and the trigger branch for GitHub Pages.
- `.github/workflows/pages.yml` on `main` checks out `design/m3-art-space` and uploads its `public/` directory.
- Therefore `design/m3-art-space` is the actual published website-content branch for the current Pages workflow.
- `design/m4-experimental-minimalism` is the isolated M4 working branch.
- The M4 HTML was copied to `public/sites/m4/index.html` on the deployment-source branch; the published M4 file blob SHA observed during reconstruction was `d332bf70d945d7cac5176d5920e042a3717c75fb`.
- M4 source file: `public/sites/m4/index.html`.
- M4 implementation passport: `docs/M4-EXPERIMENTAL-MINIMALISM.md` on the M4 working branch.
- Public M4 URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/
- Public catalogue: https://vladkovskii3-collab.github.io/website-psychotherapie/

GitHub Actions:
- Pages workflow run #57, run ID `51814191617`, completed with conclusion `success` on 2026-12-25.
- This confirms deployment completed; it does not confirm visual quality, browser behavior or acceptance.

Other verified repository facts:
- The root `README.md` on `main` was only 94 bytes at reconstruction.
- Recursive tree inspection of `main` showed no root `AGENTS.md` and no `docs/` directory.
- Open PR #5 is an M3 PR from `design/m3-art-space` to `design/12-sites-gallery`; it is not an M4 PR and must not be mistaken for one.
- The existing workflow name still says “M1–M3” although its source branch now contains M4. This is a documentation inconsistency to review later; do not change the deployment workflow as part of this documentation setup.

## 6. Branch safety

Do not merge design branches wholesale into `main`. Do not change the deployment source or workflow without a separate plan and explicit authorization. Before changing any branch, inspect its current head and diff.

Documentation work is being prepared on a separate branch so the existing default/deployment trigger branch is not modified without review.

## 7. Visual references and user assets

The architectural images supplied in the 2026-12-25 conversation are design references only. They are not approved site assets. Do not copy, crop, edit, upload or embed them in M4 without explicit permission.

## 8. Current state and next actions

1. Establish and review the repository operating documentation.
2. Inspect the actual published M4 page and compare it with the agreed Experimental Minimalism brief and the owner's visual feedback.
3. Create a written defect diagnosis with evidence, prioritizing the mobile layout.
4. Propose a materially different M4 composition before implementation.
5. Implement only after the direction is clear; keep M4 isolated.
6. Run static checks, then real browser QA on mobile and desktop.
7. Verify deployment separately and obtain explicit owner acceptance.
8. Only after M4 acceptance may work move to M5.

## 9. Source links

- [Notion — main project page](https://app.notion.com/p/43f89dc36bd1816092faf84d0faf5f8f)
- [Notion — working page and development history](https://app.notion.com/p/44189dc36bd1818e9001dc59b28375a8)
- [GitHub repository](https://github.com/vladkovskii3-collab/website-psychotherapie)
- [Pages workflow](https://github.com/vladkovskii3-collab/website-psychotherapie/blob/main/.github/workflows/pages.yml)
- [M4 implementation branch](https://github.com/vladkovskii3-collab/website-psychotherapie/tree/design/m4-experimental-minimalism)
- [M4 published page](https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/)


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
