# Session Handoff

## Currently Verified
- `F-00` (`passing`): Git (`main`), `.gitignore`, харнесс (`AGENTS.md`, `PRODUCT.md`, `feature_list.json`, `progress.md`, `init.ps1`, `init.sh`, `docs/harness/*`), спека и планы передачи.
- `F-01` (`passing`): каркас Astro SSG (`astro@^6.4.8`, `@astrojs/check@^0.9.12`, `typescript@^5.9.3`), `astro.config.mjs` (`output: 'static'`), `tsconfig.json` (strict), `vercel.json`, `pnpm-workspace.yaml`.
- `F-02` (`passing`): дизайн-система «Современная книжная классика» (`DESIGN.md`, `.impeccable/design.json`, `src/styles/{global,tokens,reset,typography}.css`, `Literata Variable` + `Source Sans 3 Variable`, `src/scripts/theme.ts`, `BaseLayout.astro`).
- `F-03` (`passing`): типизированные Astro 6 Content Collections (`src/content.config.ts`) на реальных UTF-8 текстах `https://theravada.ru/` — 5 полных сутт по всем 5 Никаям (`ДН 31`, `МН 61`, `СН 56.11`, `АН 3.65`, `Снп 1.8`) с 35 реальными сносками (100% целостность ссылок), 3 статьи («Буддизм Тхеравады», «С чего начать», «Частые вопросы»), 5 Никай (`nikayas.json`), 5 новостей 2026 года (`updates.json`), 2 благословения Учителей (`blessings.json`) + 3 оптимизированные WebP-гравюры в `src/assets/illustrations/` (`bodhi-branch.webp`, `dhammacakka-ornament.webp`, `palm-leaf-manuscript.webp`).
- Проверки `.\init.ps1`, `pnpm astro check` (`0 errors, 0 warnings, 0 hints`) и `pnpm build` пройдены чисто.

## Changes This Session
- Выполнена фича `F-03`: импортированы и верифицированы реальные тексты `theravada.ru` в типизированных Astro Content Collections и подготовлены 3 оптимизированные книжно-гравюрные иллюстрации.

## Still Broken or Unverified
- Продуктовые страницы и навигация (шапка, подвал, мобильный drawer, `<dialog>` поиска, Главная, Каталог Канона, Читалка сутты с Popover-сносками, «С чего начать» и статьи) ещё не построены — это `F-04`…`F-08`.
- `src/pages/index.astro` всё ещё показывает проверочный экран дизайн-системы `F-02` до `F-05`.
- Заметка для скрипта миграции (`F-11`): `theravada.ru` имеет ограничение частоты подключений и незакрытые теги `<font>` в Dreamweaver-вёрстке; одиночный keep-alive сокет + очистка `<font>` перед DOM-парсингом решают обе особенности.

## Next Best Action
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1`.
2. В `feature_list.json` перевести `F-04` в `"in_progress"`.
3. Подготовить общую навигационную оболочку (`src/components/Header.astro`, `src/components/Footer.astro`, `src/components/ThemeSwitcher.astro`, `src/components/SearchDialog.astro`, интеграция в `BaseLayout.astro`) с опорой на `impeccable`, `modern-web-guidance` (нативный `<dialog>`), `emil-design-eng` и `mobile-native`: мгновенный поиск по реальным суттам и статьям (`Ctrl+K` / кнопка), клавиатурная навигация (`Tab`, `Esc`, возврат фокуса) и мобильный drawer на `390px`.
4. **Не трогать** правила `AGENTS.md`, `PRODUCT.md` и критерии `verification` в `feature_list.json`.

## Commands
- Полная проверка харнесса, типов и сборки: `powershell -ExecutionPolicy Bypass -File .\init.ps1`
- Проверка типов Astro: `pnpm astro check`
- Локальный dev-сервер: `pnpm dev`
