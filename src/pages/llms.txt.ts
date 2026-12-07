import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { toAbsoluteUrl } from '../lib/seo';

export const GET: APIRoute = async ({ site }) => {
  const [nikayas, suttas, articles] = await Promise.all([
    getCollection('nikayas'),
    getCollection('suttas'),
    getCollection('articles'),
  ]);

  const sortedNikayas = [...nikayas].sort((a, b) => a.data.order - b.data.order);
  const sortedSuttas = [...suttas].sort((a, b) => a.data.code.localeCompare(b.data.code, 'ru'));
  const sortedArticles = [...articles].sort((a, b) => a.data.order - b.data.order);

  const lines: string[] = [
    '# Тхеравада.ру (Theravada.ru)',
    '',
    '> Русскоязычная библиотека буддизма традиции Тхеравады: переводы сутт Палийского канона (Сутта-Питака) с комментариями, вводное руководство «С чего начать», частые вопросы и хроника изданий.',
    '',
    '## Основные разделы',
    `- [Главная страница](${toAbsoluteUrl('/', site)}): вход в библиотеку, пять Никай, обновления 2026 года и благословения Учителей.`,
    `- [Каталог Палийского канона](${toAbsoluteUrl('/canon', site)}): фильтрация по пяти Никаям (ДН, МН, СН, АН, КН), темам и палийским названиям.`,
    `- [История и современность](${toAbsoluteUrl('/history', site)}): хронология буддизма Тхеравады, временная шкала буддийских традиций и подразделы истории.`,
    `- [С чего начать изучение](${toAbsoluteUrl('/start', site)}): восемь последовательных шагов знакомства с буддизмом Тхеравады и ответы на частые вопросы.`,
    `- [О нас и контакты](${toAbsoluteUrl('/about', site)}): Санкт-Петербургская община буддистов Тхеравады, контакты редакции и реквизиты поддержки.`,
    `- [Галерея и фотоархив](${toAbsoluteUrl('/gallery', site)}): архивные фотографии святых мест Индии, монастырей и соборов, аудио, видео и каталог фотоальбомов.`,
    '',
    '## Пять Никай Сутта-Питаки',
    ...sortedNikayas.map(
      (n) =>
        `- [${n.data.shortCode} · ${n.data.name} (${n.data.paliName})](${toAbsoluteUrl(`/canon?nikaya=${n.data.id}`, site)}): ${n.data.meaning} — ${n.data.structure}.`,
    ),
    '',
    '## Сутты в прототипе (полные тексты с примечаниями)',
    ...sortedSuttas.map(
      (s) =>
        `- [${s.data.code} · ${s.data.title} (${s.data.paliTitle})](${toAbsoluteUrl(`/canon/${s.id}`, site)}): ${s.data.subtitle} Перевод: ${s.data.translator}. Оригинал: ${s.data.originalUrl}`,
    ),
    '',
    '## Вводные статьи и FAQ',
    ...sortedArticles.map((a) => {
      const path = a.id === 's-chego-nachat' ? '/start' : `/articles/${a.id}`;
      return `- [${a.data.title}](${toAbsoluteUrl(path, site)}): ${a.data.summary}`;
    }),
    '',
    '## Первоисточник',
    '- Официальный архив: https://theravada.ru/',
    '- Форум Буддизма Тхеравады: http://www.forum.theravada.ru/',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
