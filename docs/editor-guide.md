# Памятка редактора Theravada.ru (обновление контента за 1 минуту)

Сайт собирается в обычные статические HTML-файлы (`dist/`) без баз данных и CMS. Чтобы добавить новую сутту, статью или новость, не нужно править HTML-таблицы и скрипты — достаточно добавить один текстовый файл Markdown (`.md`) или запись в JSON.

## 1. Как добавить новую сутту
1. Создайте файл в папке `src/content/suttas/`, например `mn-10-satipatthana.md` (или сгенерируйте его автоматически из старой `.htm`-страницы командой ниже).
2. Заполните шапку (frontmatter) и вставьте текст перевода в кодировке UTF-8:

```markdown
---
code: "МН 10"
nikaya: "mn"
title: "Сатипаттхана сутта: Основы осознанности"
paliTitle: "Satipaṭṭhāna Sutta"
subtitle: "Краткое описание сутты в 1–2 предложения."
translator: "SV"
sourceEdition: "Majjhima Nikaya by Nyanamoli & Bodhi"
revisionDate: "01.01.2026"
themes:
  - "Осознанность"
  - "Медитация"
readingMinutes: 15
hasVerses: false
featured: false
legacyUrl: "/Teaching/Canon/Suttanta/Texts/mn10-satipatthana-sutta-sv.htm"
originalUrl: "https://theravada.ru/Teaching/Canon/Suttanta/Texts/mn10-satipatthana-sutta-sv.htm"
footnotes:
  - id: 1
    text: "Текст примечания переводчика."
---

## Название раздела

Основной текст сутты со сноской<sup>[1](#fn-1)</sup>.
```

## 2. Как перенести старую `.htm`-страницу автоматически
Выполните в терминале:
```bash
node scripts/migrate-sample.mjs \
  --url https://theravada.ru/Teaching/Canon/Suttanta/Texts/mn61-ambalatthika-rahulovada-sutta-sv.htm \
  --out src/content/suttas/mn-61-sample.md
```
Скрипт сам перекодирует `windows-1251 -> UTF-8`, очистит устаревшие теги `<font>` и `<table>`, соберёт примечания и напечатает готовую строку 301-редиректа для `public/.htaccess` и `vercel.json`.

## 3. Как добавить новость или обновление
Откройте `src/content/site/updates.json` и добавьте новую запись в начало массива (категории: `"book"`, `"lectures"`, `"canon"`).

## 4. Как проверить и пересобрать сайт
```bash
pnpm astro check
pnpm build
```
Готовые статические файлы появятся в папке `dist/` — их можно залить на любой обычный хостинг (включая текущий сервер `theravada.ru` по FTP/SFTP вместе с `dist/.htaccess`) или запушить в `main` для автоматического деплоя.
