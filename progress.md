# Progress Log — Theravada.ru Redesign

## Current Verified State
- **Repository root directory:** `c:\Users\circlealgorythm\Documents\доки\Projects\Theravada_site`
- **Standard startup path:** `powershell -ExecutionPolicy Bypass -File .\init.ps1` (в bash: `./init.sh`)
- **Standard verification path:** `powershell -ExecutionPolicy Bypass -File .\init.ps1` (включает `pnpm install --frozen-lockfile`, `pnpm astro check` и `pnpm build`)
- **Highest priority unfinished feature:** нет (`12/12 passing` — проект завершён и готов к передаче владельцам)
- **Current blocker:** нет

---

## Session Record — Session 0 (2026-12-07)
- **Goal:** Выполнить Фазу 0 по методологии `learn-harness-engineering`: инициализировать Git, собрать сетап скиллов без конфликтов, разложить работу на фичи (`F-00`…`F-11`), зафиксировать `PRODUCT.md`, спеку и план деплоя/передачи владельцам.
- **Completed:**
  - Инициализирован Git (`main`) и `.gitignore`.
  - Созданы файлы харнесса: `AGENTS.md`, `feature_list.json`, `progress.md`, `init.ps1`, `init.sh`, `docs/harness/clean-state-checklist.md`, `docs/harness/session-handoff.md`, `docs/harness/evaluator-rubric.md`.
  - Созданы `PRODUCT.md` (схема `impeccable`) и Decision Record спека `docs/specs/2026-12-07_theravada-redesign.md`.
  - Подготовлены `docs/deployment-and-handover.md` и `docs/owner-pitch.md`.
- **Verification run:** выполнен `powershell -ExecutionPolicy Bypass -File .\init.ps1` (exit code `0`): проверены `node v22.22.2`, `pnpm 11.22.0`, `git 2.54.0.windows.1`, наличие всех 10 обязательных файлов харнесса и валидность `feature_list.json` (`1/12 passing`).
- **Evidence recorded:** в `feature_list.json` для `F-00` зафиксирован результат прогона `init.ps1` и переведён статус в `"passing"`.
- **Commits:** `chore: initialize harness, specs, and handover plan` (ветка `main`).
- **Known risks:** `*.vercel.app` может работать нестабильно у части провайдеров в РФ, поэтому в план (`F-11`) сразу заложено резервное зеркало на GitHub Pages; локально `vercel` CLI не установлен (подключение планируется через GitHub или `npx vercel`).
- **Next best action:** В следующей сессии запустить `.\init.ps1`, перевести `F-01` в `"in_progress"`, сверить актуальную версию Astro через MCP `context7` и поднять чистый каркас Astro SSG (`pnpm build` + `pnpm astro check`).

---

## Session Record — Session 1 (2026-12-07)
- **Goal:** Выполнить фичу `F-01` — инициализировать каркас Astro SSG (`output: 'static'`), TypeScript `strict`, `pnpm` и конфиг Vercel.
- **Completed:**
  - Сверена актуальная конфигурация Astro через MCP `context7` (`/withastro/docs`) и проверены `engines`/`peerDependencies` пакетов под локальный Node `v22.22.2` (`astro@7.4.14` требует `node >=22.23.4`, поэтому выбрана последняя совместимая ветка `astro@^6.4.8` с `node >=22.12.0`, `@astrojs/check@^0.9.12` и `typescript@^5.9.3`).
  - Созданы: `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml` (`allowBuilds` для `esbuild` и `sharp`), `astro.config.mjs` (`output: 'static'`, поддержка `SITE_URL` / `PUBLIC_BASE_PATH`), `tsconfig.json` (`astro/tsconfigs/strict`), `vercel.json` (`framework: "astro"`, `cleanUrls: true`, `pnpm build` -> `dist`), минимальная стартовая страница `src/pages/index.astro` и `public/favicon.svg`.
- **Verification run:**
  - `pnpm astro check` — `Result (3 files): 0 errors, 0 warnings, 0 hints`.
  - `pnpm build` — `output: "static"`, `1 page(s) built`, сформированы `dist/index.html` и `dist/favicon.svg`.
  - Локальный smoke-тест `pnpm dev --host 127.0.0.1 --port 4321` — ответ `HTTP 200`.
  - `powershell -ExecutionPolicy Bypass -File .\init.ps1` — exit code `0` (`pnpm install --frozen-lockfile` + `pnpm astro check` + `pnpm build`, `2/12 passing`).
- **Evidence recorded:** в `feature_list.json` фича `F-01` переведена в `"passing"` с зафиксированным `evidence`.
- **Commits:** `feat(F-01): initialize Astro SSG scaffold, TypeScript strict, pnpm, and Vercel config` (ветка `main`).
- **Known risks:** `astro@7.x` требует `node >=22.23.4` (при обновлении локального Node до >=22.23.4 или на CI можно будет обновиться позже; `astro@6.4.8` полностью стабилен и совместим с Node 22.22.2).
- **Next best action:** В следующей сессии запустить `.\init.ps1`, перевести `F-02` в `"in_progress"` и разработать дизайн-систему (`DESIGN.md`, `src/styles/tokens.css`, базовую типографику и 3 темы День/Сепия/Ночь без FOUC) по конвейеру `impeccable` + `modern-web-guidance` + `mobile-native`.

---

