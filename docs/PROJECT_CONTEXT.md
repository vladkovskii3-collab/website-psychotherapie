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


## Architecture reset — configurable visual system (2026-12-25)

The user's latest decision supersedes the earlier M4 direction and any wording that implied the previous M4 implementation was the chosen design.

### Project model
This is not only a gallery of 12 static websites. It is a reusable visual-system builder: each concept has a distinct base visual identity and may expose independent controls for relevant visual dimensions. Do not create a separate website for every combination. The system should be extensible and reusable for future projects.

### Independent configuration dimensions
- Palette: M4 begins with two color palettes; keep the architecture extensible to three or more later.
- Geometry / density: a dedicated level control changes the amount and strength of geometric elements, blocks, walls, spheres or spatial structures, from sparse to dense.
- Images: where used, image selection and image presentation are separate controls (crop, scale, placement, masks/framing and composition).
- Architecture / spatial scene: choose a room/building independently when the concept supports it.
- Central artwork: keep independent from the architecture scene, as in M3.
- Motion / 3D: separate concept-specific motion and restrained 3D controls where meaningful; respect reduced motion and performance.

Not every concept must expose every axis. Example mapping:
- M1: geometry levels.
- M2: image selection and image treatment.
- M3: room/architecture selection and independent central artwork selection.
- M4: two palettes, geometric density, restrained 3D forms and potentially editorial/photo-led composition.

### Three directions
- Minimalism: white/light, smooth, airy, refined typography and restrained geometry.
- Brutalism: more material, concrete/metal, strong blocks and geometry; planned after M4.
- Lost Places: abandoned architecture as its own direction after Brutalism. Do not turn M4 into a Lost Places concept.
- Greenery and stronger concrete/metal expression are reserved for later directions unless explicitly approved for a specific concept.

### User feedback and image references
The user supplied references showing abandoned corridors and rooms, architectural interiors, concrete spaces, a church/cathedral and an illuminated exterior building. Екатерина herself raised abandoned buildings as a visual theme. She liked the corridor concept and a design with text over a photograph. A colleague's nearly blank white page is too bare and is not the target. Uploaded images are references only; permission for production use has not been established.

### M4 reset
The previous M4 implementation is rejected and is not an accepted design. Do not cosmetically continue it as the chosen direction. Compare:
1. White Spatial Minimalism — white architectural composition, whitespace, refined typography, floating geometric/3D forms and adjustable geometry density.
2. Experimental Minimalism — editorial composition, potentially large photography with overlaid text and a strong image-treatment system.
They may be two options in one demonstrator; do not assume two separate websites. Decide before implementation. Do not delete M4 code until the selected concept and a safe M4-only cleanup plan are agreed and the current files/branch are checked. Preserve M1/M2/M3.

### Editor vs public website
The editor is primarily for presenting combinations and choosing a direction with Екатерина. The eventual public website may be delivered as a fixed selected composition without exposing all editor controls to visitors. Decide after the design selection.

### Next step
Prepare a concise M4 specification and compare the two directions, including exact independent controls. Only then perform M4-only cleanup and implementation. No Brutalism work before M4 is resolved.


## Clarification — palette system, M4 status and navigation (2026-12-25)

This section supersedes any earlier interpretation that M4 must be discarded or that it has exactly two palettes.

- **Color:** user wants substantially broader color exploration and is considering palettes containing three colors. Do not constrain the system to two themes. Model palette presets separately from the colors inside each palette and their semantic roles. Exact palette count and role definitions remain open.
- **M4:** created by the assistant. The user says it is not bad and should be improved. The current implementation includes an animated 3D sphere and rings (confirmed in user-supplied screen recording). Treat it as a prototype/variant worth auditing and preserving selectively, not as accepted final design and not as code to delete automatically.
- **M1–M4 feature inventory:** M1 geometry-level switch; M2 image selection plus independent image-treatment/display mode; M3 minimalist room with independently changing central artwork; M4 animated 3D sphere/rings and spatial composition to refine. Confirm actual behavior against source before claiming any feature works.
- **Unified navigation:** required across all concepts. M1 and M2 currently lack complete navigation to M3/M4. Design a shared catalog/navigation layer so all concepts can be reached from one place and linked consistently. Keep navigation separate from each concept's visual identity.
- **Project ambition:** portfolio-worthy first major web project and a reusable, extensible visual-system builder. Assistant's role is to turn the user's ideas into precise specifications and reliable implementations; do not claim the user's ideas as assistant-authored or silently simplify them.
- **Communication:** routine replies should not include GitHub repository/code/documentation links. Share live site links/previews when relevant or explicitly requested.
- **Next:** inventory current M1–M4 features and navigation, identify what works and what is missing, then propose an implementation sequence. No M4 deletion or B1/L1 work until the user agrees on next steps.


## Source inventory of existing M1–M4 controls and navigation (2026-12-25)

Source inspection of the current `design/12-sites-gallery` branch (not live browser QA):
- M1: 8 CSS theme definitions; 4 geometry levels (none, lines, layer, free form); header source includes links to M1–M4.
- M2: 8 CSS theme definitions; photo choice plus separate 4-mode image treatment (straight, wave, side-cut, offset); header source includes links to M1–M4.
- M3: palette swatches; separate photographic-room/concept-room selector; 9 artwork/image options; header source includes links to M1–M4.
- M4: 4 themes (chalk, rose, sage, graphite); Three.js animated scene (icosahedron, torus rings, torus-knot, small sphere), pointer interaction and fallback; current header only links M3 and M4, missing direct M1/M2 navigation. No geometry-density or scene/image selection controls found in source.
- Root `public/index.html` is already a central catalog listing M1–M4 and later concepts as in progress.
- Source therefore does not support the claim that M1/M2 lack links to M3/M4; their header links exist. The reported mobile problem needs live runtime/cache/visibility testing. M4 navigation is incomplete in source.
- This is source-only inspection. Do not claim browser QA, deployed behavior, or WebGL runtime validation. Next: test live mobile navigation, then unify the navigation layer; audit visible palette controls and define shared palette architecture.


## Расширение проекта в универсальную визуальную платформу — 2026-12-25 18:30 (Europe/Berlin)

### Новая продуктовая рамка
Пользователь расширил амбицию проекта: это уже не только сайт психологической практики. Практика Екатерины остаётся первым реальным кейсом и главным текущим клиентским применением, но систему следует проектировать так, чтобы её можно было адаптировать для сайтов компаний из разных отраслей и использовать как основу портфолио. Не превращать это автоматически в полноценный no-code website builder: сначала развить переиспользуемую библиотеку визуальных систем и независимых настроек, а продуктовую форму платформы определить по мере проверки.

