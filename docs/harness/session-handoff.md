# Session Handoff

## Currently Verified
- `F-00` (`passing`): Git (`main`), `.gitignore`, харнесс (`AGENTS.md`, `PRODUCT.md`, `feature_list.json`, `progress.md`, `init.ps1`, `init.sh`, `docs/harness/*`), спека и планы передачи.
- `F-01` (`passing`): каркас Astro SSG (`astro@^6.4.8`, `@astrojs/check@^0.9.12`, `typescript@^5.9.3`), `astro.config.mjs` (`output: 'static'`), `tsconfig.json` (strict), `vercel.json`, `pnpm-workspace.yaml`.
- `F-02` (`passing`): дизайн-система «Современная книжная классика» — `DESIGN.md`, `.impeccable/design.json`, `src/styles/{global,tokens,reset,typography}.css`, локальные шрифты `@fontsource-variable/literata` (`opsz`) и `@fontsource-variable/source-sans-3`, контроллер тем `src/scripts/theme.ts` и `src/layouts/BaseLayout.astro` с переключением День/Сепия/Ночь без FOUC и синхронизацией `meta[name="theme-color"]`.
- Проверки `.\init.ps1`, `pnpm astro check`, `pnpm build`, аудит цветов вне `:root`, `impeccable detect --json` (`[]`) и браузерная проверка 3 тем + reload + 390px пройдены чисто.

## Changes This Session
- Выполнена фича `F-02`: создана полная дизайн-система, локальная кириллическо-палийская книжная типографика и безмигающий механизм трёх тем чтения (День / Тёплая сепия / Ночь + системная тема).

## Still Broken or Unverified
- Реальные тексты `theravada.ru` (сутты, статьи, новости, благословения Учителей) и гравюрные иллюстрации ещё не импортированы — это следующая фича `F-03`.
- Главная страница `src/pages/index.astro` сейчас отображает проверочный экран дизайн-системы `F-02` и будет заменена полноценной главной на этапе `F-05`.
- Важно для `F-03` и далее: в палийских терминах использовать стандартную ниггахиту `ṃ` (`U+1E43`), нативно входящую в `Literata Variable`, а не `ṁ` (`U+1E41`).
- Платформенные мобильные эффекты (`viewport-fit=cover`, тач-отклик без 300ms задержки, отсутствие sticky hover) верифицированы по CSS/DOM-коду; физическую проверку на реальном смартфоне провести после деплоя (`F-11`).

## Next Best Action
1. Запустить `powershell -ExecutionPolicy Bypass -File .\init.ps1`.
2. В `feature_list.json` перевести `F-03` в `"in_progress"`.
3. Спроектировать `src/content.config.ts` (типизированные Astro Content Collections для 5 Никай, 3–5 реальных сутт со сносками, статей «О буддизме Тхеравады» и «С чего начать», новостей, благословений Учителей и поля `legacy_url`), аккуратно перекодировать реальные страницы с `https://theravada.ru/` (`windows-1251 -> UTF-8`) без искажения имён переводчиков и сгенерировать 2–3 деликатные книжно-гравюрные иллюстрации через субагент `image-generator`.
4. **Не выдумывать** цитаты, сутты или регалии; **не трогать** шаги `verification` в `feature_list.json`.

## Commands
- Полная проверка харнесса, типов и сборки: `powershell -ExecutionPolicy Bypass -File .\init.ps1`
- Проверка дизайн-детектора: `& "C:\Users\circlealgorythm\.gemini\config\plugins\impeccable\skills\impeccable\scripts\impeccable.cmd" detect --json src/styles src/layouts src/pages`
- Локальный dev-сервер: `pnpm dev`