## Session Record — Session 2 (2026-12-07)
- **Goal:** Выполнить фичу `F-02` — разработать дизайн-систему «Современная книжная классика» (`DESIGN.md`, `tokens.css`, `reset.css`, `typography.css`, 3 темы День/Сепия/Ночь без FOUC с синхронизацией `meta theme-color`).
- **Completed:**
  - Зафиксирована дизайн-система в `DESIGN.md` (схема Stitch/`impeccable` с YAML-frontmatter, 8 канонических разделов, режимы `Read` / `Operate` / спокойный `Persuade`, палитры 3 тем) и sidecar `.impeccable/design.json`.
  - Установлены локальные вариативные шрифты `@fontsource-variable/literata` (`opsz`, roman + italic) и `@fontsource-variable/source-sans-3` (`wght`, roman + italic) с полной поддержкой русской кириллицы и стандартной палийской диакритики (`ā ī ū ṭ ḍ ṇ ṅ ñ ḷ ṃ`).
  - Реализованы каскадные слои `@layer reset, tokens, base, typography, components, utilities` в `src/styles/global.css`, `src/styles/tokens.css` (все цветовые литералы строго внутри `:root`, включая `day`, `sepia`, `night`, `@media (prefers-color-scheme: dark)`, `@media (forced-colors: active)`, `@media print` и перцептивную компенсацию светлого текста в тёмной теме), `src/styles/reset.css` (mobile-native база, `browser-ui-theming`, защита от sticky hover и iOS input zoom) и `src/styles/typography.css` (мера `62ch`, `text-wrap: balance/pretty`, `font-size-adjust: from-font` с `@supports`-фолбэком, книжные гатхи).
  - Созданы `src/scripts/theme.ts` (строгий TS, синхронизация вкладок по `storage`, `meta[name="theme-color"]` и `meta[name="color-scheme"]`), `src/layouts/BaseLayout.astro` (блокирующий inline-скрипт в `<head>` до стилей против FOUC, `viewport-fit=cover`) и проверочный экран в `src/pages/index.astro`.
- **Verification run:**
  - Математическая проверка контрастности WCAG AA+: все текстовые пары `>= 5.39:1` (основной текст `12.62–15.34:1`), границы контролов `>= 3.11:1`.
  - Аудит жёстко зашитых цветов вне `:root`: `0` нарушений (`reset.css`, `typography.css`, `global.css`, `index.astro`).
  - Механический детектор `impeccable detect --json src/styles src/layouts src/pages/index.astro`: `[]` (`0` замечаний).
  - Проверка в браузере (`browser`-субагент, `http://127.0.0.1:4321/`): 7 локальных `.woff2` HTTP 200, 0 ошибок консоли, переключение `День` / `Сепия` / `Ночь`, синхронное обновление `data-theme`, `meta[name="theme-color"]` (`#FAF6EE`/`#F0E5D1`/`#171411`) и `meta[name="color-scheme"]`, мгновенное сохранение тем после `page.reload()` без FOUC, чистая мобильная вёрстка 390px.
  - `powershell -ExecutionPolicy Bypass -File .\init.ps1`: exit code `0` (`pnpm astro check` — `0 errors, 0 warnings, 0 hints`; `pnpm build` — `1 page(s) built`; `3/12 passing`).
- **Evidence recorded:** в `feature_list.json` фича `F-02` переведена в `"passing"` с зафиксированным `evidence`.
- **Commits:** `feat(F-02): add design system (DESIGN.md, tokens, typography, zero-FOUC 3-theme switcher)` (ветка `main`).
- **Known risks:** В палийской транслитерации использовать стандартный символ ниггахиты `ṃ` (`U+1E43`), который нативно присутствует в `Literata Variable`, вместо `ṁ` (`U+1E41`), отсутствующего в шрифте. Поведение реальных мобильных устройств (iOS Safari notch / 300ms tap / rubber-banding) проверено по коду и потребует финальной проверки на физическом телефоне после деплоя.
- **Next best action:** В следующей сессии запустить `.\init.ps1`, перевести `F-03` в `"in_progress"`, загрузить реальные UTF-8 тексты с `https://theravada.ru/` (`windows-1251 -> UTF-8`) в Astro Content Collections (`src/content.config.ts`) и сгенерировать 2–3 деликатные книжно-гравюрные иллюстрации через `image-generator`.

---

## Session Record — Session 3 (2026-12-07)
- **Goal:** Выполнить фичу `F-03` — создать типизированные Astro 6 Content Collections на реальных UTF-8 текстах `theravada.ru` и сгенерировать оптимизированные книжно-гравюрные иллюстрации.
- **Completed:**
  - Сверен API Astro 6 Content Collections через MCP `context7` (`defineCollection` из `astro:content`, `glob`/`file` из `astro/loaders`, `z` из `astro/zod` с `z.url()` без предупреждений Zod v4) и создана схема `src/content.config.ts` для 5 коллекций: `suttas`, `articles`, `nikayas`, `updates`, `blessings`.
  - Загружены вживую с `https://theravada.ru/` и перекодированы `windows-1251 -> UTF-8` с сохранением переводчиков, редакций, примечаний и `legacyUrl`/`originalUrl`:
    - **5 полных сутт по всем 5 Никаям:** ДН 31 (Сигаловада сутта, пер. Д. А. Ивахненко), МН 61 (Амбалаттхикарахуловада сутта, пер. SV, 3 сноски), СН 56.11 (Дхаммачаккаппаваттана сутта, пер. SV, 1 сноска), АН 3.65 (Калама сутта, пер. SV, 4 сноски), Снп 1.8 (Метта сутта, пер. SV, 10 строф и 27 сносок).
    - **3 статьи:** «Буддизм Тхеравады» (`o-buddizme-theravady.md`), «Буддизм: С чего начать?» (`s-chego-nachat.md` — все 8 этапов + FAQ), «Частые вопросы по буддизму» (`voprosy-i-otvety.md`).
    - **Структурные данные:** `src/content/nikayas/nikayas.json` (5 Никай), `src/content/site/updates.json` (5 свежих обновлений 2026 года с `site-news.htm`), `src/content/site/blessings.json` (благословения Дост. Бхиккху Бодхи 2010 и Др. Паллеканде Ратанасары Анунаикатхеры 2013).
  - Через субагент `image-generator` созданы и через `ffmpeg` оптимизированы в WebP 3 книжно-гравюрные иллюстрации в `src/assets/illustrations/`: `bodhi-branch.webp` (49.8 КБ), `dhammacakka-ornament.webp` (22.2 КБ), `palm-leaf-manuscript.webp` (65.0 КБ).
- **Verification run:**
  - Аудит целостности сносок и URL: 5 сутт, 35 сносок, `missingInFm=0`, `unusedInBody=0`; все `originalUrl` указывают на проверенные страницы `https://theravada.ru/`.
  - Проверка оптимизации гравюр: все 3 WebP-файла в `src/assets/illustrations/` проверены визуально и весят 22.2–65.0 КБ.
  - `powershell -ExecutionPolicy Bypass -File .\init.ps1`: exit code `0` (`pnpm astro check`: `0 errors, 0 warnings, 0 hints`; `pnpm build`: чистая сборка `dist/`; `4/12 passing`).
