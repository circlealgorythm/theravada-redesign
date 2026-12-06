---
name: Тхеравада.ру — Современная книжная классика
description: Тёплая библиотечная дизайн-система для длинного чтения Палийского канона в трёх режимах освещения (День, Сепия, Ночь)
colors:
  day-bg: "#FAF6EE"
  day-surface: "#F3ECE0"
  day-surface-elevated: "#FFFDF8"
  day-surface-subtle: "#EAE0CF"
  day-ink: "#231E18"
  day-ink-secondary: "#4F463B"
  day-ink-muted: "#63594D"
  day-accent: "#8F4A18"
  day-accent-hover: "#6F360E"
  day-accent-subtle: "#F4E4D1"
  day-accent-ink: "#FFFDF8"
  day-secondary: "#2F5D46"
  day-border: "#DDD2C0"
  day-border-strong: "#8D7E6A"
  sepia-bg: "#F0E5D1"
  sepia-surface: "#E6D8BE"
  sepia-surface-elevated: "#F6EDDC"
  sepia-surface-subtle: "#DAC9AA"
  sepia-ink: "#2B2118"
  sepia-ink-secondary: "#524233"
  sepia-ink-muted: "#625140"
  sepia-accent: "#823F12"
  sepia-accent-hover: "#622D0A"
  sepia-accent-subtle: "#E3CCA9"
  sepia-accent-ink: "#FAF3E6"
  sepia-secondary: "#2B523E"
  sepia-border: "#CBB99B"
  sepia-border-strong: "#7D6A51"
  night-bg: "#171411"
  night-surface: "#211C18"
  night-surface-elevated: "#2A241E"
  night-surface-subtle: "#332C24"
  night-ink: "#EAE1D3"
  night-ink-secondary: "#C2B5A3"
  night-ink-muted: "#A59784"
  night-accent: "#E29D54"
  night-accent-hover: "#F0B472"
  night-accent-subtle: "#3A2A1B"
  night-accent-ink: "#171411"
  night-secondary: "#7CB896"
  night-border: "#362E26"
  night-border-strong: "#7D6E5D"
typography:
  display:
    fontFamily: "'Literata Variable', Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2rem, 1.55rem + 1.8vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Literata Variable', Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.5rem, 1.28rem + 0.9vw, 2.05rem)"
    fontWeight: 600
    lineHeight: 1.22
    letterSpacing: "-0.015em"
  title:
    fontFamily: "'Literata Variable', Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.1875rem, 1.1rem + 0.35vw, 1.375rem)"
    fontWeight: 600
    lineHeight: 1.32
    letterSpacing: "-0.008em"
  body:
    fontFamily: "'Literata Variable', Georgia, 'Times New Roman', serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.72
    letterSpacing: "0em"
  ui:
    fontFamily: "'Source Sans 3 Variable', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  input:
    fontFamily: "'Source Sans 3 Variable', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
  label:
    fontFamily: "'Source Sans 3 Variable', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0.02em"
rounded:
  xs: "0.25rem"
  sm: "0.375rem"
  md: "0.625rem"
  lg: "0.875rem"
  pill: "9999px"
spacing:
  2xs: "0.25rem"
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "3rem"
  3xl: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.day-accent}"
    textColor: "{colors.day-accent-ink}"
    rounded: "{rounded.sm}"
    padding: "0.625rem 1.25rem"
  button-primary-hover:
    backgroundColor: "{colors.day-accent-hover}"
  button-secondary:
    backgroundColor: "{colors.day-surface}"
    textColor: "{colors.day-ink}"
    rounded: "{rounded.sm}"
    padding: "0.625rem 1.125rem"
  theme-segment:
    backgroundColor: "{colors.day-surface}"
    textColor: "{colors.day-ink-secondary}"
    rounded: "{rounded.pill}"
    padding: "0.25rem"
  theme-segment-active:
    backgroundColor: "{colors.day-surface-elevated}"
    textColor: "{colors.day-ink}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 0.875rem"
---

# Design System: Тхеравада.ру — Современная книжная классика

## Overview

**Creative North Star: «Тихая библиотека на рисовой бумаге»**