### Новые требования к визуальным осям
- **Типографика — новая глобальная ось.** Нужна небольшая курируемая библиотека из 3–5 основных шрифтов/гарнитурных пар, доступная для разных концепций и будущих проектов. Не делать десятки случайных вариантов. У каждого шрифта должны быть понятные роли (display/headline, body, UI/labels) и проверка кириллицы/латиницы, немецких диакритик, лицензии, загрузки и fallback.
- **Референс 11424:** Екатерина отдельно отметила его за спокойную и хорошо читаемую типографику. Точное имя используемого шрифта пока не установлено; не угадывать и не объявлять конкретную гарнитуру подтверждённой. Использовать изображение как визуальный ориентир и при необходимости выяснить источник/название.
- **Цвет:** расширяемая библиотека нескольких палитр, а не фиксированные 2 темы. Пользователь рассматривает палитры из 3 цветов и показал референс с пятью вариантами сочетаний. Отдельно исследовать тёплый светлый оранжево-коричневый диапазон: amber/ochre/caramel/copper/terracotta/burnt orange — это рабочие названия направлений, не утверждённые HEX. Также сохранять возможность более контрастных тёмных и нейтральных палитр.
- **Тени и глубина:** добавить самостоятельную ось теней/света/слоёв: мягкая ambient-тень, направленная архитектурная тень, глубокая тень/контраст, при необходимости отсутствие теней. Не применять одинаковую тень везде.
- **Зелень/растительность:** пользователь хочет иметь возможность добавлять зелёные элементы/растительность шире, чем в одном концепте. Рассматривать как настраиваемый визуальный модуль (растения, листья, ветви, зелёные акценты, природная фактура), а не обязательную вставку на каждом сайте. Выбирать по отрасли, концепции и смыслу.
- **Изображения/материалы:** учитывать второй референс с архитектурной композицией, тёплой красно-коричневой поверхностью/фактурой, затемнением и полупрозрачной центральной панелью. Изучать как принцип глубины, материала и контраста; не копировать чужую айдентику.
- Все оси должны быть независимыми, где это логично: палитра, шрифты, тени/свет, геометрия, изображение и его подача, растительные/природные элементы, пространство/материалы, движение/3D. Не все оси нужны каждому стилю.

### Два уровня продукта — не смешивать
1. **Текущий клиентский кейс:** 12 самостоятельных концепций M1–M4, B1–B4, L1–L4 для практики психолога. Контент, язык, аудитория и требования Екатерины остаются специфичными для неё.
2. **Переиспользуемая визуальная система:** общие токены, библиотека шрифтов/палитр, визуальные модули, композиционные и интерактивные паттерны, которые в дальнейшем можно адаптировать к другим компаниям и отраслям. Не переносить тексты, изображения или идентичность психолога в чужие проекты.

### Планирование и сроки
- Пользователь обозначил желаемый срок: до Нового года или, крайний ориентир, до 7 января 2027. Это целевой срок, а не гарантия завершения всей амбиции.
- Объём большой; вести его короткими этапами с видимыми результатами, не обещать «всё и сразу». Сначала карта системы и спецификация, затем согласованные приоритеты и реализация.
- Пользователь сообщил, что работал всю ночь без сна и недооценил объём («думал за час»). Не поощрять ночные марафоны; при усталости предлагать остановиться и продолжить после отдыха. Сложные решения не принимать в состоянии сильного недосыпа.

### Референсы, полученные 2026-12-25
- **11424.jpg:** сайт/экран с минималистичной типографикой, крупным serif-заголовком, тёплой светлой архитектурной фотографией; отмечен Екатериной за читаемый шрифт. Скриншот также показывает палитровый переключатель с несколькими пресетами и DE/RU. Не считать скриншот подтверждением точного font-family.
- **11481.jpg:** архитектурный web-концепт с тёплой красно-коричневой фактурой/фоном, крупным изображением, тёмной полупрозрачной панелью и светлой типографикой.
- Пользователь отдельно выделил тёплый светлый оранжево-коричневый цвет, тени и возможность растительных/зелёных элементов.

### Метод работы
- Не кодировать каждую новую идею немедленно. Сначала записывать её как кандидатную настройку, оценивать независимость, универсальность, доступность, производительность и уместность для отрасли.
- Собирать дизайн-систему как набор семантических токенов и вариантов, а не жёстко зашивать палитру/шрифт в каждую страницу.
- Не смешивать client-specific content и reusable visual system.
- Не считать количество переключателей самоцелью: каждый контроль должен давать видимое, понятное и воспроизводимое изменение.
- Перед применением внешних шрифтов/фотографий проверять лицензию и возможность использования; референсы не равны разрешению на production use.

### Следующий шаг
Составить первую карту универсальной визуальной системы: дизайн-токены, библиотека шрифтов (3–5 кандидатов), расширяемые палитры (включая тёплые orange-brown и 3-color combinations), тени/свет, зелёные/природные модули, image treatments, geometry/space, motion/3D. Для каждого элемента указать: что уже есть, что новое, где применимо, зависимости и критерии проверки. Затем определить короткий план до 31.12.2026 и резервный план до 07.01.2027.


## Универсальная визуальная система — карта v0.1 (2026-12-25)

### Архитектурный принцип
Система должна состоять из базовых семантических токенов, независимых визуальных осей и концепт-зависимых модулей. Пресет сайта — это комбинация настроек, а не отдельная копия кода. Не каждая страница обязана показывать все контролы.

### Слои
1. **Brand/context layer:** отрасль, аудитория, цель, брендовые ограничения, контент. Это задаёт допустимые визуальные решения, но не меняет автоматически содержание.
2. **Foundations:** цвета и роли, шрифты и роли, spacing scale, размеры, линии/бордеры, радиусы, тени/elevation, motion tokens, breakpoints.
3. **Visual modules:** geometry, image treatment, architecture/space, materials, optional greenery, lighting/shadows, 3D objects.
4. **Composition presets:** уникальная композиция каждого концепта. Палитра и шрифт не превращают одну композицию в новый концепт.
5. **Interaction layer:** видимые переключатели, URL/deep-link для важных состояний, сохранение/сброс комбинации, keyboard/touch access.
6. **Delivery layer:** client-specific website, presentation gallery and portfolio case study.

### Оси и состояния
| Ось | Что регулирует | Состояние |
|---|---|---|
| Palette | Несколько палитр, в том числе 3-color accents; семантические роли background/surface/text/accent/border | Расширить; точные наборы и HEX не утверждены |
| Typography | 3–5 курируемых семейств/пар; display/body/UI roles | Новая глобальная ось; сначала исследовать референс 11424 |
| Shadow/light | Ambient, directional/architectural, deep/high-contrast, none | Новая ось-кандидат |
| Geometry | Плотность/уровни, линии, слои, свободные формы | Уже есть в M1; проверить переносимость |
| Image selection | Выбор фото/произведения | Уже есть в M2/M3 |
| Image treatment | Crop, frame, mask, offset, overlay, perspective | Частично есть в M2/M3; расширить без перегруза |
| Space/architecture | Photo room vs conceptual room, architectural scene, depth | Есть в M3; расширяемая концепт-зависимая ось |
| Greenery/nature | Растения, листья, ветви, природные фактуры/акценты | Новая опциональная ось, не глобально обязательная |
| Materials | Plaster, glass, stone, concrete, wood, textured warm surfaces | Новая библиотека материалов/визуальных режимов |
| Motion | Reveal, float, fade, scroll transitions, camera-like movement | Частично есть; систематизировать |
| 3D | Objects, rings, spatial depth, object density, motion intensity | Прототип есть в M4; доработать отдельно |
| Navigation | Shared catalog + consistent concept switcher | Catalog exists; M4 header incomplete; live mobile behavior not verified |

