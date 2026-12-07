# Session Handoff

## Currently Verified
- **Все 12 фич (`F-00`…`F-11`) переведены в `"passing"` (`12/12`).**
- **Оценка по `docs/harness/evaluator-rubric.md`:** **12 / 12**, вердикт **`Accept`**.
- **Живое демо (Vercel):** https://theravada-redesign.vercel.app/ (`8/8` маршрутов `HTTP 200` + `301`-редиректы legacy `.htm` подтверждены).
- **Резервное зеркало для РФ (GitHub Pages):** https://circlealgorythm.github.io/theravada-redesign/ (`8/8` маршрутов `HTTP 200` подтверждены, автодеплой из `.github/workflows/deploy-pages.yml`).
- **Репозиторий GitHub:** https://github.com/circlealgorythm/theravada-redesign
- **Скрипт миграции:** `scripts/migrate-sample.mjs` (проверен на живой `МН 61` с `theravada.ru`: `31` абзац, `3/3` сноски, `0` потерь).
- **Пакет передачи владельцам:** `docs/owner-pitch.md` (с живыми URL), `docs/editor-guide.md`, `docs/deployment-and-handover.md`, `public/.htaccess` + `vercel.json` (16 301-редиректов).
- Проверки `.\init.ps1`, `pnpm astro check` (`28 files: 0 errors, 0 warnings, 0 hints`) и `pnpm build` (`11 page(s) built`) пройдены чисто.

## Changes This Session
- Выполнена финальная фича `F-11`: создан и проверен `scripts/migrate-sample.mjs`, опубликован репозиторий `circlealgorythm/theravada-redesign`, подняты и проверены оба живых деплоя (Vercel + GitHub Pages), финализированы письмо владельцам `docs/owner-pitch.md`, памятка редактора `docs/editor-guide.md` и рубрика приёмки `12/12`.

## Still Broken or Unverified
- Нет.

## Next Best Action
- Подставить имя/контакт в конце `docs/owner-pitch.md` и отправить предложение команде `theravada.ru`.

## Commands
- Полная проверка харнесса, типов и сборки: `powershell -ExecutionPolicy Bypass -File .\init.ps1`
- Проверка миграции на любой сутте `theravada.ru`: `node scripts/migrate-sample.mjs --url <URL> --dry-run`
- Локальный dev-сервер: `pnpm dev`