Дизайн-система развивает узнаваемый тёплый, охристо-бумажный характер оригинального `theravada.ru` в современную книжную цифровую библиотеку. Интерфейс служит тексту и читателю: в центре — глубокое, спокойное чтение переводов Палийского канона на любом экране (от 320px до 1440px) без зрительного шума, глянца и маркетинговых клише.

Система охватывает три режима поверхностей по методологии `impeccable`:
- **Read** (`/canon/[slug]`, `/start`, `/articles/[slug]`): читалка сутт, вводные статьи и FAQ. Приоритет — спокойная книжная колонка (`62ch`), точный ритм абзацев и стихов (гатх), удобные интерактивные сноски (Popover API) и три режима освещения (День / Сепия / Ночь).
- **Operate** (`/canon`, диалог быстрого поиска): каталог Палийского канона, переключение 5 Никай, тематический рубрикатор и живая фильтрация. Приоритет — мгновенная сканируемость, стабильные табличные цифры, предсказуемые нативные контролы и чёткие пустые состояния.
- **Спокойный Persuade** (`/`): главная страница. Приоритет — уважительное введение в традицию с деликатной гравюрной виньеткой, быстрый маршрут для новичков и прямой вход в Канон без агрессивных призывов и декоративных счётчиков.

От чего система осознанно отказывается: от стерильного холодного SaaS-серого, чисто белого/чёрного контраста с бликами, стоковых фотографий, тяжёлых карточных сеток, градиентного текста, декоративных блёсток и eyebrow-надстрочников над заголовками.

**Key Characteristics:**
- Тёплые бумажные и чернильные тона, наследующие традицию `theravada.ru` с проверенным контрастом WCAG AA+ во всех трёх темах.
- Локально подключённые вариативные шрифты (`Literata Variable` с оптическим размером `opsz` + `Source Sans 3 Variable`) с полной поддержкой русской кириллицы и стандартной палийской диакритики (`ā ī ū ṭ ḍ ṇ ṅ ñ ḷ ṃ`).
- Переключение тем (День / Тёплая сепия / Ночь + системный режим) без мерцания (FOUC) и с синхронизацией `<meta name="theme-color">` и `<meta name="color-scheme">`.
- Тональная глубина поверхностей и тонкие книжные разделители вместо тяжёлых теней; тач-дружественные контролы от `44px` и защита от sticky hover.

## Colors

Палитра построена по стратегии **Restrained + Warm Continuity**: тёплые нейтрали рисовой бумаги/пергамента/ночного сланца задают спокойный фон, приглушённый шафран (монашеская охра) несёт единственную ведущую акцентную роль, а деликатный оттенок листа Бодхи поддерживает редакционные и палийские метки. Все пары «текст/фон» превышают `5.3:1` (основной текст `12.6–15.3:1`), все границы интерактивных элементов — не ниже `3.1:1` (WCAG 1.4.11).

### Primary
- **Приглушённый шафран / Monastic Ochre** (`day-accent` `#8F4A18`, `sepia-accent` `#823F12`, `night-accent` `#E29D54`): ведущий смысловой акцент — ссылки в тексте, маркеры сносок, активные состояния навигации, первичные кнопки действий и фокусные кольца.
- **Глубокая охра / Deep Saffron** (`day-accent-hover` `#6F360E`, `sepia-accent-hover` `#622D0A`, `night-accent-hover` `#F0B472`): состояние наведения (только при `(hover: hover) and (pointer: fine)`) и нажатия для акцентных элементов.
- **Вуаль охры / Saffron Tint** (`day-accent-subtle` `#F4E4D1`, `sepia-accent-subtle` `#E3CCA9`, `night-accent-subtle` `#3A2A1B`): мягкая подсветка выбранных элементов, активных фильтров и текстового выделения.

### Secondary
- **Лист Бодхи / Bodhi Leaf** (`day-secondary` `#2F5D46`, `sepia-secondary` `#2B523E`, `night-secondary` `#7CB896`): сдержанный вторичный акцент для обозначения Никай, статуса перевода и палийских терминов — не конкурирует с шафраном.

