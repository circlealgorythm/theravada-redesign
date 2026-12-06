# Progress Log — Theravada.ru Redesign

## Current Verified State
- **Repository root directory:** `c:\Users\circlealgorythm\Documents\доки\Projects\Theravada_site`
- **Standard startup path:** `powershell -ExecutionPolicy Bypass -File .\init.ps1` (в bash: `./init.sh`)
- **Standard verification path:** `powershell -ExecutionPolicy Bypass -File .\init.ps1` (после `F-01` также включает `pnpm astro check` и `pnpm build`)
- **Highest priority unfinished feature:** `F-01` — Инициализация Astro SSG, TypeScript strict, pnpm и конфиг Vercel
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