### Типографическая библиотека — принцип
Не выбирать 5 шрифтов «на вкус» без проверки. Сначала определить роли и 3–5 кандидатов, затем проверить:
- читаемость body на 360–390 px;
- выразительность заголовков на mobile и desktop;
- немецкие ä/ö/ü/ß, латиницу и кириллицу;
- variable weights, загрузку, fallback и CLS;
- лицензии и допустимость self-hosting;
- визуальное соответствие референсу 11424.
Пока exact font-family референса 11424 неизвестен. Не утверждать, что это Cormorant/Playfair/другая гарнитура, пока не найден источник.

### Цветовая архитектура — принцип
Палитра — это не три произвольных hex. Нужны роли и контрастные пары. Для трёхцветной идеи можно задать три брендовых цвета (primary / secondary / accent), а нейтрали и состояния интерфейса вычислять/назначать отдельно. Тёплый orange-brown диапазон исследовать через несколько оттенков: linen/cream + caramel/ochre + muted terracotta/copper; дополнительно проверить зелёный/olive как возможный природный контраст. Это направления, не финальные значения.

### Правила качества
- Все независимые переключатели не сбрасывают состояние друг друга.
- Каждый контрол меняет только свою ось и имеет ясную подпись.
- Комбинации можно воспроизвести ссылкой или сохранённым preset.
- Контраст, keyboard focus, labels, touch targets, reduced-motion, safe-area и мобильный layout проверяются.
- Анимация не должна быть обязательной для понимания; autoplay декоративной анимации более 5 секунд требует pause/stop/hide controls и reduced-motion вариант.
- Тени и зелень добавляются только там, где они усиливают композицию.
- Для внешних шрифтов/изображений проверять лицензию и устойчивость источника.
- Client-specific text/assets Екатерины не входят в reusable library.

### План до целевого срока
- **25–26 Dec:** зафиксировать карту системы, границы двух продуктов, список уже работающих настроек и открытых вопросов.
- **27–28 Dec:** подготовить визуальные токены v0.1: палитровую архитектуру, типографические роли и shortlist 3–5 гарнитур-кандидатов после проверки референса и лицензий; варианты теней/зелени.
- **29–31 Dec:** выбрать 1–2 наиболее ценных общих механизма и сделать ограниченный прототип/демонстратор, не переписывая M1–M4 целиком; проверить на мобильном и desktop.
- **01–07 Jan:** исправить по результатам тестов, упаковать portfolio case study и проверить переносимость системы на условный второй отраслевой сценарий. Если сроки сдвигаются, приоритет — качество и доказанная работа, а не количество функций.

### Текущие ограничения
Точная гарнитура 11424 не идентифицирована; финальные палитры/HEX не утверждены; мобильная runtime-проверка существующих сайтов не проведена; лицензии конкретных новых шрифтов/изображений ещё не проверялись. Это карта направления, не утверждённый окончательный UI.


## Типографика: первичный shortlist v0.1 — 2026-12-25

Это кандидаты для сравнительного теста, не финальное утверждение и не идентификация шрифта референса 11424.

| Гарнитура | Роль для теста | Сильная сторона | Риск/ограничение |
|---|---|---|---|
| Cormorant Garamond | Display/headlines | Выразительный editorial serif, подходит для крупных заголовков | Деликатные формы; не ставить автоматически на длинный мелкий текст |
| Lora | Serif для заголовков и/или длинного чтения | Экранно-ориентированная текстовая антиква; заявлена поддержка немецкой латиницы и кириллицы | Проверить реальную читаемость в небольшом размере и тональность на русском/немецком |
| Manrope | Основной текст/UI | Нейтральный современный sans, variable weights; Latin/Cyrillic/Latin-ext | Может выглядеть слишком технологично для некоторых эмоциональных/редакционных концепций |
| Onest | Основной текст/UI или альтернативный display sans | Variable 100–900; Latin/Cyrillic и расширенные наборы | Проверить характер букв и читаемость на длинном немецком тексте |

Проверяемые источники:
- Cormorant Garamond: Fontsource metadata указывает cyrillic/cyrillic-ext/latin/latin-ext и OFL-1.1. https://github.com/fontsource/font-files/blob/main/fonts/google/cormorant-garamond/metadata.json
- Lora: разработчики описывают её как screen-optimised text serif; список языков включает German и украинский/русский; лицензия SIL OFL 1.1. https://cyreal.org/fonts/lora/ ; https://github.com/google/fonts/blob/main/ofl/lora/OFL.txt
- Manrope: Google Fonts metadata указывает OFL, variable weights 200–800, cyrillic/cyrillic-ext/latin/latin-ext. https://github.com/google/fonts/blob/main/ofl/manrope/METADATA.pb
- Onest: Google Fonts metadata указывает OFL, variable weights 100–900, cyrillic/cyrillic-ext/latin/latin-ext; upstream сообщает расширенную кириллическую поддержку. https://github.com/google/fonts/blob/main/ofl/onest/METADATA.pb ; https://github.com/simpals/onest

### Правило выбора
Показать Екатерине и пользователю одинаковые немецкий/русский фрагменты в одинаковом размере и контексте: H1, абзац 16–18 px, подписи/навигация. Сравнить визуальное сходство с 11424, читаемость, характер и метрики загрузки. До такого теста ни один кандидат не объявляется выбранным. Проверить актуальные license-файлы перед self-hosting/production.


## Приоритет проекта пересмотрен — 2026-12-25

**Это решение заменяет прежний план немедленного развития универсальной визуальной платформы и этапы массового добавления настроек.**

### Главный приоритет
Сначала закончить все 12 самостоятельных концепций для Екатерины:
- M1–M4 — Minimalism: 4 самостоятельных варианта с небольшим набором уместных настроек.
- B1–B4 — Brutalism: 4 самостоятельных варианта с ограниченными настройками; в визуальном направлении обязательно исследовать чёрный, металл, серебро, бетон и индустриальные материалы.
- L1–L4 — Lost Places: 4 самостоятельных варианта с настройками фотографий, кадрирования, цвета и атмосферы.