### Neutral
- **День — Рисовая бумага** (`day-bg` `#FAF6EE`, `day-surface` `#F3ECE0`, `day-surface-elevated` `#FFFDF8`, `day-surface-subtle` `#EAE0CF`): основной фон чтения, тональные контейнеры и приподнятые панели (Popover, Dialog). Чернила: `day-ink` (`#231E18`, контраст `15.34:1`), `day-ink-secondary` (`#4F463B`, `8.58:1`), `day-ink-muted` (`#63594D`, `6.35:1`). Разделители: `day-border` (`#DDD2C0`) и граница контролов `day-border-strong` (`#8D7E6A`, `3.66:1`).
- **Сепия — Тёплый пергамент** (`sepia-bg` `#F0E5D1`, `sepia-surface` `#E6D8BE`, `sepia-surface-elevated` `#F6EDDC`, `sepia-surface-subtle` `#DAC9AA`): режим сниженной яркости для длительного чтения сутт. Чернила: `sepia-ink` (`#2B2118`, `12.62:1`), `sepia-ink-secondary` (`#524233`, `7.70:1`), `sepia-ink-muted` (`#625140`, `6.08:1`). Разделители: `sepia-border` (`#CBB99B`) и `sepia-border-strong` (`#7D6A51`, `4.15:1`).
- **Ночь — Тёплый ночной сланец** (`night-bg` `#171411`, `night-surface` `#211C18`, `night-surface-elevated` `#2A241E`, `night-surface-subtle` `#332C24`): мягкая тёмная среда без холодного синего оттенка и чисто чёрных провалов. Чернила: `night-ink` (`#EAE1D3`, `14.16:1`), `night-ink-secondary` (`#C2B5A3`, `9.11:1`), `night-ink-muted` (`#A59784`, `6.43:1`). Разделители: `night-border` (`#362E26`) и `night-border-strong` (`#7D6E5D`, `3.72:1`).

### Named Rules
- **The Saffron Restraint Rule.** Приглушённый шафран занимает не более 10% площади экрана: он указывает на действие, ссылку или сноску, но никогда не заливает крупные декоративные блоки.
- **The Zero-Literal CSS Rule.** Все цветовые литералы объявляются исключительно внутри `:root` (и тем на `:root`) в `src/styles/tokens.css`; остальные таблицы стилей используют только семантические CSS-переменные, `currentColor`, `transparent` и `inherit`.
- **The Forced-Colors Integrity Rule.** В режиме повышенной контрастности ОС (`@media (forced-colors: active)`) система переключает семантические токены на системные ключевые слова (`Canvas`, `CanvasText`, `LinkText`, `Highlight`, `GrayText`) и сохраняет явные границы и фокусные контуры.

## Typography

**Display & Reading Font:** `'Literata Variable'` (локальный WOFF2 с осью оптического размера `opsz` 7–72 и истинным кириллическим курсивом; fallback: `Georgia, 'Times New Roman', serif`).
**UI & Catalog Font:** `'Source Sans 3 Variable'` (локальный WOFF2 для навигации, фильтров Канона, поиска и метаданных; fallback: `system-ui, -apple-system, 'Segoe UI', sans-serif`).

**Character:** Книжная антиква с оптическим размером создаёт благородный библиотечный ритм и мягко адаптируется от 18px в длинной сутте до 48px в заголовке, а гуманистический гротеск держит ясную структуру интерфейса в режиме `Operate`. Оба шрифта нативно покрывают русскую кириллицу и стандартную палийскую диакритику (`ā ī ū ṭ ḍ ṇ ṅ ñ ḷ ṃ`) без подмены отдельных букв системными шрифтами.

