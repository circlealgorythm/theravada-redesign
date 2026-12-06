# Session Handoff

## Currently Verified
- `F-00` (`passing`): Git (`main`), `.gitignore`, харнесс (`AGENTS.md`, `PRODUCT.md`, `feature_list.json`, `progress.md`, `init.ps1`, `init.sh`, `docs/harness/*`), спека (`docs/specs/2026-12-07_theravada-redesign.md`) и планы деплоя/передачи (`docs/deployment-and-handover.md`, `docs/owner-pitch.md`).
- `F-01` (`passing`): рабочий каркас Astro SSG (`astro@^6.4.8`, `@astrojs/check@^0.9.12`, `typescript@^5.9.3`), `astro.config.mjs` (`output: 'static'`, поддержка `SITE_URL` / `PUBLIC_BASE_PATH`), `tsconfig.json` (`astro/tsconfigs/strict`), `vercel.json`, `pnpm-workspace.yaml` (`allowBuilds` для `esbuild` и `sharp`), `src/pages/index.astro`, `public/favicon.svg`.
- Базовый конвейер `.\init.ps1` (`pnpm install --frozen-lockfile` + `pnpm astro check` + `pnpm build`) проходит с `0 errors, 0 warnings, 0 hints`, локальный `pnpm dev` отдаёт `HTTP 200`.

## Changes This Session
- Выполнена фича `F-01`: инициализирован каркас Astro SSG через `pnpm`, настроен `tsconfig.json` (strict) и `vercel.json`, подтверждена сборка в `dist/` и прогон `init.ps1`.

## Still Broken or Unverified
- Дизайн-система (`DESIGN.md`, `src/styles/tokens.css`, 3 темы День/Сепия/Ночь), контент-коллекции реальных текстов `theravada.ru` и продуктовые страницы ещё не созданы — это `F-02`…`F-11`.
- Ссылки `[ССЫЛКА_НА_VERCEL]` и `[ССЫЛКА_НА_ЗЕРКАЛО]` в `docs/owner-pitch.md` будут заполнены в `F-11`.
- Внимание к версиям: локальный Node — `v22.22.2`, поэтому используется `astro@^6.4.8` (`node >=22.12.0`), а не `astro@7.x` (`node >=22.23.4`).

## Next Best Action
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1`.
2. В `feature_list.json` перевести `F-02` в `"in_progress"`.
3. Прочитать скиллы `impeccable`, `modern-web-guidance` и `mobile-native` и создать дизайн-систему «Современная книжная классика»: `DESIGN.md`, `src/styles/tokens.css`, базовый reset/typography и переключение тем День / Тёплая сепия / Ночь без FOUC с синхронизацией `<meta name="theme-color">`.
4. **Не трогать** правила `AGENTS.md`, `PRODUCT.md` и критерии `verification` в `feature_list.json`. Не использовать `hallmark` или `design-taste-frontend`.

## Commands
- Полная проверка харнесса, типов и сборки: `powershell -ExecutionPolicy Bypass -File .\init.ps1`
- Проверка типов Astro: `pnpm astro check`
- Статическая сборка в `dist/`: `pnpm build`
- Локальный dev-сервер: `pnpm dev`
