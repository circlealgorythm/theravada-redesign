import { withBase } from './urls';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export type JsonLdObject = Record<string, unknown>;

export const SITE_NAME = 'Тхеравада.ру';
export const SITE_DEFAULT_URL = 'https://theravada.ru';
export const SITE_OG_IMAGE_PATH = '/og-cover.png';

export function toAbsoluteUrl(path: string, site: URL | undefined): string {
  const baseOrigin = site ?? new URL(SITE_DEFAULT_URL);
  const resolvedPath = path.startsWith('http://') || path.startsWith('https://') ? path : withBase(path);
  return new URL(resolvedPath, baseOrigin).toString();
}

export function buildPublisherSchema(site: URL | undefined): JsonLdObject {
  return {
    '@type': 'Organization',
    name: SITE_NAME,
    url: toAbsoluteUrl('/', site),
  };
}

export function buildBreadcrumbSchema(
  items: readonly BreadcrumbItem[],
  site: URL | undefined,
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path, site),
    })),
  };
}

export function buildWebsiteSchema(site: URL | undefined, description: string): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: 'Theravada.ru',
    url: toAbsoluteUrl('/', site),
    inLanguage: 'ru',
    description,
    publisher: buildPublisherSchema(site),
  };
}

export function buildCanonBookSchema(
  site: URL | undefined,
  nikayas: readonly { name: string; paliName: string; id: string }[],
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: 'Палийский канон — Сутта-Питака',
    alternateName: 'Sutta Piṭaka (Tipiṭaka)',
    url: toAbsoluteUrl('/canon', site),
    inLanguage: 'ru',
    bookFormat: 'https://schema.org/EBook',
    publisher: buildPublisherSchema(site),
    hasPart: nikayas.map((nikaya) => ({
      '@type': 'Book',
      name: nikaya.name,
      alternateName: nikaya.paliName,
      url: toAbsoluteUrl(`/canon?nikaya=${encodeURIComponent(nikaya.id)}`, site),
      inLanguage: 'ru',
    })),
  };
}

export interface SuttaSchemaInput {
  slug: string;
  code: string;
  title: string;
  paliTitle: string;
  subtitle: string;
  translator: string;
  sourceEdition: string;
  nikayaName: string;
  nikayaId: string;
  themes: readonly string[];
  originalUrl: string;
}

export function buildSuttaSchema(input: SuttaSchemaInput, site: URL | undefined): JsonLdObject {
  const url = toAbsoluteUrl(`/canon/${input.slug}`, site);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#sutta`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    headline: `${input.code} · ${input.title}`,
    alternativeHeadline: input.paliTitle,
    description: input.subtitle,
    inLanguage: 'ru',
    url,
    sameAs: input.originalUrl,
    keywords: input.themes.join(', '),
    translator: {
      '@type': 'Person',
      name: input.translator,
    },
    isPartOf: {
      '@type': 'Book',
      name: `Палийский канон — ${input.nikayaName}`,
      url: toAbsoluteUrl(`/canon?nikaya=${encodeURIComponent(input.nikayaId)}`, site),
    },
    citation: input.sourceEdition,
    publisher: buildPublisherSchema(site),
    image: toAbsoluteUrl(SITE_OG_IMAGE_PATH, site),
  };
}

export interface ArticleSchemaInput {
  canonicalPath: string;
  title: string;
  subtitle: string;
  summary: string;
  category: string;
  originalUrl: string;
}

export function buildArticleSchema(input: ArticleSchemaInput, site: URL | undefined): JsonLdObject {
  const url = toAbsoluteUrl(input.canonicalPath, site);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    headline: input.title,
    alternativeHeadline: input.subtitle,
    description: input.summary,
    articleSection: input.category,
    inLanguage: 'ru',
    url,
    sameAs: input.originalUrl,
    publisher: buildPublisherSchema(site),
    image: toAbsoluteUrl(SITE_OG_IMAGE_PATH, site),
  };
}

export function buildFaqSchema(
  faqItems: readonly { question: string; answer: string }[],
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
