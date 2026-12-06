# Session Handoff

## Currently Verified
- `F-00` (`passing`): Git (`main`), `.gitignore`, харнесс (`AGENTS.md`, `PRODUCT.md`, `feature_list.json`, `progress.md`, `init.ps1`, `init.sh`, `docs/harness/*`), спека и планы передачи.
- `F-01` (`passing`): каркас Astro SSG (`astro@^6.4.8`, `@astrojs/check@^0.9.12`, `typescript@^5.9.3`), `astro.config.mjs` (`output: 'static'`), `tsconfig.json` (strict), `vercel.json`, `pnpm-workspace.yaml`.
- `F-02` (`passing`): дизайн-система «Современная книжная классика» (`DESIGN.md`, `.impeccable/design.json`, `src/styles/{global,tokens,reset,typography}.css`, `Literata Variable` + `Source Sans 3 Variable`, `src/scripts/theme.ts`, `BaseLayout.astro`).
- `F-03` (`passing`): типизированные Astro 6 Content Collections (`src/content.config.ts`) на реальных UTF-8 текстах `https://theravada.ru/` — 5 полных сутт по всем 5 Никаям (`ДН 31`, `МН 61`, `СН 56.11`, `АН 3.65`, `Снп 1.8`) с 35 реальными сносками, 3 статьи, 5 Никай, 5 новостей 2026 года, 2 благословения Учителей + 3 WebP-гравюры в `src/assets/illustrations/`.
- `F-04` (`passing`): общая навигационная оболочка (`Header.astro`, `Footer.astro`, `ThemeSwitcher.astro`, `SearchDialog.astro`, `src/lib/{urls,search-index}.ts`, `src/scripts/{dialog-utils,search,navigation}.ts`, интеграция в `BaseLayout.astro`). Проверено в браузере на `1440×900` и `390×844`: `Ctrl+K` / кнопка поиска, фильтрация по 13 реальным материалам с нормализацией палийской диакритики и `ё -> е`, пустое состояние с подсказками, клавиатурная навигация (`ArrowDown`/`Tab`/`Esc`) и возврат фокуса, мобильный drawer (`100dvh`, `>= 44px`, смена тем, переход в поиск), `0` ошибок консоли и `0` находок `impeccable detect`.
- Проверки `.\init.ps1`, `pnpm astro check` (`15 files: 0 errors, 0 warnings, 0 hints`) и `pnpm build` пройдены чисто.

## Changes This Session
- Выполнена фича `F-04`: реализованы и верифицированы в браузере единая шапка, подвал, мобильный drawer, переключатель тем и нативный `<dialog>` быстрого поиска.

## Still Broken or Unverified
- Продуктовые страницы ещё не построены — это `F-05`…`F-08`:
  - `src/pages/index.astro` сейчас отображает временный экран проверки `F-02`/`F-04` до реализации Главной в `F-05`.
  - Маршруты `/canon`, `/canon/[slug]`, `/start` и `/articles/[slug]`, на которые ведут ссылки из шапки, подвала и поиска, будут созданы на этапах `F-06`–`F-08`.

## Next Best Action
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1`.
2. В `feature_list.json` перевести `F-05` в `"in_progress"`.
3. Реализовать Главную страницу (`src/pages/index.astro`) в спокойном режиме `Persuade` (`impeccable` + `modern-web-guidance` + `emil-design-eng`): первый экран с гравюрной виньеткой `bodhi-branch.webp`, быстрый вход для новичков, навигатор по 5 Никаям (`nikayas`), свежие обновления 2026 года (`updates`) и благословения Учителей (`blessings`).
4. **Не трогать** правила `AGENTS.md`, `PRODUCT.md` и критерии `verification` в `feature_list.json`.

## Commands
- Полная проверка харнесса, типов и сборки: `powershell -ExecutionPolicy Bypass -File .\init.ps1`
- Проверка типов Astro: `pnpm astro check`
- Локальный dev-сервер: `pnpm dev`
