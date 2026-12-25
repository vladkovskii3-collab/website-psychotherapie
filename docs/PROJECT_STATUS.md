# Project status — website-psychotherapie

Last reviewed: 2026-12-25 12:32 Europe/Berlin
Repository: https://github.com/vladkovskii3-collab/website-psychotherapie

## Purpose

Design catalogue for the psychotherapeutic practice “Räume für innere Bewegung” in Mainz. Current design track contains M1, M2 and M3. This catalogue is a design preview, not approval to launch the official practice website.

## Branch map

| Branch | Responsibility | Current status |
|---|---|---|
| `main` | Repository default branch and GitHub Pages workflow configuration. Root `index.html` is separate from the design gallery. | Workflow changed in commit `edd1c97a78d31ed94484b7223f08d224ff6f2563`. |
| `design/12-sites-gallery` | Working baseline for design gallery; M1 and M2 source pages. | M1/M2 source files verified. |
| `design/m3-art-space` | M3 Art Space implementation, gallery index and project docs. Created from `design/12-sites-gallery`. | Current deployed source branch; PR #5 targets `design/12-sites-gallery`. |

## Source tree

- `public/index.html` — design catalogue entry point.
- `public/sites/m1/index.html` — M1, Pure Minimalism.
- `public/sites/m2/index.html` — M2, Image Minimalism.
- `public/sites/m3/index.html` — M3, Art Space Minimalism.
- `docs/PROJECT_STATUS.md` — branch map, file locations, deployment status and next actions.
- `README.md` — repository entry point and short project map.
- Root `index.html` on `main` — separate root page; not the gallery entry point.
- `.github/workflows/pages.yml` on `main` — GitHub Pages deployment workflow.

## GitHub Pages — deployment succeeded

Workflow file on `main`: `.github/workflows/pages.yml`.

Deployment configuration:
- Trigger: push to `main` or manual workflow dispatch.
- Checkout source: `design/m3-art-space`.
- Published directory: `./public`.
- Deployment action: `actions/deploy-pages@v4`.

Workflow-only change committed on `main`:
- Commit: `edd1c97a78d31ed94484b7223f08d224ff6f2563`.
- Message: `fix(deploy): publish M3 design gallery branch`.
- It changes the checkout source from `design/12-sites-gallery` to `design/m3-art-space`; no site HTML was merged into main.

Verified GitHub Actions run:
- Run #28 / ID `51775121190`.
- URL: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/51775121190
- Status: completed; conclusion: success.
- Job `deploy`: success; all five main steps succeeded.
- Logs confirm checkout of `design/m3-art-space`, source SHA `e91cc606f40311c5416e2ab595cc33fa20f6faa4`, and artifact includes `index.html`, `sites/m1/index.html`, `sites/m2/index.html`, `sites/m3/index.html`.
- GitHub Pages environment URL reported by the successful deployment: https://vladkovskii3-collab.github.io/website-psychotherapie/

Published paths:
- Catalogue: https://vladkovskii3-collab.github.io/website-psychotherapie/
- M1: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m1/
- M2: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m2/
- M3: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m3/

Important distinction: GitHub Actions deployment is confirmed successful and artifact contents include all three site paths. Independent live browser inspection and responsive visual QA are still pending.

## M1 / M2 commits

- M1: `public/sites/m1/index.html`, commit `f59c5aed60e08175e68387c9c40d9e9c72098b92`.
- M2: `public/sites/m2/index.html`, commit `00f34a8da9169cb7a254c5b0776cdf698e4bc6e6`.
- M2 v2 geometry checkpoint: `84b090272a8ccd97786c3d7724f0e13753f25cb3`.

## M3 implementation

### M3 visual revision — 2026-12-25 12:32 Europe/Berlin