- **Evidence recorded:** в `feature_list.json` фича `F-03` переведена в `"passing"` с зафиксированным `evidence`.
- **Commits:** `feat(F-03): add real theravada.ru Astro Content Collections and editorial engraving illustrations` (ветка `main`).
- **Known risks:** Оригинальный сервер `theravada.ru` ограничивает частые параллельные подключения — для скрипта миграции в `F-11` использовать одиночное keep-alive соединение с паузами и очисткой незакрытых Dreamweaver-тегов `<font>`.
- **Next best action:** В следующей сессии запустить `.\init.ps1`, перевести `F-04` в `"in_progress"` и реализовать единую адаптивную шапку, подвал, мобильный drawer, переключатель тем и мгновенный клиентский поиск по суттам и статьям в нативном `<dialog>` (`Ctrl+K` / кнопка).

---

## Session Record — Session 4 (2026-12-07)
- **Goal:** Выполнить фичу `F-04` — реализовать единую адаптивную шапку, подвал, мобильный drawer, переключатель тем и мгновенный клиентский поиск по суттам, статьям и Никаям в нативном `<dialog>`.
- **Completed:**
  - Изучены актуальные рекомендации `modern-web-guidance` по нативным `<dialog>` (`closedby="any"` + fallback для Safari, `overscroll-behavior: contain` на `dialog:modal` и `overflow: hidden; overscroll-behavior: contain` на `dialog::backdrop` без блокировки root overflow), а также правила `emil-design-eng` (мгновенное открытие/закрытие поиска без анимации для частых клавиатурных действий) и `mobile-native` (`100dvh`, `env(safe-area-inset-*)`, цели касания `>= 44px`, ввод `1rem`).
  - Созданы хелперы `src/lib/urls.ts` (`withBase`, `isNavActive` с поддержкой `PUBLIC_BASE_PATH`), `src/lib/search-index.ts` (build-time UTF-8 индекс из коллекций `suttas`, `articles`, `nikayas` с нормализацией палийской диакритики и `ё -> е`), `src/scripts/dialog-utils.ts`, `src/scripts/search.ts`, `src/scripts/navigation.ts` и доработан `src/scripts/theme.ts` (синхронизация всех `[data-theme-status]`).
  - Созданы компоненты `src/components/ThemeSwitcher.astro`, `src/components/Header.astro` (шапка + мобильный `<dialog id="mobile-nav-dialog">`), `src/components/Footer.astro` (карта прототипа, 5 Никай и внешние ссылки на `theravada.ru` и `forum.theravada.ru`) и `src/components/SearchDialog.astro` (`<dialog id="site-search-dialog">`, фильтры типов, подсветка `<mark>`, пустое состояние с подсказками) и интегрированы в `src/layouts/BaseLayout.astro`.
- **Verification run:**
  - Статические проверки: `impeccable detect --json src/components src/layouts src/styles src/pages/index.astro` -> `[]` (`0` замечаний); `0` зашитых цветовых литералов в CSS вне `:root`.
  - Проверка в браузере (`browser`-субагент, `http://127.0.0.1:4321/`, `1440×900` и `390×844`): `0` ошибок консоли, `0` горизонтального скролла; открытие поиска по кнопке и `Ctrl+K`, фильтрация по реальным запросам (`"метта"` -> Снп 1.8, `"dhammacakka"` -> СН 56.11, `"прибежище"` -> статья, пустое состояние -> подсказка `"Калама"` -> АН 3.65, вкладки `5/3/5/13`), навигация `ArrowDown` / `Tab` / `Esc` с возвратом фокуса на триггер, мобильный drawer на `390px` (`>= 44×44px`, `aria-expanded`, смена темы на `Ночь`, закрытие по `Esc` с возвратом фокуса и переход drawer → поиск).
  - `powershell -ExecutionPolicy Bypass -File .\init.ps1`: exit code `0` (`pnpm astro check` — `15 files: 0 errors, 0 warnings, 0 hints`; `pnpm build` — чистая сборка `dist/`; `5/12 passing`).
- **Evidence recorded:** в `feature_list.json` фича `F-04` переведена в `"passing"` с зафиксированным `evidence`.
- **Commits:** `feat(F-04): add shared header, footer, mobile drawer, theme switcher, and native search dialog` (ветка `main`).
- **Known risks:** Внутренние маршруты `/canon`, `/canon/[slug]`, `/start`, `/articles/[slug]` ещё не созданы и реализуются на следующих этапах `F-06`–`F-08`; нативные свойства `closedby` и `overscroll-behavior` на нескроллящемся `::backdrop` имеют Safari-fallback / progressive enhancement и потребуют финальной проверки на реальном телефоне после деплоя.
- **Next best action:** В следующей сессии запустить `.\init.ps1`, перевести `F-05` в `"in_progress"` и сверстать полноценную Главную страницу (`/`) в спокойном режиме `Persuade` с гравюрной виньеткой `bodhi-branch.webp`, быстрым стартом для новичков, навигатором по 5 Никаям, свежими обновлениями 2026 года и благословениями Учителей.

---

## Session Record — Session 5 (2026-12-07)
- **Goal:** Выполнить фичу `F-05` — сверстать Главную страницу (`/`) в спокойном книжном режиме `Persuade` с реальными данными всех 5 коллекций и гравюрной виньеткой ветви дерева Бодхи.
- **Completed:**
  - Установлена прямая зависимость `sharp@0.35.6` (`package.json`, `pnpm-lock.yaml`) для встроенной оптимизации изображений Astro `<Image />` в строгой изоляции `pnpm`.
  - Сверстана полноценная Главная страница [src/pages/index.astro](src/pages/index.astro) из 5 композиционно различных книжных секций без декоративных «бровей» и выдуманных метрик:
    1. Асимметричный титульный разворот (hero) с рабочими действиями («Открыть Палийский канон», «С чего начать», «Поиск по текстам» `[data-search-open]`) и гравюрой `bodhi-branch.webp` (`fetchpriority="high"`, `loading="eager"`, `480w/10КБ`, `720w/22КБ`, `960w/44КБ`) с бесшовным блендингом (`multiply` в День/Сепия и инверсия + `screen` в Ночи без видимого прямоугольного контура).
    2. Блок ориентации: тональный гид «Впервые в Тхераваде» (3 реальные статьи по порядку) и книжный реестр «Сутты для чтения» (5 реальных сутт по всем Никаям).
    3. Навигатор «Пять Никай Сутта-Питаки» (`ДН`, `МН`, `СН`, `АН`, `КН`) с переходами в `/canon?nikaya=...` и ссылкой на оригинальный индекс `theravada.ru/Teaching/canon.htm`.
    4. Хроника «Новые книги и обновления» (5 реальных записей 2026 года из `updates.json`).
    5. Блок «Благословения Учителей» (Дост. Бхиккху Бодхи 2010 и Др. Паллеканде Ратанасара Анунаикатхера 2013 из `blessings.json`).
  - По итогам визуальной инспекции первого скриншота добавлен `a` (и `span, summary, details`) в `box-sizing: border-box` в `src/styles/reset.css` (высота кнопок-ссылок в hero выровнена ровно до `44px`) и откалиброван фильтр гравюры `bodhi-branch.webp` для полного исчезновения фонового прямоугольника в День/Сепия/Ночь.