После создания 12 вариантов показать их Екатерине, получить её выбор и разработать выбранную концепцию в полноценный сайт для практики.

### Ограничение объёма настроек сейчас
- Не начинать большую универсальную библиотеку шрифтов и десятков палитр.
- Не внедрять сейчас массово глобальные переключатели теней, растительности, материалов и других параметров.
- Оставить только небольшой набор настроек, уже предусмотренный/необходимый конкретному концепту. Настройки не должны задерживать создание 12 дизайнов.
- Не строить сейчас отдельный Wix/Webflow-подобный конструктор и не переосмысливать проект как SaaS.
- Универсальная визуальная система остаётся будущим направлением после клиентского этапа, а не текущим deliverable.

### Ближайшая задача
Сосредоточиться на M4 и закончить четвёртую минималистическую концепцию как можно быстрее, но не путать «закончить» с непроверенной публикацией: нужны рабочая композиция, адаптивность и фактическая визуальная проверка.

### Уточнение идеи M3
M3 должен сохранять исходную самостоятельную идею минималистичного кабинета/пространства, в центре которого находится картина или artwork, который можно менять. Это не просто пустая минималистичная страница. Не переписывать M3 сейчас без отдельного согласования; использовать эту идею как зафиксированный смысл концепта при следующем разрешённом проходе.

### Будущая последовательность
1. Закончить M4.
2. Создать B1–B4 и L1–L4.
3. Провести просмотр 12 концепций с Екатериной и зафиксировать выбор.
4. Сделать выбранный сайт полноценным.
5. Только затем, если будет время и подтверждённая польза, расширять типографику, палитры, тени, растительные элементы и переносимую систему для других отраслей.

Целевой ориентир пользователя — закончить 12 концепций до Нового года или, если потребуется, до 7 января. Это приоритетный ориентир, но не повод жертвовать качеством или выдумывать проверки.


## M4 responsive and palette repair — 2026-12-25

The first user screenshots showed three concrete defects: desktop 3D composition clipped at the right edge, text/grid overflow on mobile and desktop, and a palette control that did not provide complete coordinated color systems.

Current implementation changes (M4 only; M1–M3 unchanged):
- Responsive 3D camera framing now adapts to the hero artwork aspect ratio. Desktop uses a smaller sculpture and increased camera distance; mobile/landscape keeps a larger composition.
- Layout now constrains grid children, allows safe text wrapping, balances headings, adjusts mobile title sizing, wraps header controls, and protects long email/contact text.
- Seven complete coordinated palettes replace the previous four partial themes: 5 light (Atelier, Terracotta, Rose, Botanical, Silver) and 2 dark (Noir Signal, Deep Forest).
- Each palette defines page, surface, ink, muted text, lines, primary and secondary accents, 3D model, metal and model-shadow tokens.
- 3D materials and the CSS fallback now respond to the active palette.
- Duplicate repeated heading removed from the introspection section.
- Small-text muted-color contrast calculated against page backgrounds: all seven themes >=4.74:1.

Palette design references: Figma on palette harmony and color combinations:
- https://www.figma.com/resource-library/types-of-color-palettes/
- https://www.figma.com/resource-library/color-combinations/

These changes are a repair iteration, not M4 acceptance. Actual browser rendering and desktop/mobile visual QA after deployment remain pending.


## M4 palette/responsive repair deployment — 2026-12-25

The responsive layout, adaptive 3D framing, and seven coordinated palette themes are now published. GitHub Actions run #62 (`51825677846`) completed successfully. This confirms deployment only; it does not confirm visual correctness in a real desktop/mobile browser. M4 remains under review and is not accepted.


## M4 manual geometry selector decision — 2026-12-25

The user confirmed the latest responsive 3D framing now looks acceptable on phone and desktop; text is fine and must not be changed in this iteration. Add a manual-only geometry selector with sphere, cube, tetrahedron, diamond/octahedron-like form, and torus. No automatic shape cycling and no additional interaction mechanics. Keep every shape inside the 3D viewport without overlapping text. This decision is recorded; implementation is pending. M4 remains in progress and is not accepted. Immediate scope remains completing the 12 psychologist concepts before broader platform features.


## M4 manual geometry selector implementation — 2026-12-25

Implemented manual-only 3D geometry selection in `public/sites/m4/index.html`: sphere, rounded cube, tetrahedron, diamond/octahedron and torus. The user can choose the shape using native buttons; no automatic cycling or extra interactions. Existing page text, responsive layout, palette controls and surrounding orbital sculpture were kept intact. The cube uses Three.js RoundedBoxGeometry. Reduced-motion mode retains static 3D rendering and manual switching. If Three.js imports fail, the static fallback remains and shape controls are disabled. Source-level readback checks passed; real browser/WebGL and mobile/desktop visual QA remain pending. M4 is not accepted.


## M4 Three.js module import correction — 2026-12-25

Added an import map mapping the bare module specifier `three` to the same pinned Three.js 0.180.0 CDN module. This is required by the RoundedBoxGeometry example module. Source commit: `8a3208491fff466dc3508be469542e68c5f5932b`. A fresh Pages run #64 (ID `51827526408`) was queued after the fix; run #63 success predates this correction and is not treated as proof of publishing the latest source. Confirm #64 and inspect live output before requesting visual review.


## M4 geometry selector deployment — 2026-12-25

Pages run #64 (`51827526408`) completed successfully; deploy job succeeded and the Pages artifact exists. Latest source readback confirms import map plus five shape controls (sphere, rounded cube, tetrahedron, diamond/octahedron, torus). Published at https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/. Automated source/deployment checks only: external browser inspection was unavailable, so real WebGL/addon behavior and desktop/mobile visual QA remain pending. M4 remains under review and is not accepted.


## M4 interaction repair — 2026-12-26

User-reported mobile issue: tapping geometry choices sometimes left the central 3D object as a sphere; lower divider had a moving orbit motif but no variants. Source diagnosis found geometry click handlers were attached only after asynchronous Three.js CDN imports. Taps before module initialization were dropped. Fixed by registering handlers immediately, storing the selected geometry, and replaying the latest choice after mesh creation. Added five manual lower-divider variants (orbits, waves, rings, geometry, particle) with DE/RU labels, accessible pressed states, responsive controls and reduced-motion support. Source commit: d933db90b0d1b4fb5838e988a0740fadd3a2fa6c. Source-level checks passed; real browser/WebGL and mobile/desktop visual QA still pending. M1–M3 and the separate app were not changed. M4 remains under review, not accepted.


## M4 geometry + motion revision — 2026-12-26

The previous user retest showed the main 3D object still remained a sphere despite pressed-state changes, and the lower divider's variants were mostly static. Replaced single-mesh geometry mutation with five independently created Three.js meshes and explicit visibility switching; the selected mesh now receives the scale transition. Expanded the lower divider to four independently animated orbiters plus style-specific motion for orbits, waves, rings, geometry and particles. Reduced-motion disables decorative animation; divider transitions use explicit properties. Source commit: 9799f96997511c76dadc7ca4f07718be5291007f. Source readback checks passed; real browser/WebGL and mobile/desktop QA remain pending. M1–M3 and the separate app were not changed. M4 remains in progress, not accepted.