### Hierarchy
- **Display** (`600`, `clamp(2rem, 1.55rem + 1.8vw, 3rem)`, `1.15`, `letter-spacing: -0.02em`, `text-wrap: balance`): главный заголовок страницы (`h1`), книжная пропорция без перебора по высоте (`<= 3rem`).
- **Headline** (`600`, `clamp(1.5rem, 1.28rem + 0.9vw, 2.05rem)`, `1.22`, `letter-spacing: -0.015em`): заголовки разделов и глав сутт (`h2`).
- **Title** (`600`, `clamp(1.1875rem, 1.1rem + 0.35vw, 1.375rem)`, `1.32`, `letter-spacing: -0.008em`): подзаголовки (`h3`), названия сутт в каталоге и карточных списках.
- **Body / Prose** (`400` в День/Сепия и `420` в Ночи, `1.125rem` с пользовательским масштабом читалки `--reader-font-scale`, `line-height: 1.72` / `1.78` в Ночи, мера `62ch`, `text-wrap: pretty`): основной текст сутт, статей и комментариев.
- **UI** (`400` / `500`, `0.9375rem`, `1.5`, `tabular-nums` в счётчиках и номерах сутт): навигация, фильтры, поля ввода (`>= 1rem` на тач-устройствах против зума iOS), списки.
- **Label / Metadata** (`600`, `0.8125rem`, `1.35`, `letter-spacing: 0.02em`): метки Никай (ДН 22, МН 10), переводчик, время чтения, номера сносок.

### Named Rules
- **The Night Perceptual Compensation Rule.** В тёмной теме (`night`) светлый текст на тёмном фоне автоматически получает три компенсации: чуть больший интерлиньяж (`1.78` против `1.72`), лёгкую разрядку (`0.008em`) и усиление насыщенности вариативной оси (`font-weight: 420`), чтобы буквы не «расплывались» и не истончались.
- **The Single Rhythm Rule.** Внутри длинных текстов разделение абзацев задаётся вертикальным отступом (`1.1em`), без одновременной красной строки; стихотворные строфы (гатхи) выделяются собственным мягким левым отступом и тонкой книжной вертикальной линией `1px`.
- **The No-Eyebrow Rule.** Над заголовками не ставятся декоративные «брови» (kickers/eyebrows) мелким заглавным шрифтом — заголовок и хлебные крошки говорят сами за себя.

## Layout

Контентная сетка опирается на 3 предсказуемых контейнера:
- **Ширина чтения (`--measure-reading: 62ch`)**: основная колонка сутт и статей (`45–68ch`), гарантирующая комфортное движение взгляда без усталости.
- **Ширина рабочей области (`--container-max: 72rem` / `1152px`)**: каталог Канона, главная страница, шапка и подвал.
- **Узкий фокусный контейнер (`--container-narrow: 46rem` / `736px`)**: страница «С чего начать», FAQ и диалог поиска.

Брейкпоинты: мобильный по умолчанию (`320px+`), планшет (`48rem` / `768px`), десктоп (`64rem` / `1024px`), широкий экран (`80rem` / `1280px`). Боковые поля адаптируются через `clamp(1rem, 3vw, 2rem)` с учётом `env(safe-area-inset-left/right)` при `viewport-fit=cover`. Отступы над заголовками всегда заметно больше отступов под ними (`margin-block-start: 2.25em`, `margin-block-end: 0.65em`) для чёткой группировки.

## Elevation & Depth

Система использует **тональное слоение поверхностей** (`bg` → `surface` → `surface-elevated`) и тонкие `1px` книжные линии вместо декоративных теней. Тени применяются строго функционально — только на всплывающих слоях поверх текста (Popover сносок, `<dialog>` поиска, выпадающее мобильное меню).

### Shadow Vocabulary
- **Popover / Floating Panel** (`--shadow-popover`): мягкая, едва заметная тень со смещением вниз (`0 8px 24px -6px ...`), отделяющая всплывающую сноску от строки сутты.
- **Modal Dialog** (`--shadow-dialog`): глубокая мягкая тень для нативного `<dialog>` быстрого поиска (`0 20px 48px -12px ...`).

### Named Rules
- **The Flat-By-Default Rule.** Обычные блоки, строки каталога и панели в покое не имеют теней — их разделяют тон бумаги и тонкая `1px` линия переплёта.

## Shapes

Книжная сдержанность без острых агрессивных углов и без «игрушечных» чрезмерных скруглений:
- Мелкие элементы, теги Никай и инлайновые кнопки: **мягкий книжный угол** (`0.25rem`–`0.375rem` / `4–6px`).
- Панели, сноски Popover и диалог поиска: **аккуратное скругление** (`0.625rem`–`0.875rem` / `10–14px`).
- Сегментный переключатель тем и фильтры-чипы: **капсула** (`9999px`).
- Линии и разделители: исключительно `1px solid var(--color-border)`; цветные боковые полосы толще `1px` запрещены.