- Replaced the CSS-drawn room and SVG posters with a real Unsplash photograph used strictly as an **interior reference**, not as the psychologist's actual practice room.
- Added a separate selector with three real paintings from the Smithsonian American Art Museum: H. Lyman Saÿen, *Valley Falls I* (1915); George Inness, *Sundown* (1884); Oscar Bluemner, *Evening Tones* (1911–1917). The museum marks each work “Free to use”; source pages are linked in the implementation and should be rechecked before an actual commercial launch.
- The selected artwork changes only the selected state; it is not composited into the room photograph. This avoids implying that a work already hangs in the practice.
- The room photograph is credited to Mindy Jacobs / Unsplash and captioned as a reference image from another therapy office, not a photograph of the Mainz practice.
- Artwork selection is reflected in the `?art=` URL parameter. Language toggle and mobile layout updated.
- Commits: `667052c` (visual revision), `afd2e73` (language initialization fix).
- The Unsplash photo is covered by the Unsplash License; artwork pages explicitly label the images “Free to use”. Unsplash notes that depicted works of art may require separate rights clearance, so the room photo is presented only as a reference and not repurposed as a depiction of the practice. See https://unsplash.com/license and https://unsplash.com/terms.

### Navigation correction — 2026-12-25

- Added M3 link to M1 and M2 variant navigation.
- M1 commit: `4663d4f`; M2 commit: `5d1f7ba`.
- All three design pages now have explicit M1/M2/M3 navigation in source. Public deployment still requires a new Pages run.

- Branch: `design/m3-art-space`.
- Main M3 commit: `d0f8eadcf9a08e121e794b9c68e38da2ab447632`.
- Catalogue update commit: `3c22a399c87519a984d2ed3f1409313101be48f5`.
- M3 scene: one patient sofa + one therapist armchair; side window with greenery; wall artwork selector changes artwork only.
- PR #5: https://github.com/vladkovskii3-collab/website-psychotherapie/pull/5
- PR base: `design/12-sites-gallery`; head: `design/m3-art-space`; open + draft, not merged.

## Remaining QA

1. Open the catalogue and M1/M2/M3 links in a real browser, mobile and desktop.
2. Verify reverse navigation from M1 and M2 to M3, and all M1/M2/M3 transitions after the next Pages deployment.
3. Test M3 artwork selector, museum image loading, language toggle, and `?art=` URL state.
4. Check keyboard navigation, visible focus, contrast, reduced motion, image loading and browser console/network errors.
5. Recheck Unsplash image availability/attribution and each museum artwork's current reuse statement before any official practice launch.
6. Review PR #5 diff after the documentation commits; do not merge the diverged design branch wholesale into `main`.

## Release boundaries

- Deployment is a design preview, not the official practice launch.
- Do not claim browser QA or licensing review unless completed.
- Preserve M2 v2 as a checkpoint.
- Keep the Pages workflow source on the explicitly reviewed design branch unless a future release changes that decision.


## M3 selector and room-reference revision — 2026-12-25

- Root cause of the artwork-selector complaint: the three cards only changed `aria-pressed` and the explanatory note; no selected artwork image was rendered or updated. The click handler therefore gave a subtle border change but no actual image change.
- Fix in `public/sites/m3/index.html`: added a separate enlarged artwork preview. Selecting any of the three museum cards now updates the preview image, alt text, artist/title caption, selected state and `?art=` URL parameter. The painting remains separate from the room photograph; it is not composited onto the wall.
- Enlarged the interior reference image and replaced the previous room photo with an Unsplash reference by Annie Spratt showing a room with a large window. The caption explicitly says it is a reference, not the actual Mainz practice room. Photo source page: https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-large-window-2pia6OAe5rA (Unsplash License).
- Commit: `7184142aed3ffa09bfe936fb5691bcd3411a1e1d`.
- Source readback SHA: `549abd248c04bcc24c1bf01501814128eb988d9b`.
- Checks: JavaScript syntax via `new Function` passed; source assertions confirmed all three artwork mappings, preview src/alt/caption updates, URL state, aria-live status and mobile preview sizing.
- Not yet verified: live browser visual QA, actual remote image load on Android, keyboard/touch interaction in a real browser, and console/network errors. Do not mark the selector fully QA-approved until those checks are done.


## M3 — wall-mounted artwork concept restored — 2026-12-25

