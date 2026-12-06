import { getCollection } from 'astro:content';
import { withBase } from './urls';

export type SearchItemKind = 'sutta' | 'article' | 'nikaya';

export interface SearchItem {
  id: string;
  kind: SearchItemKind;
  kindLabel: string;
  code?: string;
  title: string;
  paliTitle?: string;
  subtitle: string;
  href: string;
  meta: string;
  themes: string[];
  searchText: string;
}

const NIKAYA_NAMES: Readonly<Record<string, string>> = {
  dn: 'Дигха Никая',
  mn: 'Мадджхима Никая',
  sn: 'Саньютта Никая',
  an: 'Ангуттара Никая',
  kn: 'Кхуддака Никая',
};

export function normalizeSearchString(value: string): string {
  return value
    .toLowerCase()
    .replaceAll('ё', 'е')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function buildSearchIndex(): Promise<SearchItem[]> {
  const [suttas, articles, nikayas] = await Promise.all([
    getCollection('suttas'),
    getCollection('articles'),
    getCollection('nikayas'),
  ]);

  const suttaItems: SearchItem[] = suttas
    .sort((a, b) => a.data.code.localeCompare(b.data.code, 'ru'))
    .map((entry) => {
      const nikayaName = NIKAYA_NAMES[entry.data.nikaya] ?? entry.data.nikaya.toUpperCase();
      const parts = [
        entry.data.code,
        entry.data.title,
        entry.data.paliTitle,
        entry.data.subtitle,
        entry.data.translator,
        nikayaName,
        ...entry.data.themes,
      ];
      return {
        id: `sutta:${entry.id}`,
        kind: 'sutta',
        kindLabel: 'Сутта',
        code: entry.data.code,
        title: entry.data.title,
        paliTitle: entry.data.paliTitle,
        subtitle: entry.data.subtitle,
        href: withBase(`/canon/${entry.id}`),
        meta: `${nikayaName} · ${entry.data.readingMinutes} мин · пер. ${entry.data.translator}`,
        themes: entry.data.themes,
        searchText: normalizeSearchString(parts.join(' ')),
      };
    });

  const articleItems: SearchItem[] = articles
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => {
      const href =
        entry.id === 's-chego-nachat'
          ? withBase('/start')
          : withBase(`/articles/${entry.id}`);
      const faqText = entry.data.faqItems.map((item) => `${item.question} ${item.answer}`).join(' ');
      const parts = [
        entry.data.title,
        entry.data.subtitle,
        entry.data.category,
        entry.data.summary,
        faqText,
      ];
      return {
        id: `article:${entry.id}`,
        kind: 'article',
        kindLabel: 'Статья',
        title: entry.data.title,
        subtitle: entry.data.subtitle,
        href,
        meta: `${entry.data.category} · ${entry.data.readingMinutes} мин`,
        themes: [entry.data.category],
        searchText: normalizeSearchString(parts.join(' ')),
      };
    });

  const nikayaItems: SearchItem[] = nikayas
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => {
      const parts = [
        entry.data.shortCode,
        entry.data.name,
        entry.data.paliName,
        entry.data.meaning,
        entry.data.structure,
        entry.data.description,
      ];
      return {
        id: `nikaya:${entry.data.id}`,
        kind: 'nikaya',
        kindLabel: 'Никая',
        code: entry.data.shortCode,
        title: entry.data.name,
        paliTitle: entry.data.paliName,
        subtitle: `${entry.data.meaning} — ${entry.data.structure}`,
        href: withBase(`/canon?nikaya=${entry.data.id}`),
        meta: entry.data.structure,
        themes: ['Палийский канон', entry.data.meaning],
        searchText: normalizeSearchString(parts.join(' ')),
      };
    });

  return [...suttaItems, ...articleItems, ...nikayaItems];
}