## M4 revision deployment — 2026-12-26

GitHub Pages run #66 (`51936226977`) succeeded. Downloaded Pages artifact `17907437062` and inspected its nested tar: published `sites/m4/index.html` contains the separate geometry meshes, explicit visibility switching, four orbiter elements and five style-specific motion keyframe groups. Published URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/. Deployment/artifact contents confirmed; actual browser touch/WebGL and visual QA remain pending. M4 is not accepted.


## M4 palette alignment — 2026-12-26

Replaced the M4-specific Atelier/Terracotta/Rose/Botanical/Silver/Noir/Forest themes with the shared eight-theme palette used by M1–M3: Opaline (default), Sage, Night Teal, Wine, Blue, Clay, Concrete and Steel. Matched the shared paper/surface/ink/muted/line/accent tokens and swatch design; retained M4-specific 3D material variables harmonized to each palette. Updated theme metadata and fallback. Source commit: `af9ad10cc683178593529efdccc37530d0191760`. M1–M3 were not modified.


## M4 shared palette deployment — 2026-12-26

GitHub Pages run #67 (`51936872965`) succeeded. Downloaded artifact `17908340091` and inspected its nested `sites/m4/index.html`: deployed palette IDs match M1's eight options in exact order (opaline, sage, night-teal, wine, blue, clay, concrete, steel), with all theme definitions present. Published URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/. Deployment/artifact confirmed; user visual review pending.


## B1–B4 Brutalism direction — decision 2026-12-26

The user approved a four-level material/architectural Brutalism family. This is not a recolored Minimalism family: the visual language is based on exposed structure, concrete, metal, mass, grid, hard edges, material contrast, light and shadow.

- **B1 — Concrete Structure (Level 1):** deliberately simple. Clear rectangular grid, visible borders/divisions, concrete/stone and graphite surfaces, restrained typography, small palette accent. No 3D, no complex animation, no room/interior simulation, no extra interactive controls.
- **B2 — Material Brutalism (Level 2):** later, introduce stronger concrete/metal material expression and carefully chosen architectural imagery.
- **B3 — Spatial Brutalism (Level 3):** later, spatial composition, concrete rooms, perspective, light/shadow and layered architecture.
- **B4 — Digital Brutalism (Level 4):** later, advanced spatial/3D composition and motion.

The B1–B4 progression is a complexity progression, not a requirement to add visual chaos. The psychologist's liked concrete-room reference is a direction reference only; user-supplied reference photos are not production assets without permission.

**Controls:** keep the same eight palette options/order used by M1–M4 (Opaline, Sage, Night Teal, Wine, Blue, Clay, Concrete, Steel). For B1 default to Concrete. Keep DE/RU. Defer additional concept-specific switches until later discussion; do not overload Level 1.

**B1 first draft:** `public/sites/b1/index.html`; linked from `public/index.html`. Layout uses a 12-column editorial grid, visible 1–2px structural rules, graphite information panel, group facts, separate language blocks and a dark contact panel. Uses only existing psychologist-approved copy/facts from M1 content. No reference photograph, fabricated slogan, 3D or complex animation. M1–M4 source files remain unchanged.

**Status:** first source draft created; not yet browser-reviewed or user-accepted. Static source checks confirm eight palette controls in the same order as M1, Concrete default, DE/RU switch, responsive breakpoint, focus-visible styling, reduced-motion handling, contact links, and absence of 3D/extra controls. Deployment and actual mobile/desktop browser QA are pending.


## Unified DE/RU localization — 2026-12-26

For the currently implemented concepts M1, M2, M3, M4 and B1, the native DE/RU switch is the only intended translation mechanism. Automatic Google/browser translation is opted out using page-level translation metadata and notranslate markers; the native JavaScript localization remains active. In RU mode, the practice name is rendered as **«Пространство для внутренних измерений»**, following the psychologist's preferred interpretation. The visible hero/brand title and browser tab title use the localized form. Source commits are recorded in `docs/ACTIVITY_LOG.md` under PSY-2026-12-26-030. Live deployment and mobile/desktop browser QA are still pending; do not claim the changes are live until the Pages workflow is confirmed.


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


## B1 and M4 mobile localization repair — 2026-12-26

The user reviewed the published pages on Android and reported two remaining issues:
- B1: the long Russian hero title overflows/clips on the right, including the final character on a line. Added a Russian-only heading scale with narrower tracking and a dedicated mobile size rule. German typography is unchanged. Commit: `37a109519c81f1a38a7946de50d5dc75a6b3e45d`.
- M4: several small labels and accessibility names were still German; one individual-session paragraph had the German source repeated as its RU value. Added RU translations for navigation/palette/geometry/divider labels, hero caption, section indices, missing group-intro sentence, contact metadata and waiting-room note; translated the individual-session paragraph; language switching now updates both visible text and translated aria-labels. Commit: `6ca381279d39638d285be9a211066449d1e01d25`.

Only B1 and M4 source files changed; M1–M3 were not modified. Static source readback confirms the new rules, translations and language handler. Deployment and post-fix browser verification are pending. The issue remains open until the user checks the updated live pages on mobile.


### B1/M4 localization repair — deployment confirmation — 2026-12-26

GitHub Pages run #74 (`51945665292`) completed SUCCESS; Deploy step succeeded. Trigger commit on `main`: `d8ac37436bb65d0134d6ca9ff5f9c1632e3dc3b0`. Artifact `17911585890` was downloaded and inspected: nested `artifact.tar` contains updated `sites/b1/index.html` and `sites/m4/index.html`; B1 RU typography rules and M4 new Russian labels/translations/language handler are present. Published pages: [B1](https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b1/) · [M4](https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/). Deployment/artifact verified; actual Android browser rendering and tap behavior remain to be checked by the user. M1–M3 were not modified.


### M4 final RU text pass — 2026-12-26

User confirmed that no German-language copy/UI should remain in M4's Russian view. Added RU translations for both language-group headings, section indices 02/03/04, and psychologist credential labels in hero/contact/footer. Personal name, email, brand and identifiers M3/M4 remain unchanged as proper names/identifiers. Source commit: `27afad2eef978cab07b6a328ab2ebb868452d180`. Static source audit: 53 DE/RU pairs; equal pairs only `← M3` and `M4`; no visible unlocalized German body text found. Browser QA and deployment pending at time of audit. M1–M3 and B1 unchanged.


### M4 final RU text pass — deployment confirmed — 2026-12-26