## Components

На этапе `F-02` зафиксированы базовые примитивы (полная библиотека шапки, каталога и читалки реализуется в `F-04`…`F-08`).

### Buttons
- **Shape:** мягкое скругление (`0.375rem`), минимальная высота касания `2.75rem` (`44px`), без фиксированного `height` (используется `min-block-size` для соблюдения WCAG 1.4.12 Text Spacing).
- **Primary:** фон `accent`, текст `accent-ink`, отступы `0.625rem 1.25rem`.
- **Secondary:** фон `surface`, граница `1px solid border-strong`, текст `ink`.
- **Hover / Active / Focus:** `:hover` только внутри `@media (hover: hover) and (pointer: fine)`; мгновенный отклик `:active` (`transform: scale(0.985)` за `100ms ease-out`); явное кольцо `:focus-visible` (`2px solid var(--color-focus-ring)`, `outline-offset: 3px`).

### Theme Switcher (День / Сепия / Ночь)
- **Style:** компактный сегментный переключатель (радиогруппа / кнопки с `aria-pressed`) в капсульной рамке (`surface`, граница `border`), активный сегмент подсвечен `surface-elevated` с чётким контрастом текста.
- **Behavior:** переключение мгновенное (без плавной задержки на частых действиях), сохраняется в `localStorage` под ключом `theravada-theme`, синхронизируется между вкладками по событию `storage` и обновляет `data-theme`, `<meta name="color-scheme">` и `<meta name="theme-color">`. При отсутствии сохранённого выбора следует системной теме ОС.

### Inputs / Fields
- **Style:** фон `surface-elevated`, граница `1px solid border-strong` (контраст `>= 3.1:1`), скругление `0.375rem`, размер шрифта `>= 1rem` (`16px`) на `pointer: coarse` против принудительного зума в iOS Safari.
- **Focus:** чёткое акцентное кольцо `:focus-visible`, без скрытия нативного карета (`caret-color: var(--color-accent)`).

### Browser Surfaces
- Выделение текста (`::selection`), нативные контролы (`accent-color`), полосы прокрутки (`scrollbar-color`, `scrollbar-width: auto`), отступ подчёркивания ссылок (`text-underline-offset: 0.18em`) и тач-отклик (`-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`) полностью согласованы с активной темой.

## Do's and Don'ts

### Do:
- **Do** храните все цвета исключительно в `:root` файла `src/styles/tokens.css` и проверяйте контраст новых пар во всех трёх темах (`day`, `sepia`, `night`).
- **Do** оборачивайте все правила `:hover` в `@media (hover: hover) and (pointer: fine)` и добавляйте `:active` для мгновенного отклика на тач-экранах.
- **Do** используйте единицы `rem` для размеров шрифтов, безразмерные числа для `line-height` и `min-block-size` вместо жёсткого `height` для текстовых элементов.
- **Do** применяйте `100dvh` для мобильных меню/диалогов, `100svh` для первого экрана и `env(safe-area-inset-*)` в связке с `viewport-fit=cover`.
- **Do** оставляйте `user-select: text` (по умолчанию) на всём текстовом контенте сутт и статей, применяя `user-select: none` только на кнопках и контролах интерфейса.

### Don't:
- **Don't** используйте чисто белый `#FFFFFF` или чисто чёрный `#000000` фон, холодные неоновые акценты или градиентный текст.
- **Don't** ставьте декоративные eyebrow-лейблы (kickers) над заголовками, цветные `border-left` толще `1px` или жёсткие оффсетные тени.
- **Don't** блокируйте масштабирование страницы (`user-scalable=no`, `maximum-scale=1`) и не задавайте размер шрифта полей ввода меньше `16px` на мобильных экранах.
- **Don't** применяйте `scrollbar-width: thin`, `text-align: justify` без переносов или глобальный сброс `* { margin: 0; padding: 0; }`.
- **Don't** добавляйте выдуманные цитаты, переводы или декоративные шрифты, не поддерживающие русскую кириллицу и палийскую диакритику.
