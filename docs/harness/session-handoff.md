# Session Handoff

## Currently Verified
- `F-00` (`passing`): Git (`main`), `.gitignore`, харнесс (`AGENTS.md`, `PRODUCT.md`, `feature_list.json`, `progress.md`, `init.ps1`, `init.sh`, `docs/harness/*`), спека и планы передачи.
- `F-01` (`passing`): каркас Astro SSG (`astro@^6.4.8`, `@astrojs/check@^0.9.12`, `typescript@^5.9.3`), `astro.config.mjs` (`output: 'static'`), `tsconfig.json` (strict), `vercel.json`, `pnpm-workspace.yaml`.
- `F-02` (`passing`): дизайн-система «Современная книжная классика» (`DESIGN.md`, `.impeccable/design.json`, `src/styles/{global,tokens,reset,typography}.css`, `Literata Variable` + `Source Sans 3 Variable`, `src/scripts/theme.ts`, `BaseLayout.astro`).
- `F-03` (`passing`): типизированные Astro 6 Content Collections (`src/content.config.ts`) на реальных UTF-8 текстах `https://theravada.ru/` — 5 полных сутт по всем 5 Никаям (`ДН 31`, `МН 61`, `СН 56.11`, `АН 3.65`, `Снп 1.8`) с 35 реальными сносками, 3 статьи, 5 Никай, 5 новостей 2026 года, 2 благословения Учителей + 3 WebP-гравюры в `src/assets/illustrations/`.
- `F-04` (`passing`): общая навигационная оболочка (`Header.astro`, `Footer.astro`, `ThemeSwitcher.astro`, `SearchDialog.astro`, `src/lib/{urls,search-index}.ts`, `src/scripts/{dialog-utils,search,navigation}.ts`, интеграция в `BaseLayout.astro`).
- `F-05` (`passing`): Главная страница (`src/pages/index.astro`, `sharp@0.35.6`) в спокойном режиме `Persuade` с бесшовной гравюрой `bodhi-branch.webp` и всеми 5 реальными коллекциями.
- `F-06` (`passing`): Каталог Палийского канона (`src/pages/canon/index.astro`, `src/scripts/canon-catalog.ts`) в режиме `Operate` — однострочные ARIA-вкладки 5 Никай (`CLS = 0`), URL-синхронизация (`?nikaya=...`), тематический рубрикатор, живая фильтрация, пустое состояние с подсказками и бесшовный медальон `dhammacakka-ornament.webp`.
- `F-07` (`passing`): Читалка сутты (`src/pages/canon/[slug].astro`, `src/scripts/reader.ts`, `src/env.d.ts`) в режиме `Read` — книжная мера `62ch` (`647.27px`), панель настроек чтения (`role="toolbar"`, масштаб `90–130%`, интерлиньяж, День/Сепия/Ночь с anti-FOUC сохранением в `localStorage` и `BaseLayout.astro`), интерактивные Popover-сноски (`popover="auto"`, симметричные отступы `12px` на `390px`, 27 сносок на `Снп 1.8`, возврат фокуса по `Esc`), мобильное `<details>` и десктопное `sticky` оглавление, `content-visibility: auto` ниже первого экрана, ссылки на оригинал `theravada.ru` и `@media print`.
- Проверки `.\init.ps1`, `pnpm astro check` (`20 files: 0 errors, 0 warnings, 0 hints`) и `pnpm build` (`7 page(s) built`) пройдены чисто.

## Changes This Session
- Выполнена фича `F-07`: реализована и верифицирована в браузере Читалка сутты (`/canon/[slug]`) для всех 5 реальных сутт Канона.

## Still Broken or Unverified
- Маршруты вводных статей (`/start` и `/articles/[slug]`) создаются в следующей фиче `F-08`.

## Next Best Action
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1`.
2. В `feature_list.json` перевести `F-08` в `"in_progress"`.
3. Реализовать страницу «С чего начать» (`src/pages/start.astro` из `s-chego-nachat`) и шаблон статьи/FAQ (`src/pages/articles/[slug].astro` для `o-buddizme-theravady`, `voprosy-i-otvety`, `s-chego-nachat`) в режиме `Read`: гравюра `palm-leaf-manuscript.webp` (бесшовный блендинг День/Сепия/Ночь), нативные `<details>/<summary>` для `faqItems`, оглавление, переходы в читалку к `relatedSuttas` (`/canon/[slug]`) и ссылки на оригинал `theravada.ru`.
4. **Не трогать** правила `AGENTS.md`, `PRODUCT.md` и критерии `verification` в `feature_list.json`.

## Commands
- Полная проверка харнесса, типов и сборки: `powershell -ExecutionPolicy Bypass -File .\init.ps1`
- Проверка типов Astro: `pnpm astro check`
- Локальный dev-сервер: `pnpm dev`
