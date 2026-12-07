# Session Handoff

## Currently Verified
- `F-00` (`passing`): Git (`main`), `.gitignore`, харнесс (`AGENTS.md`, `PRODUCT.md`, `feature_list.json`, `progress.md`, `init.ps1`, `init.sh`, `docs/harness/*`), спека и планы передачи.
- `F-01` (`passing`): каркас Astro SSG (`astro@^6.4.8`, `@astrojs/check@^0.9.12`, `typescript@^5.9.3`), `astro.config.mjs` (`output: 'static'`), `tsconfig.json` (strict), `vercel.json`, `pnpm-workspace.yaml`.
- `F-02` (`passing`): дизайн-система «Современная книжная классика» (`DESIGN.md`, `.impeccable/design.json`, `src/styles/{global,tokens,reset,typography}.css`, `Literata Variable` + `Source Sans 3 Variable`, `src/scripts/theme.ts`, `BaseLayout.astro`).
- `F-03` (`passing`): типизированные Astro 6 Content Collections (`src/content.config.ts`) на реальных UTF-8 текстах `https://theravada.ru/` — 5 полных сутт по всем 5 Никаям (`ДН 31`, `МН 61`, `СН 56.11`, `АН 3.65`, `Снп 1.8`) с 35 реальными сносками, 3 статьи, 5 Никай, 5 новостей 2026 года, 2 благословения Учителей + 3 WebP-гравюры в `src/assets/illustrations/`.
- `F-04` (`passing`): общая навигационная оболочка (`Header.astro`, `Footer.astro`, `ThemeSwitcher.astro`, `SearchDialog.astro`, `src/lib/{urls,search-index}.ts`, `src/scripts/{dialog-utils,search,navigation}.ts`, интеграция в `BaseLayout.astro`).
- `F-05` (`passing`): Главная страница (`src/pages/index.astro`, `sharp@0.35.6`) в спокойном режиме `Persuade` с бесшовной гравюрой `bodhi-branch.webp` и всеми 5 реальными коллекциями.
- `F-06` (`passing`): Каталог Палийского канона (`src/pages/canon/index.astro`, `src/scripts/canon-catalog.ts`) в режиме `Operate` — однострочные ARIA-вкладки 5 Никай (`CLS = 0`), URL-синхронизация (`?nikaya=...`), тематический рубрикатор, живая фильтрация, пустое состояние с подсказками и бесшовный медальон `dhammacakka-ornament.webp`.
- `F-07` (`passing`): Читалка сутты (`src/pages/canon/[slug].astro`, `src/scripts/reader.ts`, `src/env.d.ts`) в режиме `Read` — книжная мера `62ch` (`647.27px`), панель настроек чтения (`role="toolbar"`), интерактивные Popover-сноски (`popover="auto"`, 27 сносок на `Снп 1.8`, возврат фокуса по `Esc`), оглавление, `content-visibility: auto`, ссылки на оригинал `theravada.ru` и `@media print`.
- `F-08` (`passing`): Страница «С чего начать» (`/start`) и шаблон статей/FAQ (`/articles/[slug]`) через `ArticleView.astro` и `article.ts` — все 3 реальные статьи, бесшовная гравюра `palm-leaf-manuscript.webp`, не-эксклюзивные `<details>/<summary>` для FAQ и переходы в читалку сутт.
- `F-09` (`passing`): Стресс-тест `break-ui` на `320×667` + устранение всех 5 граничных сбоев (шапка, поиск, панель чтения, дублирующий крестик, drawer) и полная SEO/GEO-обвязка (`src/lib/seo.ts`, OpenGraph/Twitter/`canonical`, валидный JSON-LD `WebSite`/`Book`/`Article`/`BreadcrumbList`/`FAQPage` на всех 11 страницах, `public/og-cover.png` `1200×630`, `sitemap.xml`, `robots.txt`, `llms.txt`, и 16 301-редиректов legacy `.htm` в `vercel.json` и `public/.htaccess`).
- Проверки `.\init.ps1`, `pnpm astro check` (`28 files: 0 errors, 0 warnings, 0 hints`) и `pnpm build` (`11 page(s) built` + `sitemap.xml` + `robots.txt` + `llms.txt`) пройдены чисто.

## Changes This Session
- Выполнена фича `F-09`: закрыты все 5 граничных дефектов `break-ui` на `320×667` и внедрена полная SEO/GEO-инфраструктура с картой 301-редиректов.

## Still Broken or Unverified
- Сквозная приёмка всех 4 шаблонов на `1440 / 768 / 390px` × 3 темы (День/Сепия/Ночь), `a11y`/`LCP` и заполнение `docs/harness/evaluator-rubric.md` планируются в `F-10`.

## Next Best Action
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1`.
2. В `feature_list.json` перевести `F-10` в `"in_progress"`.
3. Выполнить `F-10`: провести сквозную приёмку (`impeccable` audit/critique/polish + `browser` скриншоты Главной, Каталога, Читалки и Статьи на `1440`/`768`/`390px` во всех 3 темах День/Сепия/Ночь + `a11y` и `LCP`/CLS/битые ссылки/картинки), при необходимости отполировать найденные шероховатости и заполнить `docs/harness/evaluator-rubric.md` с честным итогом `Accept`.
4. **Не трогать** правила `AGENTS.md`, `PRODUCT.md` и критерии `verification` в `feature_list.json`.

## Commands
- Полная проверка харнесса, типов и сборки: `powershell -ExecutionPolicy Bypass -File .\init.ps1`
- Проверка типов Astro: `pnpm astro check`
- Локальный dev-сервер: `pnpm dev`
