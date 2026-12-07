# Session Handoff

## Currently Verified
- `F-00` (`passing`): Git (`main`), `.gitignore`, харнесс (`AGENTS.md`, `PRODUCT.md`, `feature_list.json`, `progress.md`, `init.ps1`, `init.sh`, `docs/harness/*`), спека и планы передачи.
- `F-01` (`passing`): каркас Astro SSG (`astro@^6.4.8`, `@astrojs/check@^0.9.12`, `typescript@^5.9.3`), `astro.config.mjs` (`output: 'static'`), `tsconfig.json` (strict), `vercel.json`, `pnpm-workspace.yaml`.
- `F-02` (`passing`): дизайн-система «Современная книжная классика» (`DESIGN.md`, `.impeccable/design.json`, `src/styles/{global,tokens,reset,typography}.css`, `Literata Variable` + `Source Sans 3 Variable`, `src/scripts/theme.ts`, `BaseLayout.astro`).
- `F-03` (`passing`): типизированные Astro 6 Content Collections (`src/content.config.ts`) на реальных UTF-8 текстах `https://theravada.ru/` — 5 полных сутт по всем 5 Никаям (`ДН 31`, `МН 61`, `СН 56.11`, `АН 3.65`, `Снп 1.8`) с 35 реальными сносками, 3 статьи, 5 Никай, 5 новостей 2026 года, 2 благословения Учителей + 3 WebP-гравюры в `src/assets/illustrations/`.
- `F-04` (`passing`): общая навигационная оболочка (`Header.astro`, `Footer.astro`, `ThemeSwitcher.astro`, `SearchDialog.astro`, `src/lib/{urls,search-index}.ts`, `src/scripts/{dialog-utils,search,navigation}.ts`, интеграция в `BaseLayout.astro`).
- `F-05` (`passing`): Главная страница (`src/pages/index.astro`) в спокойном книжном режиме `Persuade` — асимметричный hero с гравюрой `bodhi-branch.webp` (Astro `<Image />` через `sharp@0.35.6`, `fetchpriority="high"`, бесшовный блендинг в День/Сепия/Ночь без рамки), быстрый вход для новичков (3 статьи), реестр 5 сутт, навигатор по 5 Никаям, 5 обновлений 2026 года и 2 благословения Учителей. Проверено на `1440×900` и `390×844` в День и Ночь (`0` ошибок консоли, `0` горизонтального скролла, `0` находок `impeccable detect`).
- Проверки `.\init.ps1`, `pnpm astro check` (`15 files: 0 errors, 0 warnings, 0 hints`) и `pnpm build` пройдены чисто.

## Changes This Session
- Выполнена фича `F-05`: добавлен `sharp@0.35.6`, реализована и визуально отполирована Главная страница `/` на реальных коллекциях `theravada.ru`, добавлен `a` в `box-sizing: border-box` в `src/styles/reset.css`.

## Still Broken or Unverified
- Маршруты `/canon`, `/canon/[slug]`, `/start` и `/articles/[slug]`, на которые ведут ссылки с Главной, из шапки, подвала и поиска, создаются в следующих фичах `F-06`–`F-08`.

## Next Best Action
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1`.
2. В `feature_list.json` перевести `F-06` в `"in_progress"`.
3. Реализовать страницу Каталога Палийского канона (`src/pages/canon/index.astro`, режим `Operate` по `impeccable` + `modern-web-guidance` + `emil-design-eng`): переключение 5 Никай (включая чтение/обновление `?nikaya=dn|mn|sn|an|kn`), тематический рубрикатор, живая фильтрация с нормализацией палийской диакритики и `ё -> е`, пустое состояние, отсутствие CLS, палийские составные названия без обрыва слов и виньетка `dhammacakka-ornament.webp`.
4. **Не трогать** правила `AGENTS.md`, `PRODUCT.md` и критерии `verification` в `feature_list.json`.

## Commands
- Полная проверка харнесса, типов и сборки: `powershell -ExecutionPolicy Bypass -File .\init.ps1`
- Проверка типов Astro: `pnpm astro check`
- Локальный dev-сервер: `pnpm dev`