- User clarified the intended interaction: artwork must hang on the room wall; changing the selected museum work must replace the picture inside the same wall-mounted frame, not update a separate enlarged preview beside the room.
- Replaced the separate photo + artwork preview layout with a conceptual room visualization: visible wall, large window with greenery, framed artwork mounted on the wall, sofa, armchair, table and plant. The selected painting is loaded directly into the wall frame; selection updates the frame image/alt text, selected button state, status message and `?art=` URL parameter.
- Added explicit disclosure: this is a design visualization, not a photograph of the real Mainz practice room. The artwork options are genuine Smithsonian collection works, but are shown as possible choices, not as existing decor.
- Mobile layout positions the frame and window on the wall with seating below; no separate artwork preview remains.
- Commit: `9bb881e9c75fd662e5c03f88e4c3d085051ad5ea`.
- Source readback SHA: `cfaf2c7a7d999e5679d6f63d4d4faa5179acf84a`.
- Static checks: JavaScript syntax passed; source assertions confirmed wall, window, frame, selected image update, alt update, URL state, mobile frame sizing, and removal of the detached preview.
- Not yet verified: live deployment, visual browser QA on desktop/mobile, external image loading, touch/keyboard behavior and console/network errors. The scene is CSS-composed and intentionally presented as a concept rather than a real room photograph.


### M3 wall-mounted artwork deployment — 2026-12-25

- Published feature commit `9bb881e9c75fd662e5c03f88e4c3d085051ad5ea` from `design/m3-art-space` through workflow trigger commit `74125827ab8f7f903e519fe1dea17ec5c0ba82c9` on `main`.
- GitHub Actions run #31: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/51787012146 — completed, conclusion success. All deployment steps passed: Checkout, Configure Pages, Upload gallery, Deploy.
- Public M3 URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m3/ . Deployment success is confirmed; live browser visual QA on user device remains pending.


## M3 — редактор архитектурных направлений / пять заброшенных пространств — 2026-12-25

### Уточнение назначения редактора

- Пользователь уточнил, что визуальный редактор изначально предназначен для внутреннего согласования с психологом: Екатерина может сравнить интерьеры, картины, цветовые и геометрические решения и выбрать понравившееся направление. Это не обязательная функция для конечных посетителей сайта.
- При этом редактор может остаться частью публичного сайта, если психологу понравится и она сама захочет его сохранить. Поэтому не удалять его как принципиально запрещённый; отделять его от базовой публичной версии и принимать решение после демонстрации.
- Будущий основной сайт по умолчанию должен быть цельным и собранным на основании выбранных решений, без редакторских переключателей для посетителей, если Екатерина отдельно не попросит оставить интерактив.

### Пять архитектурных концепций в M3

- Добавлен selector из пяти пространств: (01) старый дворец с парадной лестницей — главный вариант, вдохновлён композицией пользовательского изображения 11414.jpg; (02) тёмная готическая соборная архитектура с настроением Кёльнского собора; (03) заброшенная часовня с высокими окнами и растительностью; (04) зал Belle Époque с куполом и фресками; (05) старый монастырский арочный коридор.
- Переключение меняет архитектурную сцену, сохраняя выбранную картину в настенной раме. Выбор картины остаётся отдельным независимым контролом.
- Для всех пяти сцен использованы встроенные SVG-концепции, чтобы не зависеть от внешних фото URL и не выдавать художественные концепты за документальные фотографии реальных зданий. Реализм не является целью; это инструмент выбора направления.
- Состояния сохраняются в URL как `?building=` и `?art=`; первый запуск открывает главный вариант «старый дворец» и первую картину.
- Mobile: selector раскладывается в две колонки; controls не должны перекрывать сцену.

### GitHub

- Branch: `design/m3-art-space`.
- File: `public/sites/m3/index.html`.
- Commit: `c5abc3ce6b493cc9a6d293be67207fe8f84ef9cc`.
- Source readback blob: `db92ea834cd5c91df1e9bbcf7ed92dc54735e29d`.
- Static checks: JS syntax passed; verified five scene definitions and five buttons, scene switching, wall-art overlay and image switching, independent URL parameters, mobile selector grid, and no duplicate HTML IDs.
- Not yet checked: visual browser QA on Android/desktop, contrast/legibility on the darkest cathedral scene, whether the art frame visually sits on a plausible wall in every scene, and the final deployment.

### Art direction note

The main concept is based on the user's 11414.jpg screenshot (grand foyer, ornate staircase, worn plaster, patterned floor). The current deployed code recreates this direction as an original vector scene rather than embedding the exact screenshot. If the exact photograph is needed later, request an original clean image or separately process and upload the user's screenshot; the screenshot crop is not yet included as a repository image asset.


### M3 five-building selector deployment — 2026-12-25