Pages run #75 (`51946300196`) completed SUCCESS; Deploy step succeeded. Trigger commit on `main`: `13b9e25b65674057d8639c0bd4b199e3f4ac3f47`. Artifact `17911800139` downloaded and inspected; the published M4 HTML contains all newly added RU strings for group headings, section labels 02/03/04 and credential labels. [M4 live](https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m4/). Source audit and artifact checks passed; real Android browser rendering remains to be checked by the user. M1–M3 and B1 unchanged.


## PSY-2026-12-26-034 — M4/B1 accepted; B2 next

The user reviewed the latest published versions and explicitly confirmed: “Всё супер. Закрываем м4 б1. Переходим дальше.” Treat M4 and B1 as accepted/closed for the current concept-gallery stage. Do not modify M1–M4 or B1 unless the user reports a concrete defect or explicitly requests a change.

**Next active concept: B2 — Material Brutalism (Level 2).** Use the previously approved B1–B4 family direction: material/architectural brutalism, not recolored Minimalism. B2 should develop concrete/metal/graphite/steel surfaces, tactile material contrast, light/shadow and carefully chosen architectural imagery. Keep B2 clearly distinct from B1's simple rectangular grid. Do not add 3D/spatial complexity reserved for B3/B4. Retain the eight shared palettes in established order and native DE/RU switch. Keep the implementation focused; no broad visual-editor/platform feature expansion. Reference images supplied by the user are not production assets without permission. Use only confirmed psychologist content and facts.

No B2 source file was changed in this status update. Next implementation target: public/sites/b2/index.html, gallery navigation entry, then source and browser QA followed by user review.


## B2 — Material Brutalism — first implementation — 2026-12-26

**Status:** first draft implemented; awaiting user visual review. B1–B4 remain a material/architectural brutalism family. B2 adds photographic architectural scale and material contrast, but does not use 3D or the spatial/animation complexity reserved for B3/B4.

- Source: `public/sites/b2/index.html` on `design/12-sites-gallery`.
- Gallery: `public/index.html` now links B2 as “Material Brutalism · Level 2”.
- Composition: full-width concrete architecture hero with strong perspective, a secondary architectural image, dark material/text panel, editorial content sections, clear group facts, separate language-group panels and a dark contact panel.
- Visual language: exposed concrete, graphite/steel, directional daylight and deep shadow; bold Space Grotesk headings with mono technical labels. No decorative 3D or complex animation.
- Controls: eight shared palettes in the established order; Concrete default; native DE/RU language switch; B2 navigation entry. Russian practice name: «Пространство для внутренних измерений».
- Content: existing approved group-therapy copy and confirmed facts reused without adding services, qualifications, dates or guarantees.
- Images: Unsplash photos credited on-page and marked free under Unsplash License on their source pages. Images load from Unsplash CDN; no local assets added. User-provided screenshot was not reused as a production asset.
- Accessibility/responsive: skip link, semantic headings/sections, descriptive alt text, image dimensions, lazy loading below fold, focus-visible states, hover feedback, reduced-motion handling and mobile layouts.
- Static checks: eight palette controls/default, DE/RU attributes/handler, title localization, no-translate metadata, responsive CSS, focus/reduced-motion, alt/dimensions, contact links and catalog entry confirmed. Primary theme foreground/background pairs measured above 4.5:1; muted text tokens use the foreground color.
- Source commits: `08a59cbcec1e208c7a21cbb7f5e722dd11e0f0c7`, `674d7ebae20498500daa2a121f66b6de783bb6e0`, `8d8028fa0e3f561554bc6af6687b3a86b8d9b758`, `361a27ad34302414dca6305ec9fb3972653282ba`.
- Not yet verified: browser rendering, Android Chrome, real touch behavior, external image loading, screen-reader behavior and GitHub Pages deployment. Do not treat B2 as accepted until user review.


### PSY-2026-12-26-035 — B2 GitHub Pages deployment

- GitHub Pages run #76 / `51948127405` completed with conclusion SUCCESS. Deploy job and Deploy step both succeeded.
- Trigger commit on `main`: `7e88de57d32f49d102259ec397caeadce4fe1b40` (empty commit to start the controlled workflow; workflow checks out `design/12-sites-gallery`; no design branch merge into main).
- Artifact `17912107505` downloaded and inspected. Nested `artifact.tar` contains `sites/b2/index.html`; verified eight palette controls, Russian practice name, hero image reference, no-translate metadata, skip link, and B2 link in the gallery index.
- Published B2: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b2/ · Gallery: https://vladkovskii3-collab.github.io/website-psychotherapie/.
- Deployment and artifact contents confirmed. Actual browser rendering, Android Chrome/touch behavior, image CDN loading and screen-reader testing are not confirmed. B2 remains a first draft pending user review.


## B2 visual revision — Light & Shadow Brutalism — 2026-12-26

**Status:** revised first draft, pending user review. The previous version felt too similar to B1: it reused a comparable split editorial section and boxed fact tables, while mainly changing photographs. This revision changes the composition and design language.

- B2 is now **Light & Shadow Brutalism**. Default surface is warm limestone/beige, not cold concrete grey. Visual emphasis: warm natural daylight, strong geometric shadows, concrete texture and depth.
- Main hero image + paired secondary architectural photographs are composed as one sequence. Three selectable photo sets update the hero and both supporting images together, with synchronized captions and alt text.
- Lower page is rebuilt: asymmetric editorial story block with oversized section marker; a separate framework heading and open metric row; two language-group cards with independent visual treatment; redesigned contact panel. It no longer reuses B1's lower section grid/table composition.
- Eight palettes remain. Limestone replaces Concrete as the B2 default; Opaline, Sage, Night Teal, Wine, Blue, Clay and Steel remain available. Native DE/RU, Russian practice name, no-translate, approved factual content and contacts are preserved.
- Added B2 link to navigation on M1, M2, M3, M4 and B1. Other page content was not intentionally changed.
- Images are from credited Unsplash source pages: Anastashia Nadya Angkasa, Claudio Poggio, Margo Evardson and Sylwia Bartyzel. The source pages state free under Unsplash License; image files are served from Unsplash CDN, not stored locally.
- Source commits: B2 `313389cf4d95d646f42e5e238ebd3289d79b0f85`; M1 `0529c04f479cd4c7253acaa418a3f6b114741f58`; M2 `d098818d4eb68b53415851b5ef7e954bbde64157`; M3 `dc72ff6327d1f78ae1a7725e7da96a127b6faa00`; M4 `3cbb8fc5e9db6e3e946c9f67ba92e7bda8b96828`; B1 `9e437c73cb741b74cddf418048dae90d67cf7de1`.
- Static source checks passed for palette count/default, 3 photo sets/controls/targets, DE/RU, translation opt-out, responsive CSS, focus-visible, reduced motion, image alt/dimensions, distinct lower layout and B2 nav links on all five other concepts.
- Pending: live Pages deployment and artifact verification, browser rendering, Android touch/photo-switch test, external image availability and screen-reader testing. B2 remains unaccepted until user visual review.