- **Verification run:**
  - Аудит ссылок в `dist/index.html`: `57` тегов `<a>` (`23` уникальных `href`), `0` заглушек `#` — все ссылки ведут строго на канонические маршруты прототипа или проверенные внешние URL `theravada.ru` / `forum.theravada.ru`.
  - `impeccable detect --json src/pages/index.astro src/styles/reset.css` -> `[]` (`0` замечаний); `0` зашитых CSS-цветов вне `:root`.
  - Проверка в браузере (`browser`-субагент, `http://127.0.0.1:4321/`, `1440×900` и `390×844`, День и Ночь): `0` ошибок консоли, `0` горизонтального скролла, полная читаемость первого экрана, бесшовная гравюра без краёв прямоугольника в День и Ночь, все 3 кнопки hero ровно `44px` на одной базовой линии, рабочее открытие поиска по кнопке в hero.
  - `powershell -ExecutionPolicy Bypass -File .\init.ps1`: exit code `0` (`pnpm astro check`: `15 files: 0 errors, 0 warnings, 0 hints`; `pnpm build`: чистая сборка с оптимизацией 3 WebP-вариантов; `6/12 passing`).
- **Evidence recorded:** в `feature_list.json` фича `F-05` переведена в `"passing"` с зафиксированным `evidence`.
- **Commits:** `feat(F-05): build editorial Home page with Bodhi engraving and real theravada.ru collections` (ветка `main`).
- **Known risks:** Внутренние маршруты `/canon`, `/canon/[slug]`, `/start` и `/articles/[slug]`, на которые ссылается Главная, будут созданы в `F-06`–`F-08` (сейчас отдают 404 — это ожидаемо по однофичевому правилу харнесса).
- **Next best action:** В следующей сессии запустить `.\init.ps1`, перевести `F-06` в `"in_progress"` и реализовать страницу Каталога Палийского канона (`/canon`, режим `Operate`) с вкладками 5 Никай, поддержкой `?nikaya=...`, тематическим рубрикатором, живой фильтрацией, пустым состоянием и гравюрой `dhammacakka-ornament.webp`.

---

## Session Record — Session 6 (2026-12-07)
- **Goal:** Выполнить фичу `F-06` — реализовать страницу Каталога Палийского канона (`/canon`) в режиме `Operate` с переключением 5 Никай, тематическим рубрикатором, живой фильтрацией, пустым состоянием и нулевым CLS.
- **Completed:**
  - Изучены рекомендации `impeccable` (`mode-operate.md`) и `modern-web-guidance` (`tabs` — однострочная прокручиваемая панель вкладок без переноса строк, неизменные размеры вкладок при переключении, border-подчёркивание для `forced-colors`).
  - Реализованы [src/pages/canon/index.astro](src/pages/canon/index.astro) и [src/scripts/canon-catalog.ts](src/scripts/canon-catalog.ts):
    - Однострочный `role="tablist"` по всем 5 Никаям (`Все`, `ДН`, `МН`, `СН`, `АН`, `КН`) с roving `tabindex`, навигацией `ArrowLeft`/`ArrowRight`/`Home`/`End`, синхронизацией URL (`?nikaya=...&theme=...&q=...`) и контекстной полосой выбранной Никаи со ссылкой на оригинальный раздел `theravada.ru`.
    - Левая рабочая панель с мгновенным текстовым фильтром (нормализация `ё -> е` и палийской диакритики) и динамическим тематическим рубрикатором с табличными счётчиками.
    - Реестр сутт с кодом, русским и полным палийским названием на отдельной строке (без обрыва составных палийских слов на 390px), временем чтения, числом сносок, переводчиком и чистым пустым состоянием с подсказками и сбросом.
    - Гравюрный медальон `dhammacakka-ornament.webp` через Astro `<Image />` (`1–2 КБ` WebP), откалиброванный круговой радиальной маской и `multiply`/`screen` для полного исчезновения квадратной рамки в День, Сепия и Ночь.
- **Verification run:**
  - `impeccable detect --json src/pages/canon/index.astro` -> `[]` (`0` замечаний); `0` зашитых CSS-цветов вне `:root`.
  - Проверка в браузере (`browser`-субагент, `http://127.0.0.1:4321/canon`, `1440×900` и `390×844`, День и Ночь): `0` ошибок консоли, `0px` горизонтального скролла, `0px` изменения ширины всех 6 вкладок при переключении (`CLS = 0`), прямой вход `?nikaya=kn` -> Снп 1.8, `ArrowRight` -> АН 3.65, комбинированная фильтрация (`Нравственность` -> 3 + `МН` -> 1), ввод `"dhammacakka"` -> СН 56.11, пустое состояние + подсказка `"Метта"` -> Снп 1.8, однострочные мобильные вкладки на 390px (`height=48px`), цельные палийские заголовки без переполнения и бесшовный медальон Дхаммачакки в День и Ночь.
  - `powershell -ExecutionPolicy Bypass -File .\init.ps1`: exit code `0` (`pnpm astro check`: `17 files: 0 errors, 0 warnings, 0 hints`; `pnpm build`: `2 page(s) built`; `7/12 passing`).
