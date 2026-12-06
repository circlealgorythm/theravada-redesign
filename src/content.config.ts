import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const nikayaIdSchema = z.enum(['dn', 'mn', 'sn', 'an', 'kn']);

const footnoteSchema = z.object({
  id: z.number().int().positive(),
  text: z.string().min(1),
});

const faqItemSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
  sourceUrl: z.url().optional(),
});

const suttas = defineCollection({
  loader: glob({ base: './src/content/suttas', pattern: '**/*.md' }),
  schema: z.object({
    code: z.string().min(1),
    nikaya: nikayaIdSchema,
    title: z.string().min(1),
    paliTitle: z.string().min(1),
    subtitle: z.string().min(1),
    translator: z.string().min(1),
    sourceEdition: z.string().min(1),
    revisionDate: z.string().optional(),
    themes: z.array(z.string().min(1)).min(1),
    readingMinutes: z.number().int().positive(),
    hasVerses: z.boolean().default(false),
    featured: z.boolean().default(false),
    legacyUrl: z.string().startsWith('/'),
    originalUrl: z.url(),
    footnotes: z.array(footnoteSchema).default([]),
  }),
});

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(1),
    subtitle: z.string().min(1),
    category: z.string().min(1),
    summary: z.string().min(1),
    readingMinutes: z.number().int().positive(),
    order: z.number().int().nonnegative(),
    legacyUrl: z.string().startsWith('/'),
    originalUrl: z.url(),
    relatedSuttas: z.array(z.string().min(1)).default([]),
    faqItems: z.array(faqItemSchema).default([]),
  }),
});

const nikayas = defineCollection({
  loader: file('src/content/nikayas/nikayas.json'),
  schema: z.object({
    id: nikayaIdSchema,
    shortCode: z.string().min(1),
    name: z.string().min(1),
    paliName: z.string().min(1),
    meaning: z.string().min(1),
    structure: z.string().min(1),
    description: z.string().min(1),
    order: z.number().int().positive(),
    legacyUrl: z.string().startsWith('/'),
    originalUrl: z.url(),
  }),
});

const updates = defineCollection({
  loader: file('src/content/site/updates.json'),
  schema: z.object({
    id: z.string().min(1),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    category: z.enum(['book', 'lectures', 'canon']),
    title: z.string().min(1),
    summary: z.string().min(1),
    originalUrl: z.url(),
  }),
});

const blessings = defineCollection({
  loader: file('src/content/site/blessings.json'),
  schema: z.object({
    id: z.string().min(1),
    author: z.string().min(1),
    role: z.string().min(1),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    dateDisplay: z.string().min(1),
    excerpt: z.string().min(1),
    paragraphs: z.array(z.string().min(1)).min(1),
    legacyUrl: z.string().startsWith('/'),
    originalUrl: z.url(),
  }),
});

export const collections = {
  suttas,
  articles,
  nikayas,
  updates,
  blessings,
};
