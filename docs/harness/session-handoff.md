# Session Handoff

## Currently Verified
- `F-00` (`passing`): Git (`main`), `.gitignore`, харнесс (`AGENTS.md`, `PRODUCT.md`, `feature_list.json`, `progress.md`, `init.ps1`, `init.sh`, `docs/harness/*`), спека и планы передачи.
- `F-01` (`passing`): каркас Astro SSG (`astro@^6.4.8`, `@astrojs/check@^0.9.12`, `typescript@^5.9.3`), `astro.config.mjs` (`output: 'static'`), `tsconfig.json` (strict), `vercel.json`, `pnpm-workspace.yaml`.
- `F-02` (`passing`): дизайн-система «Современная книжная классика» (`DESIGN.md`, `.impeccable/design.json`, `src/styles/{global,tokens,reset,typography}.css`, `Literata Variable` + `Source Sans 3 Variable`, `src/scripts/theme.ts`, `BaseLayout.astro`).
- `F-03` (`passing`): типизированные Astro 6 Content Collections (`src/content.config.ts`) на реальных UTF-8 текстах `https://theravada.ru/` — 5 полных сутт по всем 5 Никаям (`ДН 31`, `МН 61`, `СН 56.11`, `АН 3.65`, `Снп 1.8`) с 35 реальными сносками, 3 статьи, 5 Никай, 5 новостей 2026 года, 2 благословения Учителей + 3 WebP-гравюры в `src/assets/illustrations/`.
- `F-04` (`passing`): общая навигационная оболочка (`Header.astro`, `Footer.astro`, `ThemeSwitcher.astro`, `SearchDialog.astro`, `src/lib/{urls,search-index}.ts`, `src/scripts/{dialog-utils,search,navigation}.ts`, интеграция в `BaseLayout.astro`).
- `F-05` (`passing`): Главная страница (`src/pages/index.astro`, `sharp@0.35.6`) в спокойном режиме `Persuade` с бесшовной гравюрой `bodhi-branch.webp` и всеми 5 реальными коллекциями.
- `F-06` (`passing`): Каталог Палийского канона (`src/pages/canon/index.astro`, `src/scripts/canon-catalog.ts`) в режиме `Operate` — однострочные ARIA-вкладки 5 Никай с `0px` сдвига ширины (`CLS = 0`), URL-синхронизацией (`?nikaya=...`), тематическим рубрикатором, живой фильтрацией (нормализация `ё -> е` и диакритики), пустым состоянием с подсказками, цельными палийскими названиями на `390px` и бесшовным медальоном `dhammacakka-ornament.webp`.
- Проверки `.\init.ps1`, `pnpm astro check` (`17 files: 0 errors, 0 warnings, 0 hints`) и `pnpm build` (`2 page(s) built`) пройдены чисто.

## Changes This Session
- Выполнена фича `F-06`: реализована и верифицирована в браузере страница Каталога Палийского канона (`/canon`) с живой фильтрацией и нулевым CLS.

## Still Broken or Unverified
- Маршруты читалки сутт (`/canon/[slug]`) и вводных статей (`/start`, `/articles/[slug]`) создаются в `F-07` и `F-08`.

## Next Best Action
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1`.
2. В `feature_list.json` перевести `F-07` в `"in_progress"`.
3. Реализовать Читалку сутты (`src/pages/canon/[slug].astro`, режим `Read` по `impeccable` + `modern-web-guidance` Popover API + `emil-design-eng` + `mobile-native`): колонка `62ch`, панель настроек чтения (размер шрифта, интерлиньяж, День/Сепия/Ночь с сохранением в `localStorage`), интерактивные Popover-сноски (прогрессивное улучшение `<sup>[N](#fn-N)</sup>` без выхода за край на `390px`, включая 27 сносок в `Снп 1.8`), оглавление, ссылка на оригинал `theravada.ru` и чистая печать (`@media print`).
4. **Не трогать** правила `AGENTS.md`, `PRODUCT.md` и критерии `verification` в `feature_list.json`.

## Commands
- Полная проверка харнесса, типов и сборки: `powershell -ExecutionPolicy Bypass -File .\init.ps1`
- Проверка типов Astro: `pnpm astro check`
- Локальный dev-сервер: `pnpm dev`