- Published feature commit `c5abc3ce6b493cc9a6d293be67207fe8f84ef9cc` from `design/m3-art-space` via main workflow-trigger commit `3cdf67a5774caee9097703ae92f3cf4220a21c49`.
- GitHub Actions run #32: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/51788467520 — completed, conclusion success; Checkout, Configure Pages, Upload gallery and Deploy all passed.
- Public M3 URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m3/ . Deployment success is confirmed. The web browsing checker could not open the Pages URL, so independent live visual verification is still pending; user device QA remains required.


## M3 room restoration after incorrect architecture selector — 2026-12-25

- User explicitly requested restoring the existing therapy-room composition and adding/changing only wall artwork. The five-building selector and SVG architecture scenes were not wanted in this iteration and have been removed.
- Restored the exact known-good M3 room file from commit `9bb881e9c75fd662e5c03f88e4c3d085051ad5ea`: same wall, floor, forest window, curtain, wall-mounted artwork frame, rug, sofa, armchair, table and plant. Kept only the three painting choices (Valley Falls I, Sundown, Evening Tones) and their wall-image switching.
- Feature commit: `131182aa3a8586a19cd37be8aa9d6dbcbf19e24c`; content blob matches restored reference `cfaf2c7a7d999e5679d6f63d4d4faa5179acf84a`.
- Static checks: JavaScript syntax passed; room elements and wall-mounted artwork present; all three artwork options present; no building selector or SVG building scene remains.
- Deployment trigger commit on main: `c623508f9a66941958e8435f84c020e426c9b97a`; workflow run #33 ID `51788963485`, queued at time of record. Public update not yet confirmed.


## M3 — expanded artwork selector — 2026-12-25

- User instruction: keep the existing room scene exactly as it is; add five abandoned-architecture photographs plus one separate dark Cologne Cathedral option. The uploaded staircase/palace image is the default selection.
- Updated `public/sites/m3/index.html` on `design/m3-art-space`:
  - Kept the room scene and furniture markup/CSS unchanged.
  - Replaced the three-button selector with a nine-card artwork selector: five abandoned-architecture choices (palace, chapel, corridor, old staircase, abandoned villa), one Cologne Cathedral at night, and the three existing Smithsonian artworks.
  - Selecting a card updates only the artwork in the existing wall frame, the selected state, status text and `?art=` URL value. Default is the abandoned palace.
  - Mobile grid switches to two columns; desktop uses three columns.
- Commits:
  - Gallery: `0560b5e41faf0b35cb080008bd10eacb0f15a0bb`.
  - Corrected Cologne night image source: `633ec56bf28133e6f13ec6fc5bb723c41ee2440a`.
- Image sources currently load remotely. The palace source matches the user's reference photograph, but it is hosted by a third-party image site; the remaining abandoned-building images are also external. Confirm permission/attribution and test actual image loading before official commercial launch. Cologne night image uses Wikimedia Commons' Kölner Dom nachts 2013 (Thomas Wolf, CC BY-SA 3.0 DE); add a visible credit/license link in the final commercial build.
- Static verification: 9 artwork cards present; JS syntax check passed; no placeholder Getty URL remains; Cologne source points to Wikimedia Commons.
- Not yet verified: actual external image loads, live browser interaction/visual QA on Android and desktop, keyboard/touch, console/network errors, final image rights/credits.
- GitHub Pages deployment: main trigger commit `d09a9a745ba88165b87a0cc856539d5327600511`; run #35 ID `51791087402` completed successfully. Job `deploy` and its Checkout, Configure Pages, Upload gallery and Deploy steps all succeeded. Published M3 URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m3/. This confirms deployment, not independent browser/image-load QA.
- Public M3 URL: https://vladkovskii3.github.io/website-psychotherapie/sites/m3/



## M3 — two switchable room concepts — 2026-12-25 14:35 Europe/Berlin

User clarified that the warm photographic room shown in the previous preview must remain intact, and asked to add the earlier authored minimalist room as a second concept rather than replacing the photo.

### Implemented

- Branch: `design/m3-art-space`.
- File: `public/sites/m3/index.html`.
- Added a room selector with two independent options:
  1. **Fotografischer Raum** — the Mindy Jacobs / Unsplash photographic room reference; this is the default view and remains visually unchanged. It is explicitly labelled as a reference, not the actual Mainz practice room.
  2. **Konzeptentwurf** — the original authored light minimalist room: neutral wall and floor, side window with forest/greenery, curtain, patient sofa, separate therapist armchair, small table/tissues, plant, rug, and artwork frame.