### PSY-2026-12-26-036 — revised B2 deployment evidence

- GitHub Pages run #77 / `51949736616` completed with conclusion SUCCESS. Deploy job completed successfully.
- Trigger commit on `main`: `ae1522aa8e20a856b5b233ea0572ff98c213bac4`. Workflow checks out `design/12-sites-gallery`; no design branch merge into main.
- Artifact `17913021355` downloaded and inspected. `artifact.tar` contains B2 and M1–M4/B1. Confirmed revised B2 Limestone default, three photo sets, photo controls, both paired image targets, native DE/RU, no-translate, and new story/framework lower layout. Confirmed `href="../b2/"` in M1, M2, M3, M4 and B1.
- Published B2: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b2/ · Catalog: https://vladkovskii3-collab.github.io/website-psychotherapie/.
- Artifact/deployment confirmed. Real browser rendering, Android touch behavior, live CDN image availability and screen-reader testing remain unverified. B2 is still pending user review.

## B2 — Light & Shadow Brutalism — revised after Android review — 2026-12-26

**Status:** redesigned source committed; awaiting deployment and second visual review.

- User feedback: the previous B2 lower half was too close to B1; the all-grey concrete tone felt too cold; requested more daylight/shadow, a main image with a related secondary image, selectable photos, a changed grid and working navigation between concepts.
- New direction: **Light & Shadow Brutalism**. The material remains exposed concrete, but light is the main compositional element. Default palette is warm Limestone (#e9e3d8), not cold grey. Other seven palettes remain available.
- Main hero image: Anastashia Nadya Angkasa, “Modern architectural passage with sunlight and shadows” (Unsplash). Secondary wide image: Kto.to. Radek, “Concrete balconies in warm light atrium” (Unsplash). Third selectable image: Sylwia Bartyzel, “Light streams through a vertical gap in dark concrete” (Unsplash). All three Unsplash source pages mark the photos free to use under Unsplash License; creator/source links are credited in the page.
- Image selector: three thumbnail buttons switch the main hero photo, caption, index and alt text. No external viewer is opened. The second architectural photo remains as a complementary fixed composition below the hero.
- New grid: asymmetric hero; large photo + dark editorial text panel; three-image selector; split editorial content; single oversized group-size statement beside two language-group cards; separate contact panel. This removes the prior B1-like repeated facts grid and the duplicated lower layout.
- Navigation: catalog → B2; M1/M2/M3/M4/B1 → B2; B2 → M1/M2/M3/M4/B1. All six pages and catalog were inspected; links already existed, so no unrelated page files were modified.
- Source commits: B2 redesign 022f96214a42b3802d750f74b52db85dbff59308; selector/grid refinement 8dc9e6f49fc1d6bf1706f5177b1f306f4b9e98b8.
- Static checks: 8 palettes; 3 distinct photo IDs; DE/RU labels and image alt text; no-translate; navigation; responsive layout; focus-visible; reduced motion; contacts. Contrast ratio of primary text/background pairs is at least 6.16:1 across palettes.
- Not yet verified: browser rendering on Android/desktop, real touch interaction, external CDN photo availability, screen reader and fresh Pages deployment. Live site has not yet been updated with this revision.
- Next: deploy the current branch, inspect the artifact, then request user review on mobile. M1–M4 and B1 source files were not modified.

### B2 redesign deployment — GitHub Pages run #78

- Run: 51950637656; status completed; conclusion SUCCESS. Deploy job succeeded.
- Trigger commit on main: 3db1da4aca75702f2b615f71fe8e4d35d55f51e8. Workflow checks out design/12-sites-gallery; no merge into main.
- Artifact ID: 17912927774. Downloaded and inspected nested artifact.tar. Verified ./sites/b2/index.html (29,585 bytes) contains Light & Shadow hero, Limestone default palette, all three photo IDs, image selector, Russian practice name and links back to M1–M4/B1.
- Published B2: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/b2/
- Deployment and artifact contents confirmed. Browser rendering and real Android/touch interaction after this revision remain untested.

## B2 — content correction and distinct editorial layout — 2026-12-26

The user approved the lighter limestone visual direction but rejected assistant-invented explanatory copy and noted that the lower grid still resembled B1 and the secondary photo appeared duplicated.

### Content source
The original short and extended German group-therapy copy was recovered from the project specification and restored verbatim:
- “Die Gruppe ist mehr als ein Ort des Austauschs…”
- “Ein besonderer Schwerpunkt meiner Praxis liegt in der psychodynamischen Gruppentherapie.”
- Remaining three original paragraphs through “...innere Veränderung möglich werden.”
Assistant-created B2 copy was removed. The Russian version is still an editorial translation and is not represented as a newly approved psychologist translation.

### Composition
B2 now has a different page grammar from B1:
- asymmetrical photo-led hero;
- separate architectural photo + narrow dark vertical index rail;
- three-photo selector;
- full-width therapy heading;
- large dark quotation panel containing the psychologist's own short text;
- extended copy in a two-column editorial block;
- horizontal three-part metrics row;
- offset paired language cards;
- separate contact block.
No B1-style left section-number rail is used in the therapy or group sections.

### Photography
Secondary photo replaced with a distinct Unsplash image by Kto.to. Radek: “A view through concrete pillars into a courtyard with dark walls and warm light” (Walden 7, Barcelona), photo ID photo-1795257854646-866a15a7d5eb. The creator is already credited in the page footer. The three hero selector photos remain unique. Removed the hidden duplicate gallery image node and set explicit dimensions on thumbnail images.

### Implementation
Only `public/sites/b2/index.html` changed. Commits:
- d662a5df9377f6cada5b41cf84f4d349c6863f40
- 4c5fed77195b423385877bcb0ea06429f466cd66

Static checks passed for original German copy, removal of assistant-created text, distinct second image, 3 unique selector images, responsive CSS, DE/RU, no-translate, reduced motion, skip link, image dimensions, links to other concepts, and unchanged B1 source.

Not yet checked: live browser rendering, real Android touch/photo switching, CDN loading on device, and screen-reader behavior. New Pages deployment still pending.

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


## L1 user review corrections — 2026-12-26

- User approved the overall Lost Places editorial composition and the lower contact/structure section. Keep this visual direction; do not redesign from scratch.
- User rejected the acidic yellow as the dominant accent and clarified the preferred default: the previous third light grey/sage swatch. The L1 default is now a light neutral sage-grey canvas; eight theme controls use the shared M1 palette family (opaline, sage, night-teal, wine, blue, clay, concrete, steel). Acid yellow is removed from the palette.
- User approved the Drapetsona Fertilizer Factory photo series. It is now the only active/visible photo series and the default. Palace, hospital and church photos from the first draft are not approved; do not use them in the live composition. User will select the replacement photographs personally.
- Restore the psychologist's exact approved title and text from the project source: “Räume für innere Bewegung”; “Psychotherapeutische Praxis in Mainz.”; and the full four-paragraph original group-therapy copy. No invented editorial/marketing slogans may replace this copy.
- Display heading typography changed from Playfair Display to Cormorant Garamond; body remains DM Sans, archive labels DM Mono.
- Mobile hero image sizing is constrained to a stable responsive height; story image uses a 4:5 ratio on mobile. Palette controls remain available on mobile.
- Changed only `public/sites/l1/index.html`; commits: `26ff5904e468554fb6b357479470cfcf76d0fdcd`, `200dd653c5a1c5ed0c88240ebb61bfe6026d38c0`, `50c83c9b9fabe5766abe39bd1e670ad5aa22960c`, `739f5bfc48519d5842b4e912dd52140b473a1874`.
- Static readback confirms original German four-paragraph copy, correct brand title, eight palette options, Drapetsona as default, and mobile sizing. Browser rendering and actual mobile image appearance still require user verification.
- Next: deploy this update. Do not select or substitute photos for the palace/hospital/church until the user supplies exact files or links.


### L1 correction deployment — confirmed

- GitHub Pages run #94 / `51976852008` completed SUCCESS. Checkout, Configure Pages, Upload gallery and Deploy all succeeded.
- Artifact: `github-pages` / `17922972073` / 97,507 bytes.
- Trigger commit: `9e1a8ad36a9b9486edc064889500bf1559adcc5c`; deployed source branch: `design/12-sites-gallery`; latest L1 code commit: `739f5bfc48519d5842b4e912dd52140b473a1874`.
- URL: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l1/.
- Deployment success does not confirm actual browser rendering or mobile image appearance. User review remains pending. Do not select replacement palace/hospital/church photos until the user supplies them.


## L1 Drapetsona photo source update — 2026-12-26

- User selected `Lipasmata2.jpg` (RoyBatty8888) as the main photograph: chimney, birds and sunset. It is now the first/default image in the Drapetsona sequence.
- The current six-image sequence is: `Lipasmata2.jpg`, `Lipasmata1.jpg`, `Lipasmata, Drapetsona-2 (March 2022).jpg`, `Lipasmata, Drapetsona (March 2022).jpg`, `ΛΙΠΑΣΜΑΤΑ ΔΡΑΠΕΤΣΩΝΑΣ 1.jpg`, `ΛΙΠΑΣΜΑΤΑ ΔΡΑΠΕΤΣΩΝΑΣ 2.jpg`.
- Credits and file-page links identify authors RoyBatty8888, Texniths and FANPICGEO; all six Commons files are CC BY-SA 4.0.
- Source commit on `design/12-sites-gallery`: `5a3241d2224191a650f4fb5a33c6d95614b5f976`.
- The site still loads these images remotely from Wikimedia Commons `Special:FilePath`; binary files have not been committed locally. Local download was blocked by the current environment's network/DNS restriction.
- Pending: browser rendering and image-load QA on mobile/desktop; deployment/preview after deciding the appropriate branch/PR path.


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


### PSY-2026-12-27-L4-REVISION-001 — completed — 2026-12-27T08:13:45+01:00

- Applied all five owner requests to L4: dedicated full portrait presentation for frame 03 in main print/film/contact sheet; horizontal + vertical magnifier sliders with clamped positioning; 12 L3 palettes plus default Darkroom (13 total) with 44×44px hit areas; public hero/title/footer use “Räume für innere Bewegung” instead of AFTERIMAGE; psychologist's exact German no-waiting-room notice plus Russian translation at the end of the page.
- Current L4 source commit: `4a7b14e12771cdb8969ca3fd75d57af466a56791` on `design/12-sites-gallery`.
- Pages workflow validator was updated to check the 13 palette options, 44px palette targets, portrait frame treatment, both loupe sliders, exact German/Russian notice and practice-name heading.
- GitHub Actions run #157 / ID `52073494433` completed SUCCESS. The job checked out exact source commit `4a7b14e12771cdb8969ca3fd75d57af466a56791`, validated all L4 checks, uploaded Pages artifact `17960849301` (77,388,579 bytes) and deployed successfully.
- Downloaded final artifact and verified Node.js syntax; 13 palette buttons; two-axis loupe code; portrait main/contact/film treatment; practice heading; both waiting-room copy variants; no public AFTERIMAGE heading/footer; all six local JPEGs valid.
- Local Playwright navigation was blocked by sandbox local-URL restrictions during this turn. Do not claim fresh browser interaction QA for this revision. Physical Android visual acceptance is still pending from the owner.
- Final links: [L4](https://vladkovskii3-collab.github.io/website-psychotherapie/sites/l4/) · [Pages run #157](https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/52073494433) · [12-concept catalog](https://vladkovskii3-collab.github.io/website-psychotherapie/).
- No other design concepts or photo assets were changed.


## A-Serie erweitert: A8–A11 Lost Places — 2026-12-28

- A8 bleibt die freigegebene helle Editorial-Referenz mit Architektur, großen Fenstern und hellem Tageslicht. Das Layout wird als unveränderte Basis für drei zusätzliche Varianten wiederverwendet.
- A9 — Dark Passage: dunkle verlassene Architektur, tiefe Schatten und dramatisches Licht.
- A10 — Brick Archive: Backstein, Gewölbe, Bögen und historische Mauern.
- A11 — Green Reclaim: verlassene Gebäude, die von Pflanzen, Moos und Grün zurückerobert werden.
- Neue Seiten: `public/sites/b1-j/index.html`, `public/sites/b1-k/index.html`, `public/sites/b1-l/index.html`.
- Die A-Serien-Navigation A1–A8 wurde additiv auf A1–A11 erweitert; die bestehende M/B/L-Navigation blieb erhalten. A1–A8 wurden nur in ihrem A-Serien-Navigationsblock ergänzt, ihre übrigen Inhalte nicht geändert.
- Die drei neuen Seiten kopieren das bestätigte A8-Raster, die Inhaltsstruktur und die bestätigten Praxisinformationen. Farb- und Lichtstimmungen unterscheiden sich.
- Fotomaterial in A9–A11 ist vorläufig aus dem bestehenden A8-Fotosatz übernommen/neu zugeordnet. Es ist ausdrücklich noch keine finale Bildauswahl. Nächster Fotodurchgang: passende hochauflösende Lost-Places-Originale für die vier Atmosphären recherchieren/erzeugen, Quellen und Urheber zentral dokumentieren und Credits als ausklappbaren Footer-Bereich bündeln, nicht unter jedem Bild.
- Keine neuen Leistungen, Qualifikationen, Termine oder Zusicherungen ergänzt.
- Deployment muss separat geprüft werden; erfolgreicher Build/Pages-Deploy ersetzt keine visuelle Android-/Desktop-Abnahme.
