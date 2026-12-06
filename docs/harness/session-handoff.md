# Session Handoff

## Currently Verified
- Инициализирован Git-репозиторий (`main`) и `.gitignore`.
- Создан и проверен полный харнесс по `learn-harness-engineering`: `AGENTS.md`, `PRODUCT.md`, `feature_list.json` (`F-00`…`F-11`), `progress.md`, `init.ps1`, `init.sh`, `docs/harness/*`.
- Зафиксированы спека решения (`docs/specs/2026-12-07_theravada-redesign.md`), план размещения на Vercel + зеркале GitHub Pages и план передачи владельцам (`docs/deployment-and-handover.md`, `docs/owner-pitch.md`).

## Changes This Session
- Выполнена только Фаза 0 (инициализация харнесса и проектной документации). Код Astro пока не создавался.

## Still Broken or Unverified
- Код приложения (`package.json`, `astro.config.mjs`, `DESIGN.md`, страницы и контент) ещё не создан — это следующие фичи начиная с `F-01`.
- Ссылки `[ССЫЛКА_НА_VERCEL]` и `[ССЫЛКА_НА_ЗЕРКАЛО]` в `docs/owner-pitch.md` будут заполнены в `F-11`.

## Next Best Action
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1`.
2. В `feature_list.json` перевести `F-01` в `"in_progress"`.
3. Через MCP `context7` проверить актуальный конфиг Astro (SSG `output: 'static'`, TypeScript `strict`) и создать каркас проекта через `pnpm`.
4. **Не трогать** правила `AGENTS.md`, `PRODUCT.md` и критерии `verification` в `feature_list.json`. Не запускать `hallmark` или `design-taste-frontend`.

## Commands
- Проверка харнесса / сборки: `powershell -ExecutionPolicy Bypass -File .\init.ps1`
- Проверка типов и сборки (после `F-01`): `pnpm astro check` и `pnpm build`
- Локальный dev-сервер (после `F-01`): `pnpm dev`
