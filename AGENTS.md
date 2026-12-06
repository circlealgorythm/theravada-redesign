# Theravada.ru Redesign — Harness & Agent Rules

Компактная карта репозитория и операционные правила. Продуктовый контекст — в `PRODUCT.md`, визуальная система (с `F-02`) — в `DESIGN.md`, решения — в `docs/specs/2026-12-07_theravada-redesign.md`.

## 1. Цель и стек
- **Задача:** благотворительный редизайн `https://theravada.ru/` — интерактивный рабочий прототип ключевых страниц на реальных текстах, архитектурно готовый к переносу всего архива.
- **Стек:** Astro (SSG, `output: 'static'` -> чистая статика `dist/`), TypeScript (`strict`), современный нативный CSS на дизайн-токенах, лёгкий Vanilla JS без клиентских фреймворков.
- **Пакетный менеджер:** строго `pnpm` (не `npm`/`yarn`).
- **Деплой демо:** основной — Vercel (`vercel.json`), резервное зеркало для РФ — GitHub Pages.

## 2. Карта репозитория
- `PRODUCT.md` — продуктовая истина и ограничения (схема `impeccable`).
- `DESIGN.md` — дизайн-система и токены (создаётся на `F-02`).
- `feature_list.json` — машиночитаемый бэклог фич (`F-00`…`F-11`), статусы и критерии приёмки.
- `progress.md` — лог верифицированного состояния и сессий.
- `init.ps1` / `init.sh` — стартовая и базовая проверочная обвязка.
- `docs/specs/` — Decision Records (`to-spec`).
- `docs/harness/` — `clean-state-checklist.md`, `session-handoff.md`, `evaluator-rubric.md`.
- `docs/deployment-and-handover.md` & `docs/owner-pitch.md` — план деплоя, миграции архива и передачи владельцам.

## 3. Утверждённый конвейер UI/UX-скиллов (без конфликтов)
1. **Ведущий дизайн-оркестратор — `impeccable`:**
   - Режимы: `Read` (читалка сутт, статьи), `Operate` (каталог Канона, поиск), спокойный `Persuade` (главная).
   - Команды: `shape`, `new-work`, `typeset`, `layout`, `critique`, `audit`, `polish`, `harden`.
   - **Запрещено** использовать `hallmark` или `design-taste-frontend` как авторов дизайна — их правила конфликтуют с `impeccable` по токенам, палитре и анимациям.
2. **Веб-стандарты до кода — `modern-web-guidance` + MCP `context7`:**
   - Проверять паттерны перед реализацией (Popover API для сносок, Container Queries, `:has()`, `content-visibility`, View Transitions, `<dialog>`, `<details>`) и доки Astro.
3. **Визуальные образы — субагент `image-generator`:**
   - Только деликатные иллюстрации в стиле книжной гравюры/туши; никаких фотостоков и клише.
4. **Инженерная полировка и мобилка — `emil-design-eng` + `mobile-native`:**
   - Невидимые микровзаимодействия без визуального шума; не анимировать частые действия.
   - `100dvh`, `@media (hover: hover) and (pointer: fine)` против sticky hover, `touch-action: manipulation`, `env(safe-area-inset-*)`, `theme-color` под День/Сепия/Ночь.
5. **Стресс-тест — `break-ui`:**
   - Длинные палийские названия, множественные сноски, пустые результаты поиска, экраны 320–390px.
6. **Приёмка и SEO — `browser` субагент + `a11y-debugging` + `debug-optimize-lcp` + `seo-geo-pro`:**
   - Скриншоты 1440 / 768 / 390px во всех 3 темах (День/Сепия/Ночь), контраст WCAG AA+, клавиатура, LCP/CLS, Schema.org и legacy `.htm` маппинг для 301-редиректов.

## 4. Протокол старта сессии
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1` (в bash — `./init.sh`). Если базовая проверка падает, сначала починить базу.
2. Прочитать `progress.md`, `feature_list.json` и `docs/harness/session-handoff.md`.
3. Выбрать ровно **одну** самую приоритетную незавершённую фичу, перевести её `status` в `"in_progress"`.

## 5. Правила исполнения и запреты
- Работать строго над **одной** фичей за раз; не перескакивать на соседние фичи и не оставлять полуготовые заделы.
- **Запрещено** удалять, ослаблять или переписывать шаги `verification` в `feature_list.json`.
- **Запрещено** выдумывать сутты, цитаты, имена переводчиков, даты, статистику или отзывы — брать только реальные тексты с `https://theravada.ru/`.
- Не переводить фичу в `"passing"` без фактического выполнения всех её шагов `verification` и записи реального результата в `evidence`.

## 6. Definition of Done и чистый выход
Перед завершением сессии пройти `docs/harness/clean-state-checklist.md`:
1. Прогнать `.\init.ps1` и проверки текущей фичи (включая `pnpm astro check` и `pnpm build`, когда появится `package.json`).
2. Записать фактическое `evidence` в `feature_list.json`.
3. Обновить `progress.md` (Current Verified State + Session Record) и `docs/harness/session-handoff.md`.
4. Проверить `git status` — дерево должно быть чистым (изменения закоммичены).
