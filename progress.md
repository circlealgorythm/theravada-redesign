# Progress Log — Theravada.ru Redesign

## Current Verified State
- **Repository root directory:** `c:\Users\circlealgorythm\Documents\доки\Projects\Theravada_site`
- **Standard startup path:** `powershell -ExecutionPolicy Bypass -File .\init.ps1` (в bash: `./init.sh`)
- **Standard verification path:** `powershell -ExecutionPolicy Bypass -File .\init.ps1` (включает `pnpm install --frozen-lockfile`, `pnpm astro check` и `pnpm build`)
- **Highest priority unfinished feature:** `F-03` — Контент-коллекции реальных текстов theravada.ru и гравюрные иллюстрации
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
