# Session Handoff

## Currently Verified
- `F-00` (`passing`): Git (`main`), `.gitignore`, харнесс (`AGENTS.md`, `PRODUCT.md`, `feature_list.json`, `progress.md`, `init.ps1`, `init.sh`, `docs/harness/*`), спека и планы передачи.
- `F-01` (`passing`): каркас Astro SSG (`astro@^6.4.8`, `@astrojs/check@^0.9.12`, `typescript@^5.9.3`), `astro.config.mjs` (`output: 'static'`), `tsconfig.json` (strict), `vercel.json`, `pnpm-workspace.yaml`.
- `F-02` (`passing`): дизайн-система «Современная книжная классика» (`DESIGN.md`, `.impeccable/design.json`, `src/styles/{global,tokens,reset,typography}.css`, `Literata Variable` + `Source Sans 3 Variable`, `src/scripts/theme.ts`, `BaseLayout.astro`).
- `F-03` (`passing`): типизированные Astro 6 Content Collections (`src/content.config.ts`) на реальных UTF-8 текстах `https://theravada.ru/` — 5 полных сутт по всем 5 Никаям (`ДН 31`, `МН 61`, `СН 56.11`, `АН 3.65`, `Снп 1.8`) с 35 реальными сносками, 3 статьи, 5 Никай, 5 новостей 2026 года, 2 благословения Учителей + 3 WebP-гравюры в `src/assets/illustrations/`.
- `F-04` (`passing`): общая навигационная оболочка (`Header.astro`, `Footer.astro`, `ThemeSwitcher.astro`, `SearchDialog.astro`, `src/lib/{urls,search-index}.ts`, `src/scripts/{dialog-utils,search,navigation}.ts`, интеграция в `BaseLayout.astro`).
- `F-05` (`passing`): Главная страница (`src/pages/index.astro`, `sharp@0.35.6`) в спокойном режиме `Persuade` с бесшовной гравюрой `bodhi-branch.webp` и всеми 5 реальными коллекциями.
- `F-06` (`passing`): Каталог Палийского канона (`src/pages/canon/index.astro`, `src/scripts/canon-catalog.ts`) в режиме `Operate` — однострочные ARIA-вкладки 5 Никай (`CLS = 0`), URL-синхронизация (`?nikaya=...`), тематический рубрикатор, живая фильтрация, пустое состояние с подсказками и бесшовный медальон `dhammacakka-ornament.webp`.
- `F-07` (`passing`): Читалка сутты (`src/pages/canon/[slug].astro`, `src/scripts/reader.ts`, `src/env.d.ts`) в режиме `Read` — книжная мера `62ch` (`647.27px`), панель настроек чтения (`role="toolbar"`, масштаб `90–130%`, интерлиньяж, День/Сепия/Ночь с anti-FOUC сохранением), интерактивные Popover-сноски (`popover="auto"`, симметричные отступы `12px` на `390px`, 27 сносок на `Снп 1.8`, возврат фокуса по `Esc`), оглавление, `content-visibility: auto`, ссылки на оригинал `theravada.ru` и `@media print`.
- `F-08` (`passing`): Страница «С чего начать» (`/start`) и шаблон статей/FAQ (`/articles/[slug]`) через `src/components/ArticleView.astro`, `src/scripts/article.ts`, `src/pages/start.astro` и `src/pages/articles/[slug].astro` — все 3 реальные статьи, бесшовная гравюра `palm-leaf-manuscript.webp`, нативные не-эксклюзивные `<details>/<summary>` для FAQ с «Раскрыть все / Свернуть все», мобильное и десктопное оглавление и живые переходы в читалку сутт (`/canon/[slug]`).
- Проверки `.\init.ps1`, `pnpm astro check` (`24 files: 0 errors, 0 warnings, 0 hints`) и `pnpm build` (`11 page(s) built`) пройдены чисто.

## Changes This Session
- Выполнена фича `F-08`: реализованы и верифицированы в браузере `/start`, `/articles/o-buddizme-theravady`, `/articles/voprosy-i-otvety` и `/articles/s-chego-nachat`. Все 11 маршрутов прототипа работают без 404.

## Still Broken or Unverified
- Стресс-тест граничных случаев `break-ui` (включая ширину `320px`) и SEO/GEO-метаданные (OpenGraph, JSON-LD, `sitemap.xml`, `robots.txt`, карта 301-редиректов legacy `.htm`) планируются в следующей фиче `F-09`.

## Next Best Action
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1`.
2. В `feature_list.json` перевести `F-09` в `"in_progress"`.
3. Выполнить `F-09`: прочитать скиллы `break-ui` и `seo-geo-pro`, прогнать стресс-тест на каталоге, читалке, поиске и статьях (включая `320px`, длинные палийские названия, 27 сносок, пустой поиск), починить найденные граничные случаи, добавить OpenGraph + canonical URLs в `BaseLayout.astro`, валидный JSON-LD (`WebSite` / `Article` / `Book` / `BreadcrumbList` / `FAQPage`), `sitemap.xml`, `robots.txt` и полную карту 301-редиректов legacy `.htm` в `vercel.json` и Apache-шаблоне (`.htaccess`).
4. **Не трогать** правила `AGENTS.md`, `PRODUCT.md` и критерии `verification` в `feature_list.json`.

## Commands
- Полная проверка харнесса, типов и сборки: `powershell -ExecutionPolicy Bypass -File .\init.ps1`
- Проверка типов Astro: `pnpm astro check`
- Локальный dev-сервер: `pnpm dev`
