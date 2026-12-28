

## PSY-2026-12-26-L2-002 — THE LOST THRESHOLD: пять комнат практики и архитектурные переходы

- Date/time: 2026-12-26T23:52:15+01:00 (Europe/Berlin; approximate session timestamp).
- Status: implementation and GitHub Pages deployment completed; owner visual acceptance pending.
- Action: replaced the first photo/location-led L2 prototype with a therapist-focused five-room interface. Desktop uses a vertical room menu; mobile uses a horizontally scrollable room menu. Selecting a room changes both its content and architectural photograph. A CSS door-shutter transition closes/reopens the scene. This is a CSS transition, not true 3D camera navigation.
- Purpose: follow owner feedback that the first L2 looked good but overemphasized abandoned-building photos; the psychologist and therapy content must be the primary subject.
- Scope: site branch `design/12-sites-gallery`; `public/sites/l2/index.html`; `public/assets/l2/SOURCES.md`; `public/assets/l2/*.jpg`; Pages workflow on `main`. No L1, M1–M4 or B1–B4 source files changed.
- Five rooms: Praxis (psychologist and confirmed qualification); Therapie (psychologist's original German text); Gruppen (original German group-therapy text and confirmed group facts); Kosten (exact confirmed phrase “Alle Kassen und privat”); Kontakt (email, phone, Monday 12:00–13:40 telephone availability, Mainz and provided waiting-room/access text). Russian copy is a working translation, not a psychologist-approved final translation.
- Photo replacements: Fabianowo Brickworks interior, Poznań (SagbataMaesho, CC BY-SA 4.0); monumental stair interior of Sanatorium Imereti, Tskaltubo (Yarkolp, CC BY-SA 3.0); added Meshakhte Sanatorium image (Yarkolp, CC BY-SA 3.0). Retained Whitchurch corridor (Public Domain) and St. Louis industrial hall (Joshua Cooke, CC BY-SA 4.0). All five assets are stored locally; sources and licenses are documented in `public/assets/l2/SOURCES.md`.
- Key commits: room redesign `f044673486b24f3f2ea9b6e9e3d577981bc8dd38`; sources update `2bb79ce89f04c206052e891126e138d1d2fdbb4b`; refreshed local image assets `6f73101aed4c65832182ee92b6468df9ea35ee12`; final copy cleanup `734fb9ba1897d6771296f2c4446b7eb835836ee2`.
- Deployment: Pages run #124 / ID `52020786575`, completed / success. Artifact ID `17940535752`, size 70,273,887 bytes, SHA-256 `faff3555c554d688c36fbf5c8523bbf55ed61362da955c77f3f361cc3f1695b0`. Public preview: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l2/.
- Checks passed: GitHub Actions pre-deploy validator found all five room IDs; inline JavaScript passed `node --check`; all five expected local JPEG files existed, exceeded the minimum size threshold and had JPEG signatures; source contained `prefers-reduced-motion` and `aria-pressed`; Pages Deploy step and run completed successfully. Notion matching entry was appended and read back successfully.
- Not checked: independent browser rendering on an actual Android phone or desktop; real-device crop/spacing; runtime console/network behavior; full manual accessibility QA; owner acceptance. A successful CI/deployment is not browser QA or design acceptance.
- Next: owner opens the new preview on a phone, tests all five room buttons and the door-shutter transition, and reports any visual/content issues. Keep L2 unaccepted until explicit owner approval.


## PSY-2026-12-27-L2-RESPONSIVE-001 — исправление mobile overflow и full-bleed desktop — started

- Date/time: 2026-12-27T00:02:58+01:00 (Europe/Berlin).
- Status: started.
- Action: устранить горизонтальное переполнение длинных немецких заголовков на телефоне и переработать desktop-композицию L2 так, чтобы фотография занимала всю площадь сцены, а текст оставался читаемым поверх неё.
- Purpose: выполнить два конкретных замечания владельца по предоставленным скриншотам Android.
- Scope: source branch `design/12-sites-gallery`; `public/sites/l2/index.html`; после проверки — controlled Pages redeployment via existing workflow. L1, M1–M4, B1–B4 и содержание психолога вне области изменений.
- Evidence before change: source blob `2504f4e7637ade907b96c3ed46aa05bcc02d9bbd`; owner screenshots `12003.jpg`, `12004.jpg`, `12002.jpg` show clipped long H1 words on 707×1536 screenshots and desktop image confined to a narrow right column.
- Planned change: mobile fluid heading scale plus `overflow-wrap:anywhere`/hyphenation; desktop full-bleed image with readable paper overlay panel; preserve mobile stacked image below content and all room behavior.
- Checks planned: inspect exact CSS diff, validate source/JavaScript and all local image references through existing Actions validator, verify Pages run and artifact. Real browser QA is unavailable in this pass and will remain explicitly unverified.
- Next: complete source update, trigger the existing Pages workflow without changing its deployment source, inspect CI/deployment, mirror completion to Notion.


### PSY-2026-12-27-L2-RESPONSIVE-001 — completion

- Date/time: 2026-12-27T00:04:09+01:00 (Europe/Berlin).
- Status: source update and Pages deployment completed; owner visual acceptance pending.
- Changes: mobile H1 now uses a smaller fluid scale, `overflow-wrap:anywhere` and hyphenation so long German compounds cannot push the layout beyond the viewport. Desktop L2 now uses a full-bleed room photograph covering the entire stage, with a readable off-white content panel layered over it. Mobile keeps the text-first, full-width photograph-below-content structure; the desktop overlay is reset for the mobile breakpoint.
- Scope: `design/12-sites-gallery`, `public/sites/l2/index.html`; deployment trigger only in `main/.github/workflows/pages.yml`. No L1, M1–M4 or B1–B4 site source was changed.
- Source commit: `fb4f5f492d82b718eb17ee426755f017a02aa24a`; final HTML blob SHA `1b98a59a2b49dff0d3fc1547cfda388f1343a493`. Deployment trigger commit: `58a3bed4de71d82aa31698ee5651beabe4f5d4a2`.
- CI/deployment: Pages run #126 / ID `52022125844` completed / success. All steps passed, including L2 validation, Pages artifact upload and Deploy. Artifact ID `17940768455`, 70,274,018 bytes, SHA-256 `20c5878902ecec77fc2724a1ea10e161fdf3dda65e4882fdad208345d3426fda`.
- Static readback: confirmed full-bleed desktop CSS, mobile wrapping and responsive reset, single inline JavaScript block. Existing Actions validator passed: five rooms present, JS syntax OK, five local JPEG files present with JPEG signatures, reduced-motion and ARIA state markers present.
- Not checked: actual browser rendering after deployment on Android or desktop; final heading line breaks at every viewport; image focal crop on real screens; runtime console/network; manual WCAG audit. Deployment and static checks do not prove visual quality.
- Public URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l2/
- Next: owner refreshes L2 on phone and desktop. Confirm whether mobile headings now fit and whether the full-screen desktop photo has the desired visual weight. Keep the iteration pending acceptance until owner feedback.


## PSY-2026-12-27-L2-DESKTOP-PANEL-TOP-001 — completed

- Date: 2026-12-27 (Europe/Berlin).
- Owner feedback: current L2 full-bleed desktop composition approved as visually strong; requested one cosmetic adjustment only — move the text panel from vertical center to the upper part of the image, aligned with the level of the room navigation switches. Photo changes are explicitly deferred.
- Change: desktop `.room-stage` alignment changed from `align-items:center` to `align-items:flex-start`. Existing stage top padding is retained to give the panel breathing room below the top bar. Mobile media query still explicitly sets `align-items:stretch`; mobile layout is unchanged.
- Scope: `design/12-sites-gallery`, `public/sites/l2/index.html`. No photos or copy changed.
- Source commit: `a573411be46f156acc0baab0e7cfe809c29ac253`; content SHA: `7441403b7934b943304627e77f6ff35c7461e72a`.
- Deployment and post-deploy visual QA: pending.
- Next: publish through existing GitHub Pages workflow; owner to check desktop panel position. Photo-to-room mapping is a separate later task.



## PSY-2026-12-27-L2-IMAGES-005 — пять сгенерированных фотографий загружены и опубликованы

Дата: 27.12.2026 (Europe/Berlin). Статус: **загружено, собрано, проверено и опубликовано**.

Владелец утвердил визуальный маршрут L2 из пяти сцен:
1. Praxis — вход в здание.
2. Therapie — длинный коридор.
3. Gruppen — отдельная заброшенная комната со стульями в круге.
4. Kosten — пустой кабинет со старым письменным столом.
5. Kontakt — открытая старая дверь, ведущая к зелени и дневному свету.

**Решение по передаче файлов:** вместо неработавшей отправки бинарных файлов через Contents API изображения были переданы как Git blobs через Git Data API и добавлены в дерево ветки напрямую. Это устранило ограничение текстового upload-коннектора. Никаких внешних image hotlinks не используется.

**Загруженные локальные файлы и контрольные суммы:**
- public/assets/l2/generated-01-entrance.avif — 512×342, 3,922 bytes, SHA-256 06cb1f478ca4d49e6d038cb1d2ae06c58c7e076fab06ed3cb94be0ab37e3d7ba.
- public/assets/l2/generated-02-corridor.avif — 480×640, 4,198 bytes, SHA-256 f51a6338bff980ab1de556d64cd34a9a40d6bfcefbcf6e9ce864bb4ce33640f0.
- public/assets/l2/generated-03-group.avif — 480×525, 3,355 bytes, SHA-256 5c360ff41d90e004b41fae80d0c36b89a417804712e865c91913f017aa6ea669.
- public/assets/l2/generated-04-costs.avif — 512×384, 3,125 bytes, SHA-256 ecb3641745fcfc65667cdae8f528ea28ba174a611f69c6de73465dcdc4692135.
- public/assets/l2/generated-05-exit.avif — 420×560, 4,376 bytes, SHA-256 dc6b415b70f70640c1c6a5b431173e630ea946dbc2be89721fb03765b7bd7a16.

**Связка переключателей:** praxis → generated-01-entrance; therapie → generated-02-corridor; gruppen → generated-03-group; kosten → generated-04-costs; kontakt → generated-05-exit.

Страница public/sites/l2/index.html обновлена; старые фото-референсы убраны из активных комнат и из видимого блока фото-кредитов. В public/assets/l2/SOURCES.md записано происхождение изображений. Они прямо обозначены как AI-generated concept illustrations, не как документальные фотографии и не как снимки реального здания/помещений практики; лицензия третьей стороны им не приписывается.

**GitHub:** ветка design/12-sites-gallery; HTML commit 7b7254421858e76182f9af6524cef465683e9f4c; source-note commit fc5ed84555c35325b5ea1834bbbfab9d870115eb; рабочий Pages workflow commit 509a9e7db4b2f07fe90d0a76a8e5e22725a4859f. Финальный HTML blob SHA 146643fdd292234e0cd9f5a8cd7db8433548a384.

**Публикация:** GitHub Actions Pages run #130 / ID 52028485503, completed / success. Все шаги зелёные: L2 validation, Configure Pages, Upload gallery и Deploy. Artifact ID 17943855549, size 70,297,625 bytes, SHA-256 8bff7cfbf33294f12a86028934b4f56157935d76ba2ae82bef880b22348dab31.

**Проверки артефакта:** ZIP Pages artifact скачан и распакован; вложенный tar содержит все пять файлов. SHA-256 каждого AVIF в артефакте совпал с локальным оригиналом. В собранном HTML подтверждены все пять mappings; inline JavaScript прошёл node --check. Actions validator отдельно проверил AVIF signatures, размеры, наличие файлов, точный room mapping, reduced-motion и aria-pressed.

**Ограничение:** независимый визуальный просмотр сайта в реальном браузере на устройстве пользователя после публикации не выполнялся. Проверка артефакта доказывает, что точные файлы и ссылки попали в Pages build и Deploy completed; она не заменяет финальную визуальную приёмку и проверку кадрирования на телефоне/desktop.

Публичный адрес: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l2/

Следующий шаг: владелец обновляет L2 и смотрит последовательность пяти сцен. При необходимости меняем только кадрирование/размер файлов или конкретные изображения, не трогая композицию и тексты без отдельного запроса.


## PSY-2026-12-27-NAV-001 — L2 acceptance, cross-concept navigation and M3 palette repair

- Date/time: 2026-12-27T02:26:40+01:00 (Europe/Berlin).
- Status: source changes and Pages deployment completed; L2 accepted by owner.
- Action: recorded the owner's explicit instruction that L2 can be closed. Replaced the stale L2 placeholder links with direct `../l2/` routes across M1–M4, B1–B4 and L1. Added a consistent “Alle Konzepte / Все концепты” catalogue button to all ten existing concept pages. Added a full direct concept-navigation strip to L2 so users can move from L2 to every existing concept without returning to the catalogue.
- M3 palette diagnosis: its four new swatches and CSS token definitions were present, but the JavaScript `themeColors` allow-list still contained only the original eight keys. Selecting any of the four new palettes therefore fell back to Opaline. Added `pure-white`, `pure-black`, `graphite` and `forest` to the allow-list; did not alter the room photographs or the existing palette values.
- Scope: source branch `design/12-sites-gallery`; `public/sites/{m1,m2,m3,m4,b1,b2,b3,b4,l1,l2}/index.html`. Deployment trigger only: `main/.github/workflows/pages.yml`. No images, psychologist copy, room sequence or other concept layouts were changed.
- Source commits: M1 `78516a5cebfe6ad5cf6e69547da8506f5e1fcb38`; M2 `41b84e6d9e2acc0d6702319e1f30a8f393338b00`; M3 `9ef7925e361553785f5f2e001c3b68b400e0680b`; M4 `1da70a7f2dea87c9e9bf29e11eef2bb60a29eaaf`; B1 `9f573f298a85333f9b84c96fb56d0079ea1c8aa8`; B2 `6722f65aa18a2cf2006a6ec7587963b6efe2e514`; B3 `906653fd1278614e57fce2d4c2c4ea69ef511a67`; B4 `f742fb425b363eabf2e2f45d040265a3c1dcacbb`; L1 `09d874b4210f59fe47c32e86dc81b1e06addd27c`; L2 `ded284672212f3950751da64dad2fe94f849c881`.
- Deployment trigger commit: `ad371d25c74751c4e548cf2ea72bf96797f77762`. GitHub Pages run #139 / ID `52037779996` completed / success; all job steps, including L2 validation, artifact upload and Deploy, succeeded.
- Static source checks: inspected all ten current HTML files; confirmed the catalogue button exists on all ten; confirmed direct L2 links from M1–M4, B1–B4 and L1; confirmed L2 has its own full concept directory; confirmed M3's theme allow-list contains all four new keys and the malformed extra closing angle bracket is absent.
- CI checks: existing workflow validator passed five L2 room mappings, inline JavaScript syntax, five local JPEG signatures, reduced-motion and ARIA markers. Deployment completed successfully.
- Not checked: real-browser interaction on Android/desktop, actual click-through for every link, runtime console/network, and actual M3 palette rendering on a device. A local browser/runtime check was unavailable; CI and static source inspection are not browser QA.
- Process note: the required pre-change `started` activity entry was not written before the source edits; this completion entry records the deviation rather than backdating a fabricated entry.
- Acceptance: owner's explicit “L2 можно закрывать” is recorded as L2 design acceptance. Further L2 work is limited to concrete defects or explicit owner requests.
- Next: owner checks M3's Pure Black, Graphite and Forest swatches and uses the new catalogue/direct L2 navigation on mobile. L3 is the next Lost Places concept, subject to recovering its approved brief first.


## PSY-2026-12-27-L3-001 — L3 concept discovery and implementation — started

- Date/time: 2026-12-27T03:01:19+01:00 (Europe/Berlin).
- Status: started.
- Action: recovered the active project context and mandatory operating protocol; loaded the Lost Places Art Director, Frontend Design and Grid Architect procedures; inspected the current L1/L2 source and the actual Pages workflow; researched reusable Wikimedia Commons corridor imagery and verified the selected source's attribution/share-alike terms.
- Purpose: create L3 as a genuinely distinct Lost Places concept, without redesigning or changing the accepted L2 or other sites. Owner requested a single dominant architectural photograph and minimal therapist/group information, with a special preference for corridor imagery.
- Scope planned: design/12-sites-gallery; new public/sites/l3/index.html, update only the L3 catalog entry in public/index.html, add an L3 design passport and image-source manifest. Do not edit M1–M4, B1–B4, L1 or the accepted L2.
- Working direction: L3 / THE PASSAGE — one large, uninterrupted abandoned-hospital corridor image; no room switcher, no gallery, no left rail; restrained caption and a compact group-therapy information section beneath. Mobile-first crop and layout; shared 12-theme palette; DE/RU toggle; direct concept navigation.
- Image research: Wikimedia Commons file “Budapest, Lipótmező, OPNI, 21.jpg”, 4096 × 3072, author Random photos 1989, CC BY-SA 4.0. Page: https://commons.wikimedia.org/wiki/File:Budapest,_Lipótmező,_OPNI,_21.jpg. The original is downloaded via the canonical Wikimedia Commons Special:FilePath route and stored locally without edits.
- Owner-supplied image 11983.jpg is treated as a visual reference only; not copied into production assets. Existing owner-provided L2 corridor asset is not being reused for L3, to keep concepts visually distinct.
- Checks planned: HTML structure parse, JavaScript syntax, exactly one image element, all 12 theme keys and swatches, bilingual text coverage, links, local catalog route. Browser/Pages deployment and device QA will be reported separately.
- Not checked yet: rendered mobile/desktop browser behavior, actual network load of the external Commons original, production deployment.
- Next: implement the new L3 page and catalog entry, run static checks, then complete the log and synchronize the outcome to the existing Notion project history.


## PSY-2026-12-27-L3-001 — L3 The Passage — implementation and deployment completed

- Date/time: 2026-12-27 (Europe/Berlin).
- Status: implemented and deployed; awaiting owner's visual acceptance.
- Design: created a genuinely distinct Lost Places concept with one large, uninterrupted architectural corridor photograph. No room switcher, no gallery, no left rail, no place selector. The hero image leads into a short group-therapy statement, compact participation facts and contact information.
- Content: short DE/RU presentation only. Used confirmed therapist designation, previously approved short group-therapy statement, adults 18+, 3–9 participants, separate German/Russian groups, individual preliminary meeting, email, phone and Monday telephone availability. No new dates, fees, or service claims invented.
- Visual system: Instrument Serif / DM Sans / DM Mono; 12 shared themes (Opaline, Sage, Night Teal, Wine, Blue, Clay, Concrete, Steel, Pure White, Pure Black, Graphite, Forest); bilingual palette labels and alternative text; reduced-motion support; mobile-first stacked information and 2×2 participation facts.
- Image: Wikimedia Commons “Budapest, Lipótmező, OPNI, 21.jpg”, author Random photos 1989, original 4096 × 3072, CC BY-SA 4.0, SHA-1 726aef872d98c59eff1fe01337beb86490464226. Original is downloaded via Wikimedia Commons Special:FilePath during Pages workflow and stored locally at public/assets/l3/lipotmez-opni-corridor.jpg (2,310,955 bytes; validated JPEG). Visible attribution and license are displayed in the hero caption and recorded in public/sites/l3/SOURCES.md. It is explicitly identified as an architectural visual, not the actual practice premises.
- Owner-uploaded 11983.jpg was used only as a visual reference and was not copied into production.
- L3 source: public/sites/l3/index.html; final blob SHA a173331a6f08f373347a509f84222f0560ba2c82. The design passport is docs/L3_DESIGN_PASSPORT.md. Catalog entry updated in public/index.html, commit 062e02808eb6ca03aed35406f188f27ba0e0a01c.
- Direct L3 links replaced the former placeholders on M1–M4, B1–B4, L1 and L2. These ten files received only the L3 navigation-link change; no page content, visual design or psychologist copy was otherwise changed. L3 itself links to the full concept set and catalogue.
- L2: the prior accidental expansion of the individual Therapy text was reverted before this implementation. L2 content remains at the previously reviewed state and is accepted/closed.
- Pages deployment: run #144 / ID 52042646633, trigger commit dca21f783ff1e643a6c90b444e1e4b9ce3516be0, completed success. All steps passed, including existing L2 validation, L3 Commons original download/JPEG validation, L3 single-image/12-palette/DE-RU/navigation/contacts/reduced-motion/JavaScript validation, artifact upload and Deploy. Artifact github-pages ID 17949301311, 72,471,754 bytes.
- Recovery details: run #140 was cancelled by the subsequent update. Runs #141 and #142 failed because the first hard-coded Commons upload path was incorrect. Run #143 downloaded the image successfully but its bilingual validation regex was over-escaped. The source path was changed to Commons Special:FilePath and the translation test simplified to exact dictionary key counts. Run #144 then passed fully. These failures did not publish an artifact.
- Not verified: the final rendered page has not been independently inspected in a real browser, Android phone, or desktop browser. Web open of the live URL was unavailable in the current environment. Successful Pages deployment and static/CI validation do not equal visual acceptance.
- Live L3 URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l3/
- Next: owner visually reviews L3 on phone and desktop, especially crop of the single corridor hero. L4 remains unimplemented.


## PSY-2026-12-28-A-SERIES-NAV-020 — A1–A8 navigation and overview

- Date/time: 2026-12-28T00:19:32+01:00 (Europe/Berlin; deployment-trigger commit timestamp).
- Status: source changes completed; static checks passed; Pages deployment #196 queued.
- Purpose: preserve the global concept catalogue action, add a dedicated A-series overview action, and make navigation consistent across all eight A variants.
- Scope: source branch `design/12-sites-gallery`; updated only navigation/CSS in `public/sites/b1-a/index.html` through `b1-e/index.html`, `b1-g/index.html`, `b1-h/index.html`, `b1-i/index.html`; added `public/sites/a-series/index.html`. A1–A5 design/content/layout were not redesigned; only their navigation was adjusted.
- Result: every A1–A8 page now keeps **Alle Konzepte** (global M/B/L catalogue) and adds **Alle A-Konzepte** (dedicated A-series overview). A1–A8 cross-links are present on every page; the A-series overview links to all eight pages. A8 was added to the A1–A5 navigation rows where it was missing. Existing M/B/L navigation was retained.
- Evidence: final source commit `87c6b54aa5cb7190499504d2d2560cfe5f8c3a44` on `design/12-sites-gallery`; overview page commit `7503049693574c00ac4fba2f0272bc0ef70cc568`. Deployment trigger commit on `main`: `62d27bd99b42869833cca19fa63dabb2132882ed`; GitHub Pages run #196 / ID `52187176475`: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52187176475.
- Checks: all eight source pages contain both navigation actions; each has eight A-series links; A1–A8 inline JavaScript syntax checks passed; overview JavaScript syntax check passed.
- Not checked: real browser rendering, Android/desktop layout, keyboard/touch interaction, live route responses and visual acceptance. Run #195 succeeded before the final CSS correction; run #196 is the deployment for the corrected final source and was queued at the time of this record.
- Next: confirm run #196 completion, open the live A-series overview and inspect A6–A8 plus navigation on mobile and desktop. Owner to review the rendered result.


## PSY-2026-12-28-A-SERIES-NAV-020-FOLLOWUP — Pages deployment succeeded

- Date/time: 2026-12-28T00:20:03+01:00 (Europe/Berlin; workflow completion timestamp).
- Status: deployment completed successfully; browser verification blocked.
- Evidence: GitHub Pages run #196 / ID `52187176475`, conclusion `success`: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52187176475. All deployment job steps completed successfully, including checkout of the design gallery source, validation, artifact upload and Deploy.
- Live URLs intended by the Pages project base path: A-series overview `/sites/a-series/`; A6 `/sites/b1-g/`; A7 `/sites/b1-h/`; A8 `/sites/b1-i/`.
- Live browser fetch was attempted through the available web viewer but the GitHub Pages host was inaccessible there. Therefore no live rendered page, Android/desktop layout or interactive behavior is claimed as verified.
- Next: owner opens the overview and A6–A8 on phone; browser/device visual QA remains pending.


## PSY-2026-12-28-A8-IMAGE-001 — увеличить архитектурное изображение

- Date: 2026-12-28 (Europe/Berlin).
- Scope: only `public/sites/b1-i/index.html` on `design/12-sites-gallery`; A1–A7 untouched.
- Target: existing A8 side-image (vaulted brick arches, Pexels photo 60611).
- Change: desktop image height increased from 245px to 340px; image column widened from 2 to 3 grid columns, content column adjusted from 8 to 7; opacity set to 0.90. On mobile the image is now visible (was hidden), displayed at up to 270px wide and 300px high, opacity 0.90.
- Commit: `752757587beae4c588641fb493164cabc25f2421`.
- Deployment trigger: `507d7ec30cc0fccf0d76f49e860c5c5fb264dc9d`; GitHub Pages run #198 / ID `52188074607` queued at last check: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52188074607.
- Static source check confirms the intended desktop/mobile rules. Live visual/browser QA pending.


## PSY-2026-12-28-A8-REFERENCE-REBUILD-001 — полная пересборка A8 по утверждённому референсу

- Date: 2026-12-28 (Europe/Berlin).
- Approval: user explicitly approved replacing A8 completely to match the supplied light editorial screenshot; A1–A7 and existing navigation must remain untouched.
- Skills/guides consulted: Notion Frontend Design (USK-143), UI/UX Pro Max (USK-147, status remains "В работе"), Web Design Guidelines (USK-149); project operating documentation and current A8 source. UI/UX Pro Max is used as review criteria; upstream test suite has not been run.
- Scope: only `public/sites/b1-i/index.html` on `design/12-sites-gallery`; deployment workflow trigger comment on `main`. No A1–A7 files changed.
- Reference implementation: replaced the prior A8 content with the light editorial composition from the supplied design-study reference: full-width photographic hero and typographic title/profile block; framed hero image; concept section with left image and two-column copy; framed group facts and language groups over a photographic background; contact block with side image; editorial footer.
- Image sources reused from the supplied Bolt design-study export: Pexels photo IDs 10083099 (hero corridor), 18302308 (hero window card), 60611 (brick vault detail), 12956182 (group-frame background), 13003822 (contact detail). This matches the images specified in the ZIP source; remote Pexels URLs remain external dependencies and are not yet locally vendored.
- Existing palette controls and DE/RU switch retained. Existing global M/B/L navigation and A1–A8 navigation retained unchanged. A8 hero card now has working previous/next and four dot controls.
- Existing verified psychologist copy, contact details, group size/age and language-group facts retained; no new services, dates or qualifications added.
- Source commit: `d1833811c781dd3cfebec1fcc2723b56103d9fab`. Deployment trigger commit: `464d7d958d9d7d8592c5bc5883938017529c6404`. GitHub Pages run #199 / ID `52188694368`: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52188694368 (queued at time of record).
- Static checks: inline JavaScript syntax parsed successfully; expected four content sections present; both navigation rows and palette controls present. Not yet verified: rendered desktop/mobile screenshots, image availability/CORS, live interactions and visual pixel comparison.
- Next: wait for run #199 success; inspect the published A8 on phone and desktop against the supplied screenshot; tune spacing/cropping/typography; consider vendoring exact image assets into repository after verifying Pexels download/license and original resolution.


## PSY-2026-12-28-A8-STRICT-GEOMETRY-002 — строгая геометрия по референсу

- Date: 2026-12-28 (Europe/Berlin).
- User clarification: match the supplied reference as closely as possible; prioritize separator lines, grid, section proportions, text placement and image regions. Photographs are temporary and will be selected later. No additional design interpretation.
- Scope: only `public/sites/b1-i/index.html` on `design/12-sites-gallery`; deployment trigger comments on `main`. A1–A7 and both existing navigation rows preserved.
- Changes: rebuilt A8 reference geometry for hero, framed hero image, concept rail, two-column copy, group facts grid, frame note and contact image. Concept image now floats within the left rail while copy begins directly after the index column; group facts and note extend left to the reference alignment; contact image uses the reference right-hand column. Narrow viewport rules explicitly restore the concept and contact images rather than hiding them.
- Temporary image URLs were not replaced or newly selected.
- Source commits: `cb8e9fba10fae2cdf56e9fa58f871a40224186a5`, `f343a643040e07de0000f4f839f24f4103c3fb3d`, `217113ce6509d9bdc95acf263e5b548f213612b8`.
- Deployment trigger: `4dd288c4befdeb4c5882cd21df0a13b46e321fa4`; Pages run #203 / ID `52189890344` succeeded: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52189890344.
- Static checks: balanced CSS braces; inline JavaScript parses; both navigation rows present; all M1–L4 and A1–A8 links retained; mobile CSS restores concept/contact imagery.
- Not verified: live browser fetch inaccessible; no rendered screenshot comparison, Android/desktop browser QA or user acceptance. Do not claim pixel-identical yet.
- Next: compare the deployed page with the reference on the user's phone and tune only measurable geometry mismatches. Do not change photos before geometry is accepted.


## PSY-2026-12-28-A8-MOBILE-GRID-FIX-003 — исправление вертикального разделителя и горизонтального переполнения

- Date: 2026-12-28 (Europe/Berlin).
- User supplied a mobile screenshot showing the A8 index divider at roughly 37% of the visible width instead of the reference's 17.7%; the group heading/table were clipped off the right edge.
- Root correction: mobile viewport width on the A8 main container is explicitly set to 100vw; all A8 descendants can shrink with min-width:0; light sections are explicitly CSS grids with a 17.7% index rail and minmax(0,1fr) content rail. Group facts and note retain the negative offset that aligns their left edge with the reference; text is allowed to wrap. Contact section uses a bounded 17.7% / flexible / 20% grid.
- Scope: only `public/sites/b1-i/index.html` on `design/12-sites-gallery`; A1–A7, both navigation rows, and temporary photos unchanged. Desktop rules are not modified; fix is inside max-width:820px.
- Source commits: `ebf0aa320f2a174386a4e2059d84326a7b10614f`, `e9fb58c76575fc5cd10e1643a5ef3b6c84f335dd`.
- Deployment trigger: `9f99cfdf3f2502cba81edbc81dd40580ff5d21ef`; GitHub Pages run #204 / ID `52190465842`: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52190465842. At time of writing, all validation and artifact-upload steps succeeded; Deploy step remained in progress.
- Static checks: expected main selector matches actual `<main class="a8-reference light-page">`; CSS braces balanced; inline JavaScript syntax passes; both navigation rows and all M1–L4/A1–A8 links retained.
- Not verified: final live mobile rendering; await deployment completion and user screenshot comparison.


## PSY-2026-12-28-A8-CLEAN-GRID-003 — чистая пересборка на сетке A-series

- Date: 2026-12-28 (Europe/Berlin).
- User decision: stop incremental CSS patching; rebuild A8 on the established A-series grid. The supplied reference remains the sole design source of truth; photos are temporary.
- Method: applied UI From Image high-fidelity workflow: reference inventory, exact reference geometry, grid-first implementation, screenshot comparison required before acceptance, responsive behavior derived after reference-size layout. Read Grid Architect and Typography Director project skills. External references: Playwright visual comparisons and MDN CSS Grid/responsive layout.
- Scope: only public/sites/b1-i/index.html on design/12-sites-gallery. A1–A7 untouched. Existing theme controls, language switch, hero slider controls, both navigation systems and all page copy/contact facts preserved.
- Rebuild: removed the accumulated A8 CSS override stack and rebuilt the page on the shared 12-column A-series grid. Geometry derived from the 851px reference: hero 68vw; concept 48.8vw; group frame 45.5vw; contact 27.5vw; 2/12 left index rail; concept copy split 5:7; group facts with 3 equal top cells and 2 equal bottom cells; contact content/image spans 7/3.
- Final table/note left offset calibrated to 14.5% of the content rail width, giving x≈48px at 851px reference width.
- Source commits: clean rebuild 0b8f9af38add907ba984d6b1a8fd7b12ba561869; final group offset b5ecdc0c1995953978f9ac84be6ff0c36787a6e9.
- Deployment #205 / ID 52195928540 succeeded for the clean rebuild before the final offset calibration. Deployment #206 / ID 52196070873 includes the final calibration and is queued/in progress at time of record: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52196070873.
- Static checks: CSS braces balanced; inline JavaScript syntax parsed; all 5 fact cells present; equal bottom-row spans confirmed; both navs and all M/B/L + A1–A8 links retained; slider element IDs retained.
- Not verified: browser screenshot/pixel-diff and live Android/desktop render. Do not mark visual acceptance until screenshots are captured and compared.
- Separate Lovable prototype attempt returned an internal tool error and did not create a project.
- Next: verify deployment #206, capture exact-size browser screenshots and compare with reference, then adjust only measurable differences. Do not change photos before geometry acceptance.


## PSY-2026-12-28-A8-CLEAN-GRID-003-FOLLOWUP — финальная публикация

- Date: 2026-12-28 (Europe/Berlin).
- Final source includes group facts/note left offset of 14.5% of the content rail width (source commit b5ecdc0c1995953978f9ac84be6ff0c36787a6e9).
- GitHub Pages run #206 / ID 52196070873 completed successfully: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52196070873.
- Browser screenshot comparison is still pending; the available web viewer cannot access the GitHub Pages URL. Do not claim pixel-identical or visually accepted until a rendered screenshot is compared.


## PSY-2026-12-28-A8-GROUP-RAIL-CLEANUP-004 — убрать линию под таблицей групп

- Date: 2026-12-28 (Europe/Berlin).
- User approved the A8 composition and requested one final visual correction: remove the left index-rail vertical rule where it crosses the 18+ facts cell.
- Changed only `.a8-facts` in `public/sites/b1-i/index.html`: added an opaque paper background and `position:relative; z-index:2` so the facts table covers the underlying rail rule. No section geometry, copy, navigation, or other concept files changed.
- Source commit: 762b440520e4dfcbb4bd405669d7f223f632344c.
- Deployment #207 / ID 52197001412 completed successfully: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52197001412.
- Static check after change: 5 fact cells present; both navigation systems and all legacy M/B/L + A1–A8 links remain; CSS braces balanced.
- Live visual confirmation of the single-line removal still awaits user's refreshed screenshot; public Pages URL is not accessible to the browser capture tool in this environment.
- Photo research: shortlist of high-resolution Pexels options gathered; no images replaced or uploaded yet pending selection/approval. Candidate pages: 34570253 (abandoned church, arched windows, 6000×3376), 33714196 (abandoned Chemnitz interior, tall windows, 3867×5801), 18279439 (arched abandoned corridor, 5822×3881), 6705404 (historic corridor with arched windows, 5000×3322), 7216014 (large-window abandoned room, 6240×4160). Pexels license permits free commercial use without attribution, but depicted property/architecture rights may still require consideration.
- Next: refresh A8 and confirm the rule is gone; then select and locally store a cohesive set of photos, preserving all layout and navigation.


## PSY-2026-12-28-LOST-PLACES-PHOTO-INBOX-001 — создать inbox для отбора фотографий A8–A11

- Date: 2026-12-28 (Europe/Berlin).
- Created GitHub Issue #9: https://github.com/vladkovskii3-collab/website-psychotherapie/issues/9.
- Purpose: collect user-selected Pexels originals for A8 Light, A9 Dark, A10 Brick, A11 Green; plan placement before changing site code.
- Requested shortlist: approximately 10–15 candidates per concept, with originals and source page URLs where available. Target final set is about 10 images per site (1 hero, 4 gallery, 3 section images, 2 detail/background), flexible after layout review.
- Issue explicitly prohibits changing HTML/CSS, production assets, existing images, other concept series or navigation during this selection stage.
- Licensing clarification: Pexels content is governed by Pexels License, not unlicensed. Free commercial use and no mandatory attribution are allowed, subject to prohibited uses and possible third-party rights in depicted people, brands, artwork, buildings or other property. Official terms: https://www.pexels.com/license/ and https://www.pexels.com/terms-of-service/.
- No photographs have been received, reviewed, committed or deployed yet.
- Next: user sorts shortlisted originals into four phone-gallery folders and attaches them to Issue #9 comments; then review composition, image role, source and rights before any repository change.


## PSY-2026-12-28-A8-DETAIL-TWEAK-005 — две точечные правки фото в A8–A11 — started

- Date/time: 2026-12-28T03:16:00+01:00 (Europe/Berlin; minute-level timestamp from session clock).
- Status: started.
- Owner approval: confirmed scope is only A8–A11 (public/sites/b1-i/index.html through public/sites/b1-l/index.html).
- Action: make two shared geometry corrections across the four A-series pages: widen the narrow vertical Hero-side photograph without changing its anchoring/height; shift the photograph beside the group-therapy text left so it no longer crosses the vertical index-rail line.
- Purpose: correct two visible layout defects from the owner's Android screenshot before resuming photo selection.
- Planned values: .aN-hero-card width 32.3% → 38% (+17.6%, same right/top/height); .aN-concept-image left 3.6% → 0.6% (same width/top/height). Apply matching values in the base and max-width:760px rules.
- Scope: branch design/12-sites-gallery; only public/sites/b1-i/index.html, b1-j/index.html, b1-k/index.html, b1-l/index.html, plus this activity log and the matching Notion working-history entry. No images, copy, navigation, other concept series or deployment workflow changes.
- Evidence before change: current source blob SHAs — A8 6d073ce4f85cbafe16c2112a96e2981bc71324a3; A9 330fa38234f7ed03c3f34015b46271410906ed25; A10 805fd8b27a037f0634c082458071421b6cf24a0b; A11 2569b5715aa8e8132fc1dca89c469aaf572f43aa. Owner screenshot in conversation shows the narrow Hero-side image and the group-concept image crossing the rail line.
- Checks planned: confirm exact replacements and unchanged surrounding selectors; compare diffs for only the two declarations in both responsive scopes; verify CSS braces and all four pages' image/nav structure remains intact. No browser screenshot or device rendering is available in this operation; visual result remains pending owner refresh.
- Next: apply the four-file CSS-only patch, run source/static checks, then publish only if the existing A-series Pages workflow can be safely triggered from the approved branch. Mirror outcome to Notion.


## PSY-2026-12-28-A8-DETAIL-TWEAK-005 — source correction completed; Pages deployment running

- Date/time: 2026-12-28T03:20:00+01:00 (Europe/Berlin; approximate minute-level timestamp).
- Status: source changes completed; Pages deployment in progress.
- Result: all four approved pages now use 38% width for the narrow Hero-side portrait and 0.6% left offset for the group-concept portrait. Matching base and mobile rules were updated. The Hero card's right/top/height and both photographs' height/positioning otherwise remain unchanged.
- Changed files: public/sites/b1-i/index.html (commit 06e74f0575afd3220bc9a0c99503c341c6e67cb2); public/sites/b1-j/index.html (8401e79775150da96441b9f8b260c2d81b027321); public/sites/b1-k/index.html (7bb1573e16492e62a5bb0457baf89e18ffcc8926); public/sites/b1-l/index.html (a1022f0df9b128911881c7396e926eb29adf6dc8). All commits are on design/12-sites-gallery.
- Static verification: read back all four updated files. In each file, both intended selectors occur in the base and mobile rules (2 occurrences each); old 32.3% Hero width and 3.6% image offset have zero remaining matches. CSS brace balance is zero. Both existing navigation systems remain present (2 directory navs per page); image element counts and page structure remain unchanged.
- Deployment: existing Pages workflow was triggered by a comment-only commit on main, `0cb8f07c26ea6067f6a5ccceae84e8d44023b842`. Run #209 / ID `52208372581` is in progress. The checkout, image-import, L2/L3/L4 validators, Pages configuration and artifact upload steps all report success; Deploy step is still running. No workflow logic or deployment source was changed.
- Not checked: browser rendering, screenshot comparison, actual Android/desktop layout, and owner visual acceptance. Static source verification and deployment status do not prove the visual result.
- Scope respected: no image assets, text, page content, navigation, M1–M4, B1–B4, L1–L4 source files were edited by this correction. The existing workflow's normal asset preparation/validation ran as part of deployment.
- Next: verify Pages run #209 completion; owner refreshes A8–A11 on phone and desktop and confirms whether the two adjustments now match the intended visual result. Resume photo selection only after that check.


### PSY-2026-12-28-A8-DETAIL-TWEAK-005 — deployment result

- Date/time: 2026-12-28T03:21:00+01:00 (Europe/Berlin; approximate minute-level timestamp).
- Status: deployment completed successfully; visual acceptance pending.
- GitHub Actions: Pages run #209 / ID `52208372581` completed with conclusion `success`. All 25 job steps completed successfully, including all validators, artifact upload and Deploy.
- Pages artifact: ID `18013754460`; size 77,509,093 bytes; SHA-256 `ee67041e75a28f3b1df122d5b50b6e2c2c88183f2d65992f47d64e464cee7e23`.
- Published preview routes: A8 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-i/ ; A9 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-j/ ; A10 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-k/ ; A11 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-l/ .
- Important limitation: no independent browser screenshot or real-device render was captured in this run. Deployment success proves the Pages artifact was deployed, not that the image widths/offsets look correct at every viewport. Owner refresh and visual confirmation remain required.
- Next: owner checks A8–A11 on phone and desktop. After the two geometry details are accepted, resume photo selection; do not introduce transparent text overlays yet.


## PSY-2026-12-28-A8-DETAIL-TWEAK-006 — уменьшить Concept Image на 5% и сдвинуть влево на 1 мм

- Date/time: 2026-12-28, Europe/Berlin; exact minute not independently captured.
- Status: source edits completed; deployment pending.
- Owner request: on the displayed portrait image beside the group-therapy concept text, reduce the photo by approximately 5% and move it 1 mm farther left.
- Scope: same corresponding image slot across A8, A9, A10 and A11 only. No other layout or content changes.
- CSS changes in base and responsive rules: width 16.1% → 15.3% (about 5% smaller); height 31.7vw → 30.1vw (about 5% smaller); max-height 270px → 256.5px; left 0.6% → calc(0.6% - 1mm). Top remains 23.8%; object-fit remains cover.
- Files: public/sites/b1-i/index.html (commit 7ee9d0c46e412f3bf5614ed15a5054322bf1e9e4); b1-j/index.html (b62f1c20df83fec00b8b6cbb4705157e6abc14da); b1-k/index.html (0ba39107318b87fbf380f37cd0d11bc7d770ba31); b1-l/index.html (1cfee22d195d7afeac9860582ed6a2e9b70b4be0). Branch: design/12-sites-gallery.
- No photographs, text, navigation, unrelated selectors or other concept series changed.
- Next: trigger the existing Pages workflow through its existing main-branch push trigger, verify the run, then request owner visual confirmation on mobile and desktop. No browser capture is currently available.


### PSY-2026-12-28-A8-DETAIL-TWEAK-006 — deployment result

- Status: deployed successfully; visual acceptance pending.
- GitHub Actions Pages run #210 / ID `52208727745` completed with conclusion `success`. All deployment steps, validators, artifact upload and Deploy completed successfully.
- Preview routes: A8 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-i/ ; A9 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-j/ ; A10 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-k/ ; A11 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-l/ .
- No independent browser/device screenshot captured. The CSS values are committed and Pages deployment succeeded, but the owner must verify the visual 5% reduction and 1 mm left shift on phone/desktop.
- Next: owner refreshes the four preview pages and confirms the image's final scale/position before any further changes.


## PSY-2026-12-28-A8-DETAIL-TWEAK-007 — увеличить Hero slider card и приблизить к квадрату

- Owner clarified the target: the narrow photo card in the main Hero, beside the practice name and psychologist details, above the main background image. Not the concept image or contact image.
- Applied only to A8–A11 (`public/sites/b1-i` through `b1-l`) on `design/12-sites-gallery`.
- Replaced fixed card height with a stable near-square aspect ratio: width 42%, `aspect-ratio: .82`, height auto. Right offset changed 6.5% → 2.5% so the card's left edge remains at the same horizontal position while the card expands to the right. Top remains 13.3%. Matching base and mobile rules updated.
- Reason: fixed percentage width/height made the portrait card overly elongated at some viewport proportions. Aspect ratio keeps the shape consistent and slightly portrait-oriented.
- Commits: A8 `c37cd8696efa738a79c9ac7877c16a0d1d5f0a56`; A9 `75eaff0f838cc13fb3e1968057dd7ce92e70edf2`; A10 `4493addcc2a429e686adf2380c99b6663dda9383`; A11 `fd3de113004a6dc72332f732f211c0e8efdadae7`.
- No image assets, text, navigation, other image slots, or other concept series changed.
- Static verification and Pages deployment result to be recorded separately. Browser/device screenshot not captured; owner visual check required.


## PSY-2026-12-28-A8-DETAIL-TWEAK-008 — исправить масштаб Hero-карточки по референсу A3

- Owner feedback: A10 Brick main hero background image is approved and must remain unchanged. The portrait card opposite the title/name was still far too small compared with the supplied A3 reference.
- Root cause: `.a10-hero-card` is an absolutely positioned grid child with `grid-column:8/span 5`; its percentage width is resolved against that 5-column grid area, not the full hero. Previous `42%` therefore rendered at roughly 17.5% of the viewport, not 42% of the viewport.
- Corrected A8–A11: card width `78%` of the 5-column grid area (about 32.5% of full viewport), `aspect-ratio:.65` (portrait, similar to A3 reference), `height:auto`, `right:16%` of grid area (about 6.7% of viewport), `top:13.3%`. Matching base and mobile rules updated.
- The current A10 main background photo (Pexels 10083099) was not changed. No other photos, text, navigation, concept/contact image slots or other series were edited.
- Files/commits on `design/12-sites-gallery`: A8 `27f1792373ada3b3ca9337a2a66f5803e4671585`; A9 `5b22ae4245ba58e413bf13bcb25154624e6e0f32`; A10 `7667ea6b8b70a6bfe55272018929d29801c775c8`; A11 `af46e1311a83b5f02efc1371fc1d7bdf72030dec`.
- Next: verify static values and deploy; owner visual check required after publication.


## PSY-2026-12-28-A8-DETAIL-TWEAK-009 — убрать счётчик/стрелки карточки и декоративные точки Hero

- Owner approved the larger A-series hero photo card and requested two additional cleanups across A8–A11 only.
- Removed `01 / 04` counter and previous/next arrows from the portrait Hero card. Removed the four dots centered at the bottom of the main Hero. These controls previously operated the same four-image card selector; the user wants a clean static Hero photo presentation without visible selection controls, so the unused selector markup, styling and JavaScript were removed. The first existing card image remains as the static image; the card tag remains.
- No hero background image, card dimensions/position, copy, navigation, concept photo, contact photo or other concept series changed.
- Files on `design/12-sites-gallery`: A8 `bd03d44b67d25d7d9fd9463b12167b45c3c30874`; A9 `9ae67d7918eedea81a02cdf686e950c033f1b853`; A10 `1895773f1a0321a2760aef6277225c5295e4fa3c`; A11 `f0ffaf6d58edb66051be04c425826aa58e707547`.
- Static verification: confirmed tag remains exactly once per page; no counter IDs, arrow controls, dot markup or selector script remain; HTML script open/close counts match; CSS brace balance is zero.
- Next: trigger existing Pages deployment, verify success, then ask owner to confirm the clean Hero appearance.


### PSY-2026-12-28-A8-DETAIL-TWEAK-009 — deployment result

- GitHub Actions Pages run #213 / ID `52210065256` completed successfully. All validation, artifact upload, Deploy and post-checkout steps passed.
- Published pages: A8 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-i/ ; A9 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-j/ ; A10 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-k/ ; A11 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-l/ .
- Static verification: counter, previous/next arrows, four Hero dots and related selector script are absent from all four pages; the vertical A-series card label remains; CSS brace balance and script tag pairing are valid.
- Browser/device screenshot was not independently captured. Owner should refresh and confirm visual result.


## PSY-2026-12-28-A10-HERO-PHOTO-010 — новая фотография карточки A10

- User supplied a portrait photograph of an ivy-covered brick facade with an arched upper window.
- Replaced only the portrait Hero card image in `public/sites/b1-k/index.html` (A10 Brick). Kept the main Hero background (brick arches), card geometry/position, A10 label, all page copy and every other image unchanged. A8, A9 and A11 were not modified.
- Added optimized WebP asset `public/assets/a10-hero-card-brick.webp` (180×391; derived from the supplied image) and updated the A10 image alt text.
- Commit on `design/12-sites-gallery`: `d09a00b69a0a2ad32aacd76255bebfcf34ed9d62`.
- GitHub Pages Actions run #214 / ID `52210532289` completed successfully; validation, artifact upload, Deploy and post-checkout all passed.
- Published A10: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-k/ . Browser/device screenshot was not independently captured; owner should refresh and visually confirm the image/crop.


## PSY-2026-12-28-A10-ORIGINAL-PHOTO-010 — заменить скриншот на исходник из GitHub Issue #9

- Owner reported severe quality loss in the A10 Brick Hero card because the previous implementation had used the uploaded screenshot rather than the original photo.
- Located the exact original in GitHub Issue #9, A10 Brick upload batch, image #14: `pexels-pratik-patil-921241306-28242881` (attachment `8c71f059-dd75-4e16-9ded-9c4fbefc4281`). Confirmed it visually matches the user's image and verified original JPEG dimensions: 4000×6000, 3.48 MB.
- Corrected only `public/sites/b1-k/index.html`: Hero card image now references the original high-resolution GitHub Issue attachment URL. No screenshot is used. No A8/A9/A11 page, main Hero background, card geometry, other images or content changed.
- Source commit on `design/12-sites-gallery`: `27a7ce3567ba883c438ba99e6f7f3785422a2344`.
- Pages workflow run #215 / ID `52211112683` is in progress. Visual verification after deploy is still required; do not claim the new image is live until run success.


### PSY-2026-12-28-A10-ORIGINAL-PHOTO-010 — deployment result

- GitHub Actions Pages run #215 / ID `52211112683` completed successfully; all 25 steps passed, including validators, artifact upload and Deploy.
- A10 page: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-k/ .
- The Hero card now references the original 4000×6000 Pexels image attachment from Issue #9, not the user's screenshot. The original source image is confirmed visually matching.
- No independent browser screenshot after deployment was captured. Owner should refresh A10 (hard refresh if cache persists) and confirm rendered sharpness.


## PSY-2026-12-28-A10-GROUP-BACKGROUND-011 — заменить полупрозрачный фон секции групп

- Owner clarified placement: the new red-brick photo with two arched windows belongs behind the `Der Rahmen der Gruppen` section, under the facts/table (`18+`, `3–9`, `2`) and its text, replacing only the current semi-transparent background image. Do not replace the table or text.
- Located the exact original in the existing A10 Brick batch in GitHub Issue #9: image #15, `pexels-baikoo-36784223`, attachment `398764b1-2818-4f7e-90c3-3811197eca15` (original listed as 2000×3000). This is the exact matching double-arched red-brick facade, not the user's screenshot.
- Changed only the two A10 `.a10-group` background URL declarations in `public/sites/b1-k/index.html`; retained the existing warm overlay gradient and background sizing/position. All group facts, table, copy, layout and all other concept pages remain unchanged.
- Source commit on `design/12-sites-gallery`: `9abda7ed06724e55dd9fa7d39f932ce4b43a9d7b`.
- GitHub Pages run #216 / ID `52211543909` completed successfully. All validation, asset upload, Deploy and post-checkout steps passed.
- Published A10: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-k/ . Browser screenshot not independently captured; owner visual check still required.


## PSY-2026-12-28-A10-CONTACT-PHOTO-012 — заменить фото в нижнем контактном блоке

- Owner requested the newly supplied image to replace the small image at the end of A10 beside `Wartezimmer und Türöffnung`.
- Matched the upload to the existing A10 Brick batch in GitHub Issue #9: image #4, `pexels-azamat-hatypov-97167739-26711212`, original 3373×4522, attachment `4f1db9fc-713a-4a63-bf6c-405391b1182d`. Confirmed visually against the user's uploaded image; used the original attachment, not the screenshot.
- Changed only the `src` of `.a10-contact-image` in `public/sites/b1-k/index.html`. Contact layout, dimensions, text, other A10 photos and A8/A9/A11 remain unchanged.
- Source commit on `design/12-sites-gallery`: `5ea6a731e734c996498501a8b92aa33c39406c51`.
- A Pages workflow trigger commit was created on `main`: `fbffcb3af16fd844e8644cf267ee0ffa597a8c2b`. At log time GitHub had not yet returned a workflow run or status; deployment is NOT confirmed.


### PSY-2026-12-28-A10-CONTACT-PHOTO-012 — deployment result

- GitHub Actions Pages run #217 / ID `52212054264` completed successfully. Validation, asset upload, Deploy and post-checkout all passed.
- Published A10: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-k/ .
- Contact photo uses the original 3373×4522 attachment from Issue #9, not the screenshot. Browser screenshot not independently captured; owner should refresh and visually confirm.


## PSY-2026-12-28-A8-A11-REMOVE-CONCEPT-IMAGE-013 — убрать маленькую фотографию рядом с текстом групповой терапии

- Owner requested removal of the small standalone photo beside the Group Therapy copy in the `01 / Konzept` section on A8, A9, A10 and A11 only.
- Removed the `<img>` element `.a8-concept-image` / `.a9-concept-image` / `.a10-concept-image` / `.a11-concept-image` and its two corresponding desktop/responsive CSS rules from each page.
- Preserved the section, index/left column, headings, group therapy copy, text grid, borders, section height and every other image/background. No other concept series or navigation changed.
- Source commits on `design/12-sites-gallery`: A8 `c1011071fa015fd2c2e47d50a5d1d3747a125aa0`; A9 `8895a253acddb2ac7109623d4273661505b5ca55`; A10 `865f729db542505adc809e760e29ff078fd9a573`; A11 `24bebfc2ba4ec0d73c868e2db2ffc467afda0bed`.
- Static verification: each page had exactly one matching image element and two CSS rules; all were removed and no references remain.
- GitHub Pages run #218 / ID `52212455323` completed successfully. All image validation, asset upload, Deploy and post-checkout steps passed.
- Published pages: A8 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-i/ ; A9 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-j/ ; A10 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-k/ ; A11 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-l/ . Browser screenshots were not independently captured; owner visual check required.


## PSY-2026-12-28-A8-A11-PALETTE-SWITCHER-014 — рабочие 12 палитр на A8–A11

- Owner requested a functioning palette switcher on A8 Light, A9 Dark, A10 Brick and A11 Green.
- Root cause: the 12 palette buttons and generic `data-theme` variables already existed, but each A-page used separate hard-coded `--aX-*` colors and hard-coded hero/group overlays; clicking a swatch therefore did not recolor the complete page.
- Implemented the shared 12 palettes on all four pages: Opaline, Sage, Night Teal, Wine, Blue, Clay, Concrete, Steel, Pure White, Pure Black, Graphite and Forest. Mapped page-specific semantic tokens for canvas/surface, text, muted text, rules, accents, button foregrounds and card borders; made hero and group image overlays respond to the selected palette; connected CTA/tag/facts panels and borders to the tokens.
- Preserved each concept's original first-load appearance with a page-specific default theme (`a8-default`, `a9-default`, `a10-default`, `a11-default`). Existing user-selected palette persistence remains per page (`a8-theme` … `a11-theme`) and restores on reload. Swatch `aria-pressed` state and browser theme-color metadata update with the selection.
- No photos, copy, geometry, navigation or other concept pages were changed.
- Source commits on `design/12-sites-gallery`: A8 `ae16c34e91b2a7763459cbac170c3854c3a6cfbc`; A9 `a775624b5123c2426ff5fe313e28500f78b5c149`; A10 `b6893df6a8d7a60c8b60c8138519e29fc2570a71`; A11 `3b78a59e7bb6af11d639c20c945b9b57e4d3e4d5`.
- Static verification after commit: each page contains 12 palette mappings and 12 buttons, per-page persistence logic, dynamic hero/group overlays, balanced CSS braces and exactly one style/script block. GitHub Pages run #219 / ID `52212995774` completed successfully; validation, asset upload, Deploy and post-checkout steps passed.
- Published pages: A8 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-i/ ; A9 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-j/ ; A10 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-k/ ; A11 https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-l/ . No independent browser screenshot was captured; owner should test several light/dark palettes on mobile and desktop.


## PSY-2026-12-28-A10-CONCEPT-LEFT-PHOTO-015 — частичная фотографическая подложка в блоке групповой терапии

- Owner clarified the target is A10 Brick only (not A3, not A8/A9/A11): the photo belongs on the LEFT half of section `01 / KONZEPT`, in the marked area behind the heading and lead paragraph.
- Identified the exact original high-resolution source in GitHub Issue #9, A10 supplemental batch: `pexels-leefinvrede-27015943`, attachment `4ed2056f-7e5a-40b3-a603-5c04dd1acab9` (4000×6000). Did not use the phone screenshot as an asset.
- Added a left-anchored partial background layer to `.a10-concept::before`, width about 59% of the section (62% on narrow screens), with horizontal fade into the right-side copy and a stronger lower fade so the image visually ends around the lead text block. Layer uses `--a10-paper`, so it follows the active palette.
- Raised the section index and content above the photo layer. No markup, text, dimensions, section structure, navigation, other photos, or other concept pages changed.
- Source commit on `design/12-sites-gallery`: `3f62f42236fb5de0f1c9310ce6a74f54ccf73cb4`.
- GitHub Pages run #220 / ID `52213843539` completed successfully; validation, asset upload, Deploy and post-checkout steps passed.
- Published A10: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-k/ . Independent browser screenshot not captured; owner visual check required for final crop/fade calibration.


## PSY-2026-12-28-A10-CONTACT-PHOTO-016 — кирпичная фотография в секции контактов

- Owner requested the supplied brick-facade photo as a translucent partial background on the LEFT side of A10 Brick's `03 / KONTAKT` section, behind `Wartezimmer und Türöffnung`, with the image fading toward the right.
- Located the exact original in GitHub Issue #9, A10 batch photo #13: `pexels-irrabagon-40545316`, original 4000×6000, attachment `165bd66b-95e9-44ad-95fa-39facc2b6eab`. Did not use the phone screenshot/letterboxed copy.
- Added a palette-aware background layer to `.a10-contact::before`, covering 80% of the section on desktop and 88% on mobile. It remains visible on the left and fades progressively into the active A10 background color toward the right. Existing contact content and small contact image stay above it.
- Only `public/sites/b1-k/index.html` changed on `design/12-sites-gallery`; no text, contact details, thumbnail, other sections or other concepts changed.
- Source commit: `c6b9e9ad599ce23e402890a22a977f2ee34af510`.
- GitHub Pages run #222 / ID `52215038540` completed successfully; validation, asset upload, Deploy and post-checkout steps passed.
- Published A10: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-k/ . Independent browser screenshot not captured; owner visual check recommended for crop and fade strength.


## PSY-2026-12-28-CLIENT-SCOPE-017 — сократить клиентскую подборку и перейти на шаблонный фото-workflow

- Дата/время: 2026-12-28T04:39:25+01:00 (Europe/Berlin).
- Статус: completed — зафиксированы стратегия и следующий этап; A11 Green остаётся рекомендацией до подтверждения владельцем.
- Обратная связь Кати (передана владельцем): интерактив L2 с открывающейся/закрывающейся «театральной занавесью» интересен, но частая смена фотографий заброшенных мест воспринимается как избыток изображений.
- Состояние A10 Brick: владелец считает концепцию достаточно готовой для показа Кате. Дальнейшую полировку A10 пока остановить; вернуться к нему только по конкретной обратной связи Кати. Если ей понравится композиция, но не атмосфера, можно заменить визуальное настроение/палитру, не переделывая сайт с нуля.
- Коммуникация с клиентом: владелец уже отправил Кате референсы и готовый сайт; сейчас ожидается её ответ. Это презентация вариантов, не окончательное утверждение дизайна клиентом.
- Ограничение объёма: не доводить все четыре A8–A11 до одинаково сложных и насыщенных фотографиями самостоятельных сайтов. Цель — компактная подборка из трёх понятных направлений; не создавать ещё один большой фото-сценарий с постоянно меняющимися кадрами.
- Следующая альтернатива: рекомендация ассистента — A11 Green как более спокойный и отличающийся от Brick вариант. A8 Light оставить резервом; одновременно полноценно A8 и A11 не полировать. Выбор A11 как следующего направления требует подтверждения владельца.
- Фото-подход для следующего варианта: использовать меньше фотографий, чем в L2; предпочтительно несколько статичных архитектурных изображений/частичных подложек, только там, где они поддерживают композицию. Не добавлять автосмену или «занавесь» без отдельного запроса.
- Палитра A10: запланировать дополнительную тёплую палитру в диапазоне терракота / кирпичный / охра / коричневый, чтобы посмотреть цельный кирпичный вариант. Это пока идея, не реализованная функция; точное сочетание цветов определить при реализации.
- Повторяемый фото-workflow подтверждён как рабочий способ: владелец присылает оригинальную фотографию (или выбирает фото из GitHub Issue #9) и указывает целевую секцию/сторону/эффект; ассистент сам восстанавливает точный оригинал из GitHub или первоисточника, проверяет совпадение, качество, размеры и права/атрибуцию, подготавливает нужный crop/формат, размещает в правильном слоте, настраивает градиент/выбеливание/прозрачность с учётом палитры, сохраняет текст/сетки/навигацию, проверяет мобильный и desktop CSS, статические ссылки и GitHub Pages deployment. Скриншоты телефона используются только для понимания размещения, не как production-файлы, если владелец отдельно не разрешил обратное.
- Границы проверки: успешный commit/deploy не заменяет визуальную browser QA. Если нет доступного browser screenshot, это явно сообщается; владелец подтверждает итог по опубликованной странице/скриншоту.
- Важное для владельца: не требуется вручную подбирать пути, загружать ассеты или объяснять CSS. Нужны только выбор фотографии/источника и точное описание желаемого размещения; ассистент выполняет технический цикл и задаёт вопрос только при неоднозначном выборе.
- GitHub evidence: предыдущие A10 фото-изменения задокументированы в записях PSY-2026-12-28-A10-CONCEPT-LEFT-PHOTO-015 и PSY-2026-12-28-A10-CONTACT-PHOTO-016; текущая запись фиксирует решение о дальнейшем объёме работ. Код в этой операции не менялся.
- Не проверялось: реакция Кати на отправленный сайт; окончательный выбор между A8 Light и A11 Green; точный состав тёплой палитры.
- Следующий шаг: дождаться/учесть обратную связь Кати; после подтверждения владельца завершить только одну дополнительную альтернативу (рекомендуемый кандидат — A11 Green) по облегчённому фото-шаблону.


## PSY-2026-12-28-A11-TEMPLATE-RULE-018 — A11 Green: строгое повторное использование фото-настроек A10

- Дата/время: 2026-12-28T04:49:37+01:00 (Europe/Berlin).
- Статус: completed — правило владельца зафиксировано; подготовка фото-размещений ожидает выбора/указания фотографий.
- Владелец скорректировал предложенный workflow: не задавать ему вопросы и не просить заново описывать, как именно выбеливать, делать прозрачность или градиенты. Все уже согласованные настройки фотографии полностью брать с A10 как с готового эталона.
- Для A11 Green владелец выбрал следующую концепцию. Базовая визуальная обработка фотографий, пропорции, размеры, позиционирование, градиенты/прозрачность и responsive-поведение должны повторять соответствующие настройки A10; не придумывать новые эффекты и не менять их по собственной инициативе.
- Фото-состав: две фотографии с прозрачной/градиентной подложкой по готовому паттерну A10 и две обычные фотографии. Текст остаётся обычным, без фотоэффектов. Не добавлять лишние фотографии и не делать постоянную смену кадров.
- Взаимодействие с владельцем: он сообщает только точную фотографию и место/блок назначения. Ассистент сам восстанавливает оригинал, проверяет качество/размеры/источник, размещает фотографию с уже известными настройками A10, сохраняет исходную геометрию и тексты, проверяет мобильное/desktop поведение и deployment. Уточнение допускается только если целевой слот неоднозначен или в A10 нет соответствующего готового паттерна.
- Принцип: не превращать автоматизацию в повторное интервью о CSS/визуальных настройках. Не просить владельца повторять ранее объяснённые требования.
- Источник шаблона: public/sites/b1-k/index.html (A10 Brick), ветка design/12-sites-gallery, проверенный исходник SHA c3aca85ce7cfd6b6ba57b70ae02528bd5206cef2 на момент инспекции.
- A11 inspected: public/sites/b1-l/index.html, SHA 0fcdd75dcbb238befb22680d0033518c96d37971. На момент инспекции содержит hero background, portrait Hero card, group background и contact image; у A10 дополнительно имеются partial photo overlays в Konzept и Kontakt. До выбора владельцем конкретных фото/слотов код не менялся; не удалять существующие изображения или элементы по предположению.
- Не проверялось/не выполнено: конкретные четыре фотографии для A11 ещё не выбраны; соответствие пяти существующих A11 photo slots требуемой схеме из четырёх фото требует точной привязки к тем блокам, которые назовёт владелец. Никаких исходников, коммитов или deployments не меняли.
- Следующий шаг: владелец присылает/указывает фотографии и только говорит, в какие блоки их поставить; ассистент применяет настройки A10 без повторного согласования эффектов.


## A11 Green — selected hero background installed (2026-12-28 (Europe/Berlin))

- User selected the main/hero photograph by sending a gallery screenshot. The screenshot itself was not used as a site asset.
- Matched it against A11's original 15-photo intake in GitHub Issue #9: exact match is A11 batch photo #4, original filename `pexels-pixabay-208119`, original dimensions 6016 × 4014 px, GitHub attachment `c4aa7617-781a-4244-925a-58aab44e4ef0`.
- Replaced only the image URL in the two existing A11 hero-background declarations in `public/sites/b1-l/index.html`. Existing A11 gradient/overlay, crop position (center 48%), cover sizing, palette behavior, structure, copy and other photo slots were preserved. No other A-series page was changed.
- Branch: `design/12-sites-gallery`; commit: `252840e6635840a7a60687e2a8cc5776b252d3b8`.
- Verification: re-fetched A11 source; confirmed old hero URL absent and selected original URL appears exactly twice (both hero background declarations). No browser screenshot, mobile/desktop visual QA, or deployment verification performed yet.
- Next: wait for owner's next photo and destination. Continue applying A10 photo treatment; do not ask for effect/opacity instructions again.


## PSY-2026-12-28-A11-HERO-PHOTO-019 — A11 Green: выбран оригинал главного фона

- Дата/время: 2026-12-28T04:56+01:00 (Europe/Berlin).
- Владелец назначил присланную фотографию главным изображением A11 Green (Hero background).
- Найдено точное совпадение среди 15 оригинальных изображений в GitHub Issue #9, комментарий A11 Green (8136017648): фото №5, Pexels asset pexels-jackgittoes-761528.
- Источник оригинала: https://github.com/user-attachments/assets/6f7c43e2-feaa-47fa-9fe9-10e677a200dc ; опубликованные размеры 6000×4000 px. Исходный экранный скриншот не используется.
- Изменён только фон .a11-hero-bg в public/sites/b1-l/index.html на ветке design/12-sites-gallery: три соответствующих CSS background URL (fallback, Green palette, theme-aware overlay) указывают на выбранный оригинал. Градиенты, прозрачность, позиционирование, размеры, layout, hero card, текст, другие фото и навигация сохранены.
- Commit: c6697b464a605e046aae4c1001bfed3d9a2a0080. Повторное чтение файла подтвердило три вхождения целевого оригинала. Отдельный Pages workflow run для commit пока не обнаружен; deployment и browser QA не подтверждены.
- Остальные фото A11 не менялись. Следующий шаг — получать от владельца назначения для следующих фотографий, строго используя обработку A10.


## PSY-2026-12-28-A11-HERO-CARD-020 — A11 Green: выбрано фото малой карточки Hero

- Дата: 2026-12-28 (Europe/Berlin).
- По указанию владельца фотография с каменной аркой, круглым рельефом и зеленью назначена во второе изображение первого экрана — малую вертикальную карточку рядом с Hero, НЕ в основной фон.
- Точное совпадение найдено в исходной партии A11 Green, Issue #9, комментарий 8136017648: фото №7, Pexels asset pexels-ayse-58498816-12238334.
- Использован оригинал GitHub attachment: https://github.com/user-attachments/assets/d28e85a8-ef4d-46a9-a692-7b6fe66914a0 .
- Изменён только src и описательный alt у #a11-hero-card-image в public/sites/b1-l/index.html на design/12-sites-gallery. Геометрия карточки, object-fit:cover, стили, палитра, основной Hero-фон, тексты и остальные изображения сохранены.
- Commit: bf5974a478c2410cb2af908cc67528aa5c80c142. Повторное чтение файла подтвердило новый src и отсутствие старого src. Deployment/browser QA не подтверждены.


## PSY-2026-12-28-A11-PAGES-DEPLOY-020 — Успешная публикация A11 Green

- Дата/время: 2026-12-28T04:03:46Z.
- Причина: ранее изменения A11 были закоммичены только в design/12-sites-gallery; workflow GitHub Pages запускается push в main, поэтому до отдельного триггера они не публиковались.
- Выполнен контролируемый trigger commit в main: 3dbb83a182e9bd7c12c69abce687b5f245bb12e0 (изменён только комментарий в .github/workflows/pages.yml; без изменения сайта).
- GitHub Actions run #223, ID 52221251251: completed / success. Все шаги, включая Checkout, validation, Configure Pages, Upload gallery и Deploy, завершились success.
- Логи подтверждают, что workflow checkout сделал именно design/12-sites-gallery на commit bf5974a478c2410cb2af908cc67528aa5c80c142, то есть включил обе последние правки A11 (главный Hero фон и малая Hero-card фотография).
- GitHub Pages deploy action сообщил Reported success. Опубликованный адрес: https://vladkovskii3-collab.github.io/website-psychotherapie/ ; A11: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-l/ .
- Ограничение проверки: внешний браузерный просмотр опубликованной страницы из среды агента недоступен, поэтому визуальное появление фото на реальном клиенте пока не подтверждено. Попросить владельца открыть прямую A11 ссылку и обновить страницу без кэша; если фото всё ещё не появятся, отдельно перевести два GitHub attachment URL в локальные public/assets и перепубликовать.
- Main не сливался с design branch; workflow только забрал branch head для сборки. Другие концепты и страницы не редактировались в этом deploy trigger.


## PSY-2026-12-28-A11-PHOTO-021 — Исправлено назначение двух фотографий A11 Green

- Дата/время: 2026-12-28T05:17:15+01:00 (Europe/Berlin).
- Статус: completed — исходник A11 обновлён; публикация ожидает отдельного запуска Pages workflow.
- По скриншоту владельца точное совпадение найдено в GitHub Issue #9, A11 Green, фото №9: `pexels-chudin-alexey-27568955`, оригинал 2180 × 3268 px. Файл скачан из исходного GitHub attachment: https://github.com/user-attachments/assets/eaa632f6-895a-4710-abe8-f044a08aae20 .
- В `public/sites/b1-l/index.html`, ветка `design/12-sites-gallery`, выполнено только перераспределение двух фото: выбранный оригинал установлен в Hero background (3 URL для fallback / Green palette / theme-aware overlay); прежнее Hero background фото `pexels-jackgittoes-761528` перенесено в фон секции Group, под заголовок `Der Rahmen der Gruppen`.
- Для Group сохранён существующий A10-derived gradient/overlay и crop-паттерн A11; тексты, сетка, навигация, Hero card, другие изображения и остальные страницы не менялись.
- Source commit: `22f7c6bcf1534fca6dfdfd2828bb7ccd7c9bcecd`. Повторный fetch подтвердил: новый Hero URL — 3 вхождения; перенесённый прежний Hero URL — 3 вхождения в Group; старый временный Pexels placeholder отсутствует.
- Не проверено: browser screenshot, реальное mobile/desktop отображение, live deployment. Workflow на `main` запускается отдельным trigger; до его выполнения опубликованный сайт не считается обновлённым.
- Следующий шаг: запустить Pages workflow для актуального head `design/12-sites-gallery`, проверить Actions run и попросить владельца подтвердить crop на телефоне.


## PSY-2026-12-28-A11-PHOTO-DEPLOY-022 — Запущена публикация исправленного A11

- Дата/время: 2026-12-28T05:18:00+01:00 (Europe/Berlin; время приблизительное).
- Статус: started — GitHub Actions run #224 / ID `52223045795` выполняется.
- Для публикации добавлен только комментарий-триггер в `.github/workflows/pages.yml` на `main`; логика workflow и источник сайта не менялись. Trigger commit: `38e9c830156511164bf9b8df717997b19b9d7f20`.
- Workflow проверяет ветку `design/12-sites-gallery`; шаги Checkout, подготовка Krowiarki originals, все L2/L3/L4 validations, Configure Pages и Upload gallery завершились success. Шаг Deploy на момент записи выполняется.
- Source commit A11: `22f7c6bcf1534fca6dfdfd2828bb7ccd7c9bcecd`.
- Не проверено: финальный conclusion workflow, live browser render, mobile/desktop crop и пользовательская визуальная приёмка.
- Следующий шаг: дождаться завершения run #224; записать итог отдельно, не считать сайт опубликованным до статуса success.


## PSY-2026-12-28-A11-PHOTO-DEPLOY-022-COMPLETE — A11 Green успешно опубликован

- Дата/время: 2026-12-28T05:18:20+01:00 (Europe/Berlin; время приблизительное).
- Статус: completed — GitHub Actions run #224 / ID `52223045795`: completed / success. Все шаги job завершились success, включая validations, Upload gallery, Deploy и Post Checkout.
- Workflow использовал trigger commit `38e9c830156511164bf9b8df717997b19b9d7f20` и source branch `design/12-sites-gallery`, где A11 photo correction находится в commit `22f7c6bcf1534fca6dfdfd2828bb7ccd7c9bcecd`.
- Artifact `github-pages`, ID `18020259570`, размер 77,512,267 bytes, digest `sha256:77b25f2c07c023742834b3ec70d0692e60a5a52bb4ead54e0531c84d72663ea9`, expired=false.
- Опубликованный A11: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1-l/ .
- Ограничение: браузерный просмотр GitHub Pages из среды агента недоступен. Успешный Actions подтверждает публикацию, но не подтверждает визуальный crop на Android/desktop и пользовательскую приёмку.
- Следующий шаг: владелец открывает A11 и проверяет новый Hero кадр и полупрозрачную Group-фотографию; остальные блоки не менялись.


## PSY-2026-12-28-A11-HERO-REPLACEMENT-023 — Выбран правильный оригинал главного фото

- Дата/время: 2026-12-28T05:22+01:00 (Europe/Berlin).
- Владелец прислал фото заброшенного здания с лестницей и указал заменить им главную фотографию Hero.
- Сопоставил фото с контактным листом 15 оригиналов A11 в GitHub Issue #9 (comment 8136017648): точное совпадение — **A11 photo #4, `pexels-pixabay-208119`**, GitHub attachment https://github.com/user-attachments/assets/c4aa7617-781a-4244-925a-58aab44e4ef0 . Оригинал скачан и визуально сверен с изображением владельца; фактический размер скачанного файла 4419 × 3314 px.
- В `public/sites/b1-l/index.html` на `design/12-sites-gallery` заменены только 3 URL фонового изображения Hero (base / Green palette / theme-aware palette): ошибочно использовавшийся #9 `pexels-chudin-alexey-27568955` заменён на выбранный #4. Сохранены A10-derived gradient, opacity, position `center 48%`, `cover`, размеры и вся композиция.
- Фото Group (#5 `pexels-jackgittoes-761528`) сохранено без изменений; Hero card (#7) и остальные изображения/тексты/навигация/структура не менялись.
- Source commit: `33fa5743f4b998b9ff74935b4e00b87fa7125cc6`. Повторная проверка исходника: целевой URL — 3 вхождения; старый ошибочный URL — 0; Group URL — 3.
- Trigger commit для Pages: `6b094bab19b3926eeff58613e1dbdc1b15177a20`. Workflow run #225 / ID `52223630182` поставлен в очередь; deployment ещё не подтверждён на момент записи.
- Не проверено: live browser render, mobile/desktop crop и визуальная приёмка владельцем.


## PSY-2026-12-28-A11-CONTACT-THUMBNAIL-024 — Фото в секции Wartezimmer und Türöffnung

- Владелец прислал фотографию внутреннего пространства заброшенного здания с открытой крышей и окнами и указал заменить маленькую фотографию в нижней секции рядом с текстом **Wartezimmer und Türöffnung**.
- Сопоставление с 15 оригиналами A11 из GitHub Issue #9: точное совпадение — **A11 photo #8 `pexels-eamon-up-north-366537414-18911980`**, attachment https://github.com/user-attachments/assets/1d947151-059c-468b-b928-f49e403baa48 .
- В `public/sites/b1-l/index.html` на `design/12-sites-gallery` изменён только `src` элемента `.a11-contact-image` и соответствующий alt-текст. Сохранены CSS-размеры, позиция, crop/object-fit, секционная сетка, тексты и контакты.
- A11 Hero (#4 `pexels-pixabay-208119`) и Group (#5 `pexels-jackgittoes-761528`) не менялись. Остальные концепты и страницы не менялись.
- Source commit: `581bbb7caf7fa912634a016db0224976e079d1a6`.
- Pages trigger commit: `21f17c2b4f62241483171edce7df3460b67d885b`; workflow run #226 / ID `52223980191` — queued на момент записи. Публикация и визуальная проверка ещё не подтверждены.


## PSY-2026-12-28-A8-GROUP-BACKGROUND-025 — Полупрозрачное фото в Der Rahmen der Gruppen

- Запрос владельца: перейти к A8 Light и поставить присланную фотографию в качестве полупрозрачного фона секции с заголовком **Der Rahmen der Gruppen**.
- Точное совпадение найдено в GitHub Issue #9, комментарий A8 (8135963336): фото #4 `pexels-ygtphoto-14987344`, оригинал 3157 × 3157 px. Оригинал скачан из GitHub attachment и визуально сверен с присланным изображением. Attachment: https://github.com/user-attachments/assets/9c390027-45b1-4c1d-9164-b69693682420 .
- В `public/sites/b1-h/index.html` на ветке `design/12-sites-gallery` добавлен один CSS override для `#teilnahme`: изображение как section background с A10-derived overlay stops (96%, 90%, 47%), цвет берётся из текущей A8 theme token `--paper`; сохранены `center/cover/no-repeat`. Это делает фотографию полупрозрачной под контентом и адаптирует overlay к выбранной палитре A8.
- HTML секции, заголовок, таблица, тексты, сетка, навигации, остальные изображения и другие концепции не изменялись. Мобильный layout использует тот же section background; отдельный мобильный crop QA не выполнялся.
- Source commit: `9a4c6b3c13cf307162237b58eadd399cde63a799`.
- Pages trigger commit: `eca87f0d329f9a39e63acf08fdc07feb1933fab3`. GitHub Actions run #227 / ID `52224388722`: completed / success. Job logs подтверждают checkout именно ветки `design/12-sites-gallery` на source commit `9a4c6b3c13cf307162237b58eadd399cde63a799`; Upload gallery и Deploy — success.
- Ограничение: live browser render и screenshot на Android/desktop из среды агента не выполнены. Публикация подтверждена, визуальную приёмку на устройстве должен подтвердить владелец.


## PSY-2026-12-28-A1-PHOTO-5-M3-GALLERY-026 — Замена пятой фотографии A1

- Запрос владельца: в A1 заменить фотографию №5 в переключателе из 5 hero-фотографий на изображение «Старая галерея», уже используемое в M3.
- Источник подтверждён в `public/sites/m3/index.html`: карточка `data-artwork="corridor"`, подпись `Alter Korridor / Старая галерея`, изображение `https://festivation.com/images/authentic-palermo-neighborhoods.webp`.
- В `public/sites/b1-a/index.html` заменён только пятый элемент массива `photoChoices`: прежний `../../assets/l4/06-silver.jpg` → URL изображения M3. Первые четыре изображения, разметка переключателя (01 / 05), CSS, hero layout и остальные секции не изменялись.
- Source commit: `98164a1d48094ccc817cdfc2888509079ab13e6b`.
- Pages trigger commit: `f2952fbf8df1f5beadbcde70b3645b5591ed3791`; GitHub Actions run #229 / ID `52225263328` — queued на момент записи. Live deployment и визуальная проверка ещё не подтверждены.


## A6 — удалить лишнюю фотографию — 2026-12-28

- По скриншоту пользователя убрана только лишняя фотография старой галереи из CSS-слоя A6: в `public/sites/b1-f/index.html` декларация `.hero:before` больше не загружает `https://festivation.com/images/authentic-palermo-neighborhoods.webp` (background:none).
- Основное hero-фото `https://upload.wikimedia.org/wikipedia/commons/c/ce/Lipasmata2.jpg` сохранено. Разметка, текст, сетка, палитры, навигации и остальные концепции не менялись.
- Source commit: `8f5474e37f82fa2e2400c53dc9a028a99f61de1b` в `design/12-sites-gallery`.
- GitHub Pages run #229 / ID `52225263328` завершился success, но стартовал до этого source commit и не включает данную правку. Для нового deployment требуется отдельный trigger; live-проверка этой правки пока не выполнена.


## PSY-2026-12-28-A11-DEFAULT-SAGE-027 — A11 Green: Sage назначен палитрой по умолчанию

- Дата: 2026-12-28 (Europe/Berlin).
- Запрос владельца: сделать зелёную палитру стандартной при первом открытии A11.
- Изменён только `public/sites/b1-l/index.html` на `design/12-sites-gallery`: начальная тема документа `a11-default` заменена на `sage`; начальный цвет браузерной панели обновлён с `#ffffff` на `#edf3ec`; кнопка Sage отмечена `aria-pressed="true"`. Существующая логика и все остальные палитры сохранены; сохранённая пользователем палитра продолжает иметь приоритет после выбора.
- A1–A10, фотографии, тексты, layout, навигации и остальные страницы не изменялись.
- Source commit: `273b91e3b75559086538db59b62501953c9f693d`.
- Source verification: повторный fetch подтвердил начальную тему `sage`, соответствующий meta theme-color, выбранное состояние Sage, CSS-переменные Sage и существующую инициализацию темы; все 6 проверок прошли.
- Pages trigger commit: `3f841fd1d9b7de642ffb56bbe0cdd39b0dbff4a9`; GitHub Actions run #236 / ID `52231420674`: completed / success. Job logs подтверждают checkout ветки `design/12-sites-gallery` на source commit `273b91e3b75559086538db59b62501953c9f693d`, Upload gallery и Deploy — success. Live browser render не подтверждён.
- Не проверено: опубликованный render в браузере, mobile/desktop screenshot и визуальная приёмка владельцем.

## PSY-2026-12-28-DOC-REFRESH-001 — started — 2026-12-28T08:28:07+01:00

- Action: reconcile repository documentation with the verified current website state and existing operating rules.
- Purpose: root README and project context still describe the obsolete M4-only stage, 12 A-series pages, and Pages source `design/m3-art-space`; current workflow and source branch now use `design/12-sites-gallery`, and the A-series catalog contains nine pages (A1–A5, A8–A11). The documentation branch also contains stale M4-specific global restrictions.
- Scope: documentation-only branch `docs/project-operating-system`; planned files: `README.md`, `AGENTS.md`, `docs/OPERATING_PROTOCOL.md`, `docs/PROJECT_CONTEXT.md`, and this activity log. No site HTML/assets, design branch, Pages workflow, PR merge or production settings will be changed.
- Evidence before edit: PR #6 is open/Draft/unmerged; current Pages workflow on `main` checks out `design/12-sites-gallery` and publishes `public/`; current A-series catalog source states nine concepts; current source branch contains A1–A5 and A8–A11, with A6/A7 removed. Latest A9 photo and A-series count corrections are recorded in the source branch.
- Planned versioning: update operating protocol from v1.0 to v1.1 because normative branch, acceptance and documentation-reconciliation rules are being corrected. Keep Notion MCP API `instructions_version=0.0.7` unchanged; it is unrelated to the project protocol version.
- Checks planned: re-read exact diffs; search for obsolete M4-only/A-series-12/m3-art-space deployment claims; verify docs links and current branch/workflow references; append completion to GitHub and Notion. No deployment or browser QA applies to documentation-only changes.
- Next: update the four documentation files on the existing PR branch, preserve historical records, then synchronize the completed record to the existing Notion project working-history page.

## PSY-2026-12-28-DOC-REFRESH-001 — completed — 2026-12-28T08:31:10+01:00

- Status: completed; documentation-only. No website source, assets, Pages workflow, deployment settings or production pages changed.
- Reconciled the existing documentation branch `docs/project-operating-system` and existing Draft PR #6 (base `main`; remains open/unmerged).
- Updated:
  - `README.md`: current project overview, nine-entry A-series, A9 as current owner-designated focus, source/deployment architecture and documentation links.
  - `AGENTS.md`: revision 1.1; corrected the active Pages source branch; removed obsolete M4-only global blocker; clarified per-concept acceptance and explicit authorization for owner-selected original photos; added mandatory documentation-drift correction and versioning.
  - `docs/OPERATING_PROTOCOL.md`: version 1.1; added version history, corrected Pages source to `design/12-sites-gallery`, clarified A-series vs original M/B/L programme, per-concept acceptance, same-task documentation correction and version updates.
  - `docs/PROJECT_CONTEXT.md`: replaced the obsolete M4-only current-state header with verified current programme structure, A1–A5/A8–A11 inventory, A9 final photo mapping, current source branch, Pages architecture and QA boundaries. Preserved all detailed psychologist-confirmed content and dated historical notes below the content-passport boundary.
  - `docs/README.md`: updated the documentation index and current source/PR references.
  - `docs/DECISIONS.md`: appended DEC-009, recording A9 as the current A-series focus and per-concept acceptance, without deleting DEC-007/DEC-008 history.
- Commits on `docs/project-operating-system`:
  - README: `b0ad0824386ce1f1f604278bdbc68b94a307daf5`
  - AGENTS first update: `3bb85ad1e0a228dad61c397a905b0be4dd7c5c17`; formatting/stale-rule correction: `d5d821806b9db3197fbb67086806c6101722e8a9`
  - Operating Protocol v1.1: `77bc9d6a584b5552680472f92f7f839bb0b40fd3`
  - Project Context: `232ae7943e274566dac80d7848ad61c6b2fbf44a`
  - Documentation index: `dbda37b4c140c791f75178a188c26a3b81b57124`
  - Decision DEC-009: `5b4f50c3bd4c89655987bc1680992ff2ea0e19cb`
- Verification: re-fetched all five updated documents; confirmed AGENTS contains no literal escaped-newline formatting errors, no obsolete M4 global blocker and no old `design/m3-art-space` deployment source. Confirmed protocol version 1.1. Project Context now distinguishes the 12 M/B/L programme from the nine-entry A-series and records A9 as current focus. Old dated records remain as history; historical entries may still mention superseded states.
- Current Pages workflow was independently re-read on `main`: it checks out `design/12-sites-gallery` and uploads `public/`. No workflow modification or deployment was performed.
- PR #6 remains Draft/open/unmerged: https://github.com/vladkovskii3-collab/website-psychotherapie/pull/6 . Documentation changes are isolated from the website source and production branch.
- Notion: matching project-history record and current project summary/next step are being synchronized on the existing pages; verify before claiming full synchronization.
- Skills loaded and applied for this documentation task: GitHub Repository Operator (repository/branch/diff verification); Technical Documentation (Diátaxis, stale-claim reconciliation and source verification); GitHub Pages & Deployment Verifier (read-only verification of the actual Pages source ref). Full instructions were read. No Skill status is promoted: owner acceptance of this documentation result is still pending.
- Not checked: full automated markdown link checker, live browser QA, actual Pages deployment, and PR merge. These are not required for this docs-only change; PR review/owner acceptance remains pending.
- Next: owner can review the updated documentation in PR #6. Continue using this existing PR; do not create another regulation or merge without permission.

### PSY-2026-12-28-DOC-REFRESH-001 — Notion synchronization and PR metadata completed — 2026-12-28T08:31:10+01:00

- Matching completion record appended to the existing Notion working-history page: https://app.notion.com/p/44189dc36bd1818e9001dc59b28375a8 .
- Main Notion project page updated at the top with the current nine-entry A-series, A9 focus, active source branch and documentation PR; the existing `Следующий шаг` property now points to A9 review/closure rather than the obsolete A11 deployment note: https://app.notion.com/p/43f89dc36bd1816092faf84d0faf5f8f .
- Existing Skill cards updated with factual usage histories: GitHub Repository Operator, GitHub Pages & Deployment Verifier and Technical Documentation. Full instructions were loaded and used within scope; no status was promoted because user acceptance is pending.
- PR #6 description refreshed to match the actual changed files, current branch architecture and verification boundaries: https://github.com/vladkovskii3-collab/website-psychotherapie/pull/6 . PR remains Draft/open/unmerged.
- Readback verification confirmed the new Notion main summary, A9 next-step property, working-history entry and all three Skill history entries.
- GitHub and Notion documentation records are now synchronized for this documentation refresh.