- **Evidence recorded:** в `feature_list.json` фича `F-06` переведена в `"passing"` с зафиксированным `evidence`.
- **Commits:** `feat(F-06): add Operate-mode Pali Canon catalog (/canon) with Nikaya tabs, themes, and live filtering` (ветка `main`).
- **Known risks:** Ссылки `/canon/[slug]` из каталога ведут на маршруты читалки сутт, которые создаются на следующем этапе `F-07`.
- **Next best action:** В следующей сессии запустить `.\init.ps1`, перевести `F-07` в `"in_progress"` и реализовать Читалку сутты (`src/pages/canon/[slug].astro`, режим `Read`): книжная колонка `62ch`, панель чтения (размер шрифта, интерлиньяж, День/Сепия/Ночь с сохранением настроек), интерактивные Popover-сноски с безопасным позиционированием на 390px, оглавление, ссылка на оригинал `theravada.ru` и чистая версия для печати (`@media print`).

---

## Session Record — Session 7 (2026-12-07)
- **Goal:** Выполнить фичу `F-07` — реализовать Читалку сутты (`/canon/[slug]`) в режиме `Read` с книжной мерой `60–68ch`, панелью настроек чтения, нативными Popover-сносками, оглавлением, ссылкой на оригинал `theravada.ru` и чистой печатью (`@media print`).
- **Completed:**
  - Изучены гайды `modern-web-guidance` (`viewport-aware-dropdowns`, `defer-rendering-heavy-content`, `toolbar`) и правила режима `Read` (`impeccable`).
  - Реализованы [src/pages/canon/[slug].astro](src/pages/canon/[slug].astro) (генерация всех 5 сутт в каноническом порядке Никай `ДН -> МН -> СН -> АН -> КН`), [src/scripts/reader.ts](src/scripts/reader.ts) и [src/env.d.ts](src/env.d.ts) (строгая типизация `focusgroup`):
    - Книжная колонка `62ch` (`647.27px` в `Literata Variable`), хлебные крошки, библиографический колофон с прямой ссылкой на оригинал `theravada.ru`, тематические теги и контрастная подача стихов-гатх на `Снп 1.8`.
    - Доступная панель чтения (`role="toolbar"`, `focusgroup="toolbar wrap"` + roving-tabindex fallback) с масштабом шрифта (`90%–130%`), интерлиньяжем (`Обычный`/`Просторный`), темой (`День`/`Сепия`/`Ночь`) и кнопкой печати; восстановление `theravada-reader-prefs` вынесено в inline-скрипт `<head>` [src/layouts/BaseLayout.astro](src/layouts/BaseLayout.astro) (без FOUC/CLS).
    - Прогрессивное улучшение сносок `sup a[href^="#fn-"]` -> `<button class="fn-ref">` с единым нативным `<aside id="footnote-popover" popover="auto">`, viewport-clamped позиционированием (симметричные отступы `12px` на `390px` с учётом `clientWidth`), скроллом для длинных примечаний (`Снп 1.8` #20), возвратом фокуса по `Esc` и обратными ссылками `↩ К тексту`.
    - Мобильное `<details>` и десктопное `sticky` оглавление (`IntersectionObserver`), `content-visibility: auto` + `contain-intrinsic-size` на секциях ниже первого экрана (сброс в `visible` при печати) и базовые правила `@media print` в [src/styles/reset.css](src/styles/reset.css).
  - Исправлены 5 разорванных переносом строки подзаголовков `##` в [src/content/suttas/sn-56-11-dhammacakkappavattana.md](src/content/suttas/sn-56-11-dhammacakkappavattana.md) (без изменения текста оригинала), чтобы оглавление `СН 56.11` строилось чисто.
- **Verification run:**
  - `impeccable detect --json src/pages/canon/[slug].astro src/styles/reset.css src/layouts/BaseLayout.astro` -> `[]` (`0` замечаний); `0` зашитых CSS-цветов вне `:root`.
  - Проверка в браузере (`browser`-субагент, `http://127.0.0.1:4321`, `1440×900` и `390×844` на `snp-1-8-metta` и `sn-56-11-dhammacakkappavattana`): `0` ошибок консоли, `0px` горизонтального скролла, ширина `#sutta-text` `647.27px` (на обеих суттах), все `27` сносок на `Снп 1.8` улучшены в `.fn-ref`, поповеры `#fnref-1`/`#fnref-20`/`#fnref-27` строго в пределах экрана (`390px`: `left=12px`, `right=363px` при `clientWidth=375px`), `Esc` закрывает поповер и возвращает фокус, клавиатурная навигация `ArrowRight` по тулбару, сохранение `120%` / `Просторный` / `Ночь` после перезагрузки, переключение мобильного `<details>` оглавления, наличие всех `@media print` правил в собранных CSS-бандлах.
  - `powershell -ExecutionPolicy Bypass -File .\init.ps1`: exit code `0` (`pnpm astro check`: `20 files: 0 errors, 0 warnings, 0 hints`; `pnpm build`: `7 page(s) built`; `8/12 passing`).
- **Evidence recorded:** в `feature_list.json` фича `F-07` переведена в `"passing"` с зафиксированным `evidence`.
- **Commits:** `feat(F-07): build Read-mode sutta reader (/canon/[slug]) with Popover footnotes and reader toolbar` (ветка `main`).
- **Known risks:** Встроенный webview-браузер субагента не поддерживает `page.emulateMedia({ media: 'print' })`, поэтому `@media print` верифицирован по собранным CSS-бандлам и DOM-селекторам; живой предпросмотр печати стоит дополнительно открыть при финальной приёмке `F-10`. Внутренние маршруты `/start` и `/articles/[slug]` создаются в следующей фиче `F-08`.
- **Next best action:** В следующей сессии запустить `.\init.ps1`, перевести `F-08` в `"in_progress"` и реализовать страницу «С чего начать» (`/start`) и шаблон статей/FAQ (`/articles/[slug]`, режим `Read`) с гравюрой `palm-leaf-manuscript.webp`, нативным `<details>/<summary>` для FAQ, оглавлением и переходами к рекомендованным суттам.

---

## Session Record — Session 8 (2026-12-07)
- **Goal:** Выполнить фичу `F-08` — реализовать страницу «С чего начать» (`/start`) и шаблон статьи/FAQ (`/articles/[slug]`) в режиме `Read` с гравюрой пальмовой рукописи, нативным `<details>/<summary>` для FAQ, оглавлением и переходами в читалку сутт.
- **Completed:**
  - Изучен гайд `modern-web-guidance` `accordion` (не-эксклюзивные `<details>`, без заголовков внутри `<summary>`, маркер раскрытия перед текстом, кнопка «Раскрыть все / Свернуть все» с capture-синхронизацией по `toggle`).
  - Созданы переиспользуемый компонент [src/components/ArticleView.astro](src/components/ArticleView.astro), скрипт [src/scripts/article.ts](src/scripts/article.ts) и маршруты [src/pages/start.astro](src/pages/start.astro) и [src/pages/articles/[slug].astro](src/pages/articles/[slug].astro) (рендерят `/start` и все 3 реальные статьи `s-chego-nachat`, `o-buddizme-theravady`, `voprosy-i-otvety`):
    - Бесшовная гравюра `palm-leaf-manuscript.webp` через Astro `<Image />` (`7–56 КБ` WebP, `fetchpriority="high"`) с откалиброванным `multiply`/`screen` + эллиптической радиальной маской без прямоугольного контура в День, Сепия и Ночь.
    - Книжная колонка `62ch` (`647.27px`), мобильное `<details>` и десктопное `sticky` оглавление (`IntersectionObserver`), нативный FAQ-аккордеон (`4` вопроса на `/start` и `3` на `/articles/voprosy-i-otvety`) с мгновенным раскрытием без обрезки, реестр «Сутты для первого чтения» с переходами в `/canon/[slug]`, перелинковка вводных материалов и ссылки на оригиналы `theravada.ru`.
  - По итогам первой визуальной инспекции в браузере усилено растворение краёв гравюры `palm-leaf-manuscript.webp` в теме День (эллиптическая маска + white-point) и убран `overflow: clip` на `::details-content`, чтобы ответы FAQ мгновенно раскрывались полностью без единого кадра обрезки.
- **Verification run:**
  - `impeccable detect --json src/components/ArticleView.astro src/pages/start.astro src/pages/articles/[slug].astro` -> `[]` (`0` замечаний); `0` зашитых CSS-цветов вне `:root`.
  - Проверка в браузере (`browser`-субагент, `http://127.0.0.1:4321`, `1440×900` и `390×844` на `/start`, `/articles/o-buddizme-theravady`, `/articles/voprosy-i-otvety`): `HTTP 200`, `0` ошибок консоли, `0px` горизонтального скролла, бесшовная гравюра в День и Ночь, `#article-text` `647.27px` рядом с `17`-пунктным оглавлением, не-эксклюзивное раскрытие 4 FAQ + «Раскрыть все / Свернуть все» + полное не обрезанное отображение ответа на `390px`, живой переход из `#related-suttas` (`СН 56.11`) в `/canon/sn-56-11-dhammacakkappavattana`, работа 3 FAQ на `/articles/voprosy-i-otvety` и мобильного `<details>` оглавления.
  - `powershell -ExecutionPolicy Bypass -File .\init.ps1`: exit code `0` (`pnpm astro check`: `24 files: 0 errors, 0 warnings, 0 hints`; `pnpm build`: `11 page(s) built`; `9/12 passing`).
- **Evidence recorded:** в `feature_list.json` фича `F-08` переведена в `"passing"` с зафиксированным `evidence`.
- **Commits:** `feat(F-08): build Getting Started (/start) and Articles/FAQ (/articles/[slug]) with native details accordion` (ветка `main`).
- **Known risks:** Все 4 целевых шаблона (Главная, Каталог, Читалка, Статьи/FAQ) и все 11 статических страниц теперь построены и связаны без 404; далее требуется формальный стресс-тест `break-ui` (включая `320px`) и SEO/GEO-обвязка (`F-09`).
- **Next best action:** В следующей сессии запустить `.\init.ps1`, перевести `F-09` в `"in_progress"`, прогнать чек-лист `break-ui` (длинные палийские названия, 27 сносок, пустой поиск, `320–390px`) и добавить полную SEO/GEO-обвязку (`seo-geo-pro`): OpenGraph + canonical URLs, JSON-LD (`Article`/`Book`/`BreadcrumbList`/`FAQPage`), `sitemap.xml`, `robots.txt` и карту 301-редиректов legacy `.htm` для Vercel (`vercel.json`) и Apache (`.htaccess`).

---

## Session Record — Session 9 (2026-12-07)
- **Goal:** Выполнить фичу `F-09` — провести стресс-тест `break-ui` на экстремальной ширине `320–390px` и граничных данных, устранить найденные сбои и внедрить полную SEO/GEO-обвязку с картой 301-редиректов legacy `.htm`.
- **Completed:**
  - Прогнан боевой стресс-тест `break-ui` в браузере на `320×667` across all 4 templates (`/`, `/canon`, `/canon/mn-61-ambalatthika-rahulovada` с масштабом `130%`, `/canon/snp-1-8-metta` с `27` сносками, `/canon/dn-31-sigalavada` с `0` сносок и `15` разделами, `/start`, `#site-search-dialog`, `#mobile-nav-dialog`). Найдены и устранены все 5 граничных проблем:
    1. [src/components/Header.astro](src/components/Header.astro): ниже `24rem` кнопка меню стала квадратной `44×44px` (устранён глобальный overflow `+33px` на `320px`; правый край теперь `294.73px <= 305px`, `0px` горизонтального скролла) + добавлен `flex-shrink: 0` и увеличенный вертикальный padding на `.drawer-search-trigger`.
    2. [src/components/SearchDialog.astro](src/components/SearchDialog.astro): ниже `34rem` кнопки «Очистить» и «Закрыть» стали компактными иконками `×` (поле ввода на `320px` выросло с `14.84px` до `132–176px`), добавлен `overflow-wrap: anywhere` на `.search-empty-title`, `.search-result-title` и `.search-result-pali`.
    3. [src/pages/canon/[slug].astro](src/pages/canon/[slug].astro) & [src/components/ThemeSwitcher.astro](src/components/ThemeSwitcher.astro): скрыты вертикальные разделители `.toolbar-sep` ниже `52rem` (все 4 группы тулбара выровнены строго по `x=25px`) и уменьшен padding компактного переключателя тем ниже `24rem` (`226.23px` внутри `273px`).
    4. [src/styles/reset.css](src/styles/reset.css): убран дублирующий нативный `::-webkit-search-cancel-button` рядом с нашими доступными кнопками очистки.
  - Внедрена полная SEO/GEO-обвязка (`seo-geo-pro`):
    - [src/lib/seo.ts](src/lib/seo.ts) и [src/layouts/BaseLayout.astro](src/layouts/BaseLayout.astro): `canonical`, OpenGraph (`og:title/description/url/image/type/locale/site_name`), Twitter Cards и типизированный JSON-LD (`WebSite`, `Book`, `Article`, `BreadcrumbList`, `FAQPage`) на всех 11 страницах (с дедупликацией canonical `/start` для `/articles/s-chego-nachat`).
    - [public/og-cover.png](public/og-cover.png): сгенерирована книжная OG-обложка `1200×630` (`51 КБ`) через `sharp` с гравюрой дерева Бодхи.
    - [src/pages/sitemap.xml.ts](src/pages/sitemap.xml.ts) (`10` канонических URL), [src/pages/robots.txt.ts](src/pages/robots.txt.ts) (`Yandex` + AI-краулеры + `Sitemap`), [src/pages/llms.txt.ts](src/pages/llms.txt.ts) (GEO-индекс библиотеки `4 163` символа).
    - [vercel.json](vercel.json) и [public/.htaccess](public/.htaccess): полная карта `16` постоянных 301-редиректов всех legacy `.htm` маршрутов прототипа (индексы, 5 Никай, 5 сутт, 3 статьи).
- **Verification run:**
  - Детерминированный аудит `dist/`: `11/11` HTML-страниц содержат ровно `1` `<h1>`, `canonical`, OG/Twitter-теги и валидный JSON-LD; `dist/sitemap.xml` (`10` URL), `dist/robots.txt` (`Sitemap` + AI-боты), `dist/llms.txt` (`4 163` симв.), `dist/.htaccess` (`16` правил 301) и `vercel.json` (`16` редиректов 301) прошли валидацию.
  - `impeccable detect --json` -> `[]` (`0` замечаний).
  - Повторная браузерная проверка на `320×667` (`http://127.0.0.1:4321`): все 5 фиксов `break-ui` подтверждены **PASS** (`0px` горизонтального скролла на шапке и страницах, поле поиска `132–176px`, ровная панель чтения `x=25px`, один крестик очистки в `/canon`).
  - `powershell -ExecutionPolicy Bypass -File .\init.ps1`: exit code `0` (`pnpm astro check`: `28 files: 0 errors, 0 warnings, 0 hints`; `pnpm build`: `11 page(s) built` + `sitemap.xml`/`robots.txt`/`llms.txt`; `10/12 passing`).
- **Evidence recorded:** в `feature_list.json` фича `F-09` переведена в `"passing"` с зафиксированным `evidence`.
- **Commits:** `feat(F-09): fix 320px break-ui edge cases and add OpenGraph, JSON-LD, sitemap, robots, llms.txt, and 301 maps` (ветка `main`).
- **Known risks:** В следующей фиче `F-10` необходимо пройти полную сквозную приёмку всех 4 шаблонов на `1440 / 768 / 390px` во всех 3 темах (День/Сепия/Ночь), аудит `a11y`/`LCP` и заполнить `docs/harness/evaluator-rubric.md` с вердиктом `Accept`.
- **Next best action:** В следующей сессии запустить `.\init.ps1`, перевести `F-10` в `"in_progress"`, выполнить сквозную приёмку (`impeccable critique/audit/polish` + `browser` скриншоты на `1440`/`768`/`390px` × 3 темы + `a11y-debugging` + `debug-optimize-lcp`) и заполнить итоговую оценку в `docs/harness/evaluator-rubric.md`.

---

## Session Record — Session 10 (2026-12-07)
- **Goal:** Выполнить фичу `F-10` — провести полную сквозную приёмку всех 4 шаблонов на `1440 / 768 / 390px` во всех 3 темах (`День`, `Сепия`, `Ночь`), проверить `a11y` и `LCP`, устранить выявленные при критике шероховатости и заполнить `docs/harness/evaluator-rubric.md` с вердиктом `Accept`.
- **Completed:**
  - Проведён полный статический аудит `src/` и всех 11 HTML-страниц `dist/`:
    - `impeccable detect --json src` -> `[]` (`0` замечаний по всей кодовой базе).
    - `0` битых внутренних ссылок/изображений, `0` проблем с landmarks (`header`/`main#main-content`/`footer`/`.skip-link`), `0` пропусков уровней заголовков.
    - Подтверждена контрастность WCAG AA+ всех 3 тем (`День`: `15.34:1` / `>= 5.34:1` / границы `3.66:1`; `Сепия`: `12.62:1` / `>= 5.05:1` / границы `4.15:1`; `Ночь`: `14.16:1` / `>= 5.92:1` / границы `3.72:1`).
    - Проверена производительность и LCP: весь клиентский JS проекта весит `17.6 КБ` несжатым (`9.8 КБ` общий + `7.8 КБ` читалка), все LCP-гравюры отдаются адаптивным WebP с `fetchpriority="high"` и `loading="eager"`.
  - Прогнана полная браузерная матрица `12/12` (`1440×900`, `768×1024`, `390×844` × `День`, `Сепия`, `Ночь` на `/`, `/canon`, `/canon/[slug]`, `/start`): `HTTP 200`, `0` ошибок консоли и сети, `0px` горизонтального переполнения, рабочий `.skip-link` на первый `Tab`.
  - Внесены и перепроверены 3 полировочных штриха (`impeccable polish`):
    1. [src/pages/index.astro](src/pages/index.astro): добавлена мягкая эллиптическая маска и white-point для `bodhi-branch.webp` — полностью исчезло слабейшее тоновое отличие прямоугольника в Сепии на `1440px`.
    2. [src/scripts/reader.ts](src/scripts/reader.ts): динамический расчёт `maxBlockSize` тела поповера с учётом `topSafe = 72px` — поповер `#fnref-1` на `390×844` больше не перекрывает ни триггер сноски (`overlapsTrigger: false`), ни липкую шапку (`top = 435 >= 72`).
    3. [src/styles/typography.css](src/styles/typography.css): добавлен `hyphens: auto` на `h1` для мягкого переноса длинных русских названий сутт на `390px`.
  - Заполнена честная итоговая оценка в [docs/harness/evaluator-rubric.md](docs/harness/evaluator-rubric.md): **11 / 12** (`0` оценок `0`, вердикт **`Accept`**; `Handoff Readiness` оценён в `1/2` до завершения финальной `F-11`).
- **Verification run:**
  - Повторная проверка полировки в браузере (`http://127.0.0.1:4321`): `bodhi-branch.webp` бесшовна в Сепии (`1440×900`), поповер `#fnref-1` на `390×844` не перекрывает кнопку и шапку (`overlapsTrigger: false`, `headerClear: true`, `insideViewport: true`).
  - `impeccable detect --json src` -> `[]`.
  - `powershell -ExecutionPolicy Bypass -File .\init.ps1`: exit code `0` (`pnpm astro check`: `28 files: 0 errors, 0 warnings, 0 hints`; `pnpm build`: `11 page(s) built`; `11/12 passing`).
- **Evidence recorded:** в `feature_list.json` фича `F-10` переведена в `"passing"` с зафиксированным `evidence`.
- **Commits:** `feat(F-10): complete 1440/768/390 x 3-theme QA pass, polish fixes, and Accept verdict in evaluator rubric` (ветка `main`).
- **Known risks:** Осталась финальная фича `F-11`: рабочий прототип-скрипт миграции `scripts/migrate-sample.mjs`, GitHub Pages workflow (`.github/workflows/deploy-pages.yml`), живой деплой на Vercel + резервное зеркало и финализация письма владельцам `docs/owner-pitch.md` с живыми URL.
- **Next best action:** В следующей сессии запустить `.\init.ps1`, перевести `F-11` в `"in_progress"`, написать и проверить на реальной странице `theravada.ru` прототип-скрипт миграции `scripts/migrate-sample.mjs`, создать `.github/workflows/deploy-pages.yml`, выполнить деплой (или подготовить/проверить живые URL Vercel + GitHub Pages по HTTP 200) и финализировать `docs/owner-pitch.md` и пакет передачи владельцам.

---

## Session Record — Session 11 (2026-12-07)
- **Goal:** Выполнить финальную фичу `F-11` — написать и проверить прототип-скрипт миграции `windows-1251 -> Astro`, поднять живое демо на Vercel и резервное зеркало на GitHub Pages, проверить HTTP 200 и 301-редиректы, и финализировать пакет передачи владельцам.
- **Completed:**
  - Создан и проверен вживую скрипт миграции [scripts/migrate-sample.mjs](scripts/migrate-sample.mjs) (ноль внешних зависимостей, `TextDecoder('windows-1251')`, одиночный keep-alive сокет с ретраями, очистка незакрытых `<font>`/`<span>`, извлечение абзаца с буквицей и `<div class=a>`, сносок `<a name="linkN">` и правил 301-редиректов для Vercel и Apache).
  - Добавлен CI/CD workflow [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) (сборка с `SITE_URL` и `PUBLIC_BASE_PATH`) и памятка редактора [docs/editor-guide.md](docs/editor-guide.md).
  - Создан публичный репозиторий `https://github.com/circlealgorythm/theravada-redesign`, включён GitHub Pages (зеркало `https://circlealgorythm.github.io/theravada-redesign/`) и выполнен продакшн-деплой на Vercel (`https://theravada-redesign.vercel.app/`).
  - Финализированы [docs/owner-pitch.md](docs/owner-pitch.md) (вписаны обе живые ссылки и ссылка на репозиторий) и [docs/harness/evaluator-rubric.md](docs/harness/evaluator-rubric.md) (**12 / 12**, **`Accept`**).
- **Verification run:**
  - Живой тест `node scripts/migrate-sample.mjs --url https://theravada.ru/Teaching/Canon/Suttanta/Texts/mn61-ambalatthika-rahulovada-sutta-sv.htm`: `31` абзац (`1 128` слов), `3/3` сноски (`missingInFrontmatter: []`), переводчик `SV`, источник и дата редакции `28.10.2020`.
  - Локальная проверка сборки с `PUBLIC_BASE_PATH="/theravada-redesign/"`: `dist/sitemap.xml` и `dist/robots.txt` корректно префиксированы.
  - Живая проверка HTTP на обоих доменах:
    - Vercel `https://theravada-redesign.vercel.app/`: `8/8` маршрутов `HTTP 200` (`/`, `/canon`, `/canon/snp-1-8-metta`, `/start`, `/articles/o-buddizme-theravady`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`) + `3/3` живых 301-редиректов legacy `.htm` (`/Teaching/canon.htm -> /canon`, `/Teaching/Canon/Suttanta/Texts/snp1_8-metta-sutta-sv.htm -> /canon/snp-1-8-metta`, `/Life/Vopros/buddhism_s_chego_nachat.htm -> /start`) + визуальная проверка в браузере (`0` ошибок).
    - GitHub Pages `https://circlealgorythm.github.io/theravada-redesign/`: `8/8` маршрутов `HTTP 200`.
  - `powershell -ExecutionPolicy Bypass -File .\init.ps1`: exit code `0` (`12/12 passing`, `in_progress=[none]`; `pnpm astro check`: `0 errors/warnings/hints`; `pnpm build`: `11 page(s) built`).
- **Evidence recorded:** в `feature_list.json` фича `F-11` переведена в `"passing"` (`12/12 passing`).
- **Commits:** `chore(F-11): add migration prototype script, GitHub Pages workflow, and editor guide` (`e311e36`) и финальный `feat(F-11): finalize live Vercel & GitHub Pages links, owner pitch, and 12/12 Accept rubric` (ветка `main`, запушено в `origin/main`).
- **Known risks:** Нет критических блокеров. После отправки письма владельцам `theravada.ru` и их обратной связи можно масштабировать `scripts/migrate-sample.mjs` на полный архив сутт.
- **Next best action:** Вписать своё имя/контакт в конце `docs/owner-pitch.md` и отправить письмо хранителям `theravada.ru` с двумя живыми ссылками.
