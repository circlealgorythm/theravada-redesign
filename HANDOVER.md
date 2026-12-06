# Session Handover: Theravada.ru Redesign

> Generated: 2026-12-07 01:10 +03:00
> Context Migration File for Fresh Conversation

## 1. Objective
Создать в рамках благотворительной инициативы интерактивный рабочий прототип обновлённого сайта `https://theravada.ru/` из 4 ключевых шаблонов (Главная, Каталог Палийского канона, Читалка сутты, Вводная статья «С чего начать» + общий поиск) на реальных текстах оригинала, архитектурно готовый к дальнейшему переносу всего архива `.htm`, задеплоить демо на Vercel (+ резервное зеркало на GitHub Pages) и подготовить полный пакет передачи владельцам.

## 2. Completed Work & Modified Files
Фаза 0 (`F-00`) полностью завершена и закоммичена (`985a539` в ветке `main`), `1/12` фич в статусе `passing`:
- `.gitignore`: правила игнорирования для Astro, pnpm, Vercel, Windows и черновиков скиллов.
- `AGENTS.md`: операционные правила харнесса, карта репозитория, утверждённый конвейер UI/UX-скиллов, протокол старта/выхода сессии.
- `PRODUCT.md`: продуктовая истина по схеме `impeccable` (`<!-- impeccable:product-schema 1 -->`), аудитория, ограничения и запрет на выдуманный контент.
- `feature_list.json`: машиночитаемый бэклог из 12 фич (`F-00`…`F-11`) с критериями `verification` (`F-00` в `passing` с зафиксированным `evidence`).
- `progress.md`: журнал состояния (`Current Verified State` и `Session Record — Session 0`).
- `init.ps1` и `init.sh`: скрипты старта и проверки окружения, наличия файлов харнесса, валидности `feature_list.json` и последующего запуска проверок Astro.
- `docs/specs/2026-12-07_theravada-redesign.md`: Decision Record (`to-spec`) с финальными решениями и отклонёнными альтернативами.
- `docs/harness/clean-state-checklist.md`: 7-пунктовый чек-лист чистого завершения сессии.
- `docs/harness/session-handoff.md`: краткий межсессионный handoff в структуре харнесса.
- `docs/harness/evaluator-rubric.md`: 6-мерная рубрика приёмки (`Accept >= 11/12` без нулей).
- `docs/deployment-and-handover.md`: план размещения демо (Vercel + зеркало GitHub Pages), варианты хостинга для владельцев (заливка `dist/` по FTP или автодеплой) и безопасная миграция архива (`windows-1251 -> UTF-8`, сохранение `.htm` / 301-редиректы).
- `docs/owner-pitch.md`: черновик уважительного письма владельцам с плейсхолдерами живых ссылок для этапа `F-11`.

## 3. Key Decisions & Technical Notes
- **Стек:** Astro (SSG, `output: 'static'` -> `dist/`), TypeScript `strict`, современный нативный CSS на дизайн-токенах, лёгкий Vanilla JS; пакетный менеджер строго **`pnpm`** (`11.22.0`, Node `v22.22.2`).
- **Визуальное направление:** «Современная книжная классика / Тёплая преемственность» (рисовая бумага, глубокие чернила, приглушённый шафран/охра, 3 режима чтения День/Сепия/Ночь, деликатные гравюрные/тушевые иллюстрации через `image-generator`).
- **Утверждённый конвейер скиллов (без конфликтов):**
  - Ведущий дизайн-оркестратор: `impeccable` (режимы `Read`, `Operate`, спокойный `Persuade`).
  - Веб-стандарты до кода: `modern-web-guidance` + MCP `context7`.
  - Графика: субагент `image-generator` (книжная гравюра/тушь).
  - Полировка и мобилка: `emil-design-eng` + `mobile-native`.
  - Стресс-тест: `break-ui`.
  - Приёмка и SEO: субагент `browser` (1440/768/390px во всех 3 темах), `a11y-debugging`, `debug-optimize-lcp`, `seo-geo-pro`.
  - **Запрещено** использовать `hallmark` и `design-taste-frontend` как авторов дизайна из-за конфликта правил и токенов.
- **Контент и достоверность:** брать только реальные тексты, переводы, сноски, новости и благословения с `https://theravada.ru/` (перекодировка `windows-1251 -> UTF-8`); ничего не выдумывать.
- **Правила харнесса:** работать строго над **1 фичей** за раз (`max_in_progress: 1`), не удалять и не ослаблять шаги `verification` в `feature_list.json`, не ставить `"passing"` без фактического `evidence`, закрывать каждую сессию по `docs/harness/clean-state-checklist.md` с чистым `git status`.
- **Особенности окружения:** Windows PowerShell 5.1 (использовать `;`, не `&&`, UTF-8); `chrome-devtools` MCP не подключён (визуальные проверки делать через `browser`-субагент); `vercel` CLI глобально не установлен (деплой через GitHub + `vercel.json` или `npx vercel`, плюс обязательное резервное зеркало на GitHub Pages для стабильного доступа из РФ).

## 4. Immediate Next Steps
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1`, прочитать `AGENTS.md`, `progress.md` и `feature_list.json`, перевести фичу **`F-01`** в статус `"in_progress"`.
2. Сверить актуальный конфиг Astro (`output: 'static'`, TypeScript `strict`) через MCP `context7`, инициализировать каркас проекта через `pnpm` и создать `vercel.json`.
3. Проверить `F-01` командами `pnpm astro check`, `pnpm build` и `powershell -ExecutionPolicy Bypass -File .\init.ps1`, записать `evidence` в `feature_list.json` (`F-01 -> passing`), обновить `progress.md` и `docs/harness/session-handoff.md`, закоммитить изменения.
4. Далее двигаться строго по приоритетам в `feature_list.json`: `F-02` (дизайн-система `DESIGN.md` + `tokens.css` через `impeccable`) -> `F-03` (контент-коллекции `theravada.ru` + гравюры `image-generator`) -> `F-04` -> … -> `F-11`.

## 5. Verification Command
```powershell
powershell -ExecutionPolicy Bypass -File .\init.ps1; git status
```
