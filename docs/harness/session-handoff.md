# Session Handoff

## Currently Verified
- `F-00`…`F-09` (`passing`): полный статический Astro 6 прототип (`11` HTML-страниц + `sitemap.xml`, `robots.txt`, `llms.txt`, `.htaccess`, `og-cover.png`, `vercel.json` с 16 301-редиректами) на реальных UTF-8 текстах `https://theravada.ru/`.
- `F-10` (`passing`): сквозная приёмка всех 4 шаблонов (`/`, `/canon`, `/canon/[slug]`, `/start`):
  - `impeccable detect --json src` -> `[]`; `0` битых внутренних ссылок/картинок, `0` проблем с landmarks и заголовками; WCAG AA+ контраст во всех 3 темах (`>= 5.05:1`); клиентский JS всего `17.6 КБ`, все LCP-гравюры WebP `fetchpriority="high"`.
  - Полная браузерная матрица `12/12` (`1440×900`, `768×1024`, `390×844` × `День`, `Сепия`, `Ночь`): `HTTP 200`, `0` ошибок консоли, `0px` горизонтального скролла.
  - Внесены и перепроверены 3 полировки (`bodhi-branch.webp` бесшовная в Сепии, неперекрытие триггера/шапки поповером сносок с `topSafe = 72px`, `hyphens: auto` на `h1`).
  - Заполнена `docs/harness/evaluator-rubric.md`: **11 / 12**, вердикт **`Accept`**.
- Проверки `.\init.ps1`, `pnpm astro check` (`28 files: 0 errors, 0 warnings, 0 hints`) и `pnpm build` (`11 page(s) built`) пройдены чисто.

## Changes This Session
- Выполнена фича `F-10`: пройдена сквозная визуальная, a11y и LCP-приёмка (`1440 / 768 / 390px` × 3 темы), внесены 3 полировки и зафиксирован вердикт `Accept` (`11/12`) в `docs/harness/evaluator-rubric.md`.

## Still Broken or Unverified
- Финальная фича `F-11`: прототип-скрипт миграции `scripts/migrate-sample.mjs`, workflow резервного зеркала GitHub Pages, живой деплой (Vercel + GitHub Pages) с проверкой HTTP 200 и вписывание живых ссылок в `docs/owner-pitch.md`.

## Next Best Action
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1`.
2. В `feature_list.json` перевести `F-11` в `"in_progress"`.
3. Реализовать и проверить на реальной странице `https://theravada.ru/` скрипт миграции `scripts/migrate-sample.mjs` (`windows-1251 -> UTF-8`, очистка `<font>`, извлечение сносок в Astro Markdown frontmatter).
4. Создать `.github/workflows/deploy-pages.yml` (сборка с `PUBLIC_BASE_PATH` / `SITE_URL`), задеплоить живое демо (Vercel + GitHub Pages при наличии настроенных remote/CLI или уточнить у пользователя куда пушить/деплоить), проверить HTTP 200 и финализировать `docs/owner-pitch.md` и `docs/harness/evaluator-rubric.md` (`12/12`).
5. **Не трогать** правила `AGENTS.md`, `PRODUCT.md` и критерии `verification` в `feature_list.json`.

## Commands
- Полная проверка харнесса, типов и сборки: `powershell -ExecutionPolicy Bypass -File .\init.ps1`
- Проверка типов Astro: `pnpm astro check`
- Локальный dev-сервер: `pnpm dev`