- The room selector updates `?room=photo` or `?room=concept`; artwork selection remains in `?art=`.
- The nine artwork options remain available. In the photo reference view they are presented as inspiration and do not alter the photograph; in the concept view the selected artwork changes only the picture inside the frame.
- Desktop and mobile layouts have separate responsive rules; selector buttons have accessible labels, pressed states, and visible keyboard focus.
- Default state is the photographic room, so the existing preferred cabinet is shown first.

### Verification

- JavaScript syntax check: passed.
- Static source checks: both room panels, two selector options, default photo panel, hidden concept panel, nine artwork cards, and room URL state are present.
- Not yet verified: real browser visual QA, actual remote image loading, touch/keyboard flow in browser, and console/network errors.
- Web Design Guidelines full upstream `references/command.md` was not accessible from the Notion file reference during this pass; review is based on the available adapted skill checklist, not a full upstream compliance audit.

### GitHub

- Implementation commit: `238c586889956d1907c8cea4e120d0bab3c93e54`.
- GitHub Actions run #36: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/51793624623 — completed / success. Checkout, Configure Pages, Upload gallery and Deploy all succeeded; publication is confirmed.
- Published URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m3/
- Keep PR #5 open/draft and do not merge without user's visual approval.


## M3 — fix photo-room artwork preview and missing chapel thumbnail — 2026-12-25

- User reported that artwork selection appeared not to change in the photographic room, and one gallery image was broken.
- Kept the photographic room image untouched. Added a separate selected-artwork preview beside/below the photo-room description; selecting any gallery card now updates this preview and its title. In the authored concept room, selection still changes only the artwork inside the wall frame.
- Replaced the broken chapel thumbnail/source with Pixabay image lost-places-1646374_1280.jpg; added a visible credit link to photographer Tama66 / Pixabay. Pixabay page states free use under Pixabay Content License; photographer requests a portfolio reference, now included.
- Source: https://pixabay.com/photos/lost-places-church-chapel-man-1646374/
- Main implementation commit: 0d96b7decf326175a43f1e9abdcab0f247ace89a.
- Attribution follow-up commit: 9e1b985f762f0eab6e942f04a5ece98d6469915b.
- Static checks: JS syntax passed; selected preview image/title updates are present; nine artwork cards and independent room/art URL parameters remain.
- Not yet verified: real browser image loading and mobile/desktop visual QA.

- GitHub Pages deployment: run #37 https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/51794182655 — completed / success. Checkout, Configure Pages, Upload gallery and Deploy all succeeded. This confirms publication, not independent browser image-load QA.


## M3 — artwork mounted in photographic room — 2026-12-25

- User's current scope: M1 and M2 are complete and frozen; do not modify either. M3 is nearly complete; current task is only to mount the changeable artwork on the photographic room wall and add subtle warm light. Do not begin M4/M5 yet.
- Updated only `public/sites/m3/index.html` on `design/m3-art-space`.
- Added a fixed wall frame overlay to the existing photographic room image. The selected artwork now changes inside that frame, while the underlying room photograph remains the same. The separate side/below-photo artwork preview was removed.
- Added subtle warm radial light around the existing lamps and a warm frame glow; did not replace the room photograph or use the generated concept image as a production asset.
- The authored concept room remains unchanged and still receives the same selected artwork in its existing wall frame. Gallery retains all nine choices; URL parameters `room` and `art` remain independent.
- Fixed the existing `selectArtwork()` temporal-dead-zone error by declaring the localized title before using it.
- Commit: `d14c75e1f3da7c45aa4deb3f835c94a7ed3ebea0`; file blob: `5b702269b5d845a2f4cd1a62225e22e14e3dfb21`.
- Verification: JavaScript syntax compilation passed. A DOM-mocked interaction test selected all nine artworks and confirmed each updated the photographic wall image; switching to concept mode confirmed both wall images remain synchronized.
- Not yet verified: real-browser visual placement, mobile/desktop rendering, actual external image availability, console/network behavior, and a new GitHub Pages deployment. No push-triggered Actions run was returned for this feature commit at check time.
- M1 and M2 files were not touched. PR #5 remains open and draft; do not merge without explicit user approval.
