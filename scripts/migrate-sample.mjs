#!/usr/bin/env node
/**
 * Prototype migration utility: theravada.ru legacy windows-1251 HTML -> Astro UTF-8 Markdown.
 *
 * Uses zero external dependencies (Node >= 22 built-in TextDecoder('windows-1251') + https).
 * Uses a single keep-alive socket with retries because theravada.ru rate-limits parallel bursts,
 * and strips unclosed legacy Dreamweaver <font> tags before extracting paragraphs & footnotes.
 *
 * Usage:
 *   node scripts/migrate-sample.mjs --url https://theravada.ru/Teaching/Canon/Suttanta/Texts/mn61-ambalatthika-rahulovada-sutta-sv.htm
 *   node scripts/migrate-sample.mjs --url <URL> --out <output.md> --nikaya mn --code "МН 61"
 *   node scripts/migrate-sample.mjs --file <local.htm> --legacy-url /Teaching/...htm --out <output.md>
 */

import { Buffer } from 'node:buffer';
import fs from 'node:fs';
import https from 'node:https';
import path from 'node:path';

const DEFAULT_URL =
  'https://theravada.ru/Teaching/Canon/Suttanta/Texts/mn61-ambalatthika-rahulovada-sutta-sv.htm';

const HTML_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  laquo: '«',
  raquo: '»',
  ndash: '–',
  mdash: '—',
  hellip: '…',
  copy: '©',
  bull: '•',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  bdquo: '„',
};

function parseArgs(argv) {
  const args = {
    url: DEFAULT_URL,
    file: null,
    out: null,
    nikaya: null,
    code: null,
    legacyUrl: null,
    dryRun: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--url' && argv[i + 1]) args.url = argv[++i];
    else if (token === '--file' && argv[i + 1]) args.file = argv[++i];
    else if (token === '--out' && argv[i + 1]) args.out = argv[++i];
    else if (token === '--nikaya' && argv[i + 1]) args.nikaya = argv[++i];
    else if (token === '--code' && argv[i + 1]) args.code = argv[++i];
    else if (token === '--legacy-url' && argv[i + 1]) args.legacyUrl = argv[++i];
    else if (token === '--dry-run') args.dryRun = true;
    else if (token === '--help' || token === '-h') {
      console.log(
        'Usage: node scripts/migrate-sample.mjs [--url <theravada.ru URL> | --file <local.htm>] [--out <file.md>] [--dry-run]',
      );
      process.exit(0);
    }
  }
  return args;
}

function fetchWindows1251(url, retries = 3) {
  const agent = new https.Agent({ keepAlive: true, maxSockets: 1 });
  return new Promise((resolve, reject) => {
    const attempt = (left) => {
      const req = https.get(
        url,
        {
          agent,
          headers: {
            'User-Agent': 'TheravadaRedesignMigrator/1.0 (+https://theravada.ru/)',
            Accept: 'text/html,application/xhtml+xml',
          },
          timeout: 15000,
        },
        (res) => {
          if (
            res.statusCode &&
            res.statusCode >= 300 &&
            res.statusCode < 400 &&
            res.headers.location
          ) {
            const redirected = new URL(res.headers.location, url).toString();
            res.resume();
            fetchWindows1251(redirected, left).then(resolve, reject);
            return;
          }
          if (res.statusCode !== 200) {
            res.resume();
            if (left > 1) {
              setTimeout(() => attempt(left - 1), 1200);
              return;
            }
            reject(new Error(`HTTP ${res.statusCode} fetching ${url}`));
            return;
          }
          const chunks = [];
          res.on('data', (chunk) => chunks.push(chunk));
          res.on('end', () => {
            agent.destroy();
            const buffer = Buffer.concat(chunks);
            resolve(new TextDecoder('windows-1251').decode(buffer));
          });
        },
      );
      req.on('timeout', () => req.destroy(new Error('Request timeout')));
      req.on('error', (err) => {
        if (left > 1) {
          setTimeout(() => attempt(left - 1), 1500);
          return;
        }
        agent.destroy();
        reject(err);
      });
    };
    attempt(retries);
  });
}

function decodeHtmlEntities(input) {
  return input
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&([a-zA-Z]+);/g, (full, name) => HTML_ENTITIES[name] ?? full);
}

function cleanText(rawHtml) {
  return decodeHtmlEntities(
    rawHtml
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/\r\n/g, '\n')
      .replace(/[ \t\u00a0]+/g, ' ')
      .replace(/\s*\n\s*/g, ' ')
      .trim(),
  );
}

function inferNikayaAndCode(legacyUrl, titleText) {
  const lower = legacyUrl.toLowerCase();
  const map = [
    { prefix: 'dn', id: 'dn', ru: 'ДН' },
    { prefix: 'mn', id: 'mn', ru: 'МН' },
    { prefix: 'sn', id: 'sn', ru: 'СН' },
    { prefix: 'an', id: 'an', ru: 'АН' },
    { prefix: 'snp', id: 'kn', ru: 'Снп' },
  ];
  for (const item of map) {
    const match = lower.match(new RegExp(`/${item.prefix}(\\d+(?:_\\d+)?)`));
    if (match) {
      return {
        nikaya: item.id,
        code: `${item.ru} ${match[1].replace('_', '.')}`,
      };
    }
  }
  const titleCode = titleText.match(/\b(ДН|МН|СН|АН|Снп)\s*\d+(?:\.\d+)?/);
  return {
    nikaya: 'mn',
    code: titleCode ? titleCode[0] : 'Сутта',
  };
}

function convertLegacyHtmlToAstroMarkdown(rawHtml, originalUrl, legacyUrl, overrides = {}) {
  // Strip unclosed Dreamweaver <font>/<span> tags and scripts/styles before structural extraction
  const sanitized = rawHtml
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/<\/?(?:font|span|o:p)\b[^>]*>/gi, '');

  const rawTitle = sanitized.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '';
  const cleanedDocTitle = cleanText(rawTitle).replace(/\s*::.*$/, '').trim();

  const inferred = inferNikayaAndCode(legacyUrl, cleanedDocTitle);
  const nikaya = overrides.nikaya ?? inferred.nikaya;
  const code = overrides.code ?? inferred.code;

  const translatorMatch = sanitized.match(/Перевод\s+с\s+[^:]+:\s*([^<\n]+)/i);
  const translator = translatorMatch ? cleanText(translatorMatch[1]) : 'SV';

  const sourceMatch = sanitized.match(/источник:\s*(?:<br\s*\/?>|\s)*([^<\n]+)/i);
  const sourceEdition = sourceMatch
    ? cleanText(sourceMatch[1]).replace(/^["«]|["»]$/g, '').trim()
    : 'theravada.ru';

  const revisionMatch = sanitized.match(/редакция\s+перевода:\s*([0-9.]+)/i);
  const revisionDate = revisionMatch ? revisionMatch[1].trim() : undefined;

  // Extract footnotes: theravada.ru uses <a name="linkN"></a>...</td> at the bottom
  const footnotes = [];
  const fnRowRegex = /<a\s+name=["']?link(\d+)["']?[^>]*>[\s\S]*?<\/a>([\s\S]*?)<\/td>/gi;
  let fnMatch;
  while ((fnMatch = fnRowRegex.exec(sanitized)) !== null) {
    const id = Number.parseInt(fnMatch[1], 10);
    const text = cleanText(fnMatch[2]);
    if (!Number.isNaN(id) && text.length > 0 && !footnotes.some((f) => f.id === id)) {
      footnotes.push({ id, text });
    }
  }
  footnotes.sort((a, b) => a.id - b.id);

  // Extract main text slice before translator metadata / footnote tables at the bottom
  const firstDivPos = sanitized.search(/<div\s+class=["']?a["']?/i);
  const searchAfter = firstDivPos > 0 ? firstDivPos : 0;
  const tail = sanitized.slice(searchAfter);
  const cutoffCandidates = [
    tail.search(/редакция\s+перевода:/i),
    tail.search(/Перевод\s+с\s+/i),
    tail.search(/<a\s+name=["']?link1["']?/i),
  ]
    .filter((idx) => idx > 0)
    .map((idx) => searchAfter + idx);
  const mainEndIdx = cutoffCandidates.length > 0 ? Math.min(...cutoffCandidates) : sanitized.length;
  const mainSlice = sanitized.slice(0, mainEndIdx);

  const bodyBlocks = [];
  const referencedFootnoteIds = new Set();

  const normalizeInlineRefs = (fragment) =>
    fragment.replace(
      /<sup>\s*<a[^>]*href=["']#(?:link)?(\d+)["'][^>]*>[\s\S]*?<\/a>\s*<\/sup>|<a[^>]*href=["']#(?:link)?(\d+)["'][^>]*>\s*(?:\[\s*)?(\d+)(?:\s*\])?\s*<\/a>/gi,
      (_, supId, bareId) => {
        const id = Number.parseInt(supId ?? bareId, 10);
        if (!Number.isNaN(id)) {
          referencedFootnoteIds.add(id);
          return `<sup>[${id}](#fn-${id})</sup>`;
        }
        return '';
      },
    );

  // Preserve <sup>[N](#fn-N)</sup> markers while stripping other HTML tags inside body text
  const cleanBodyText = (rawHtmlBlock) => {
    const withPlaceholder = normalizeInlineRefs(rawHtmlBlock).replace(
      /<sup>\[(\d+)\]\(#fn-(\d+)\)<\/sup>/g,
      '__FN_REF_$1__',
    );
    return cleanText(withPlaceholder).replace(/__FN_REF_(\d+)__/g, '<sup>[$1](#fn-$1)</sup>');
  };

  // Capture drop-cap opening paragraph before the first <div class=a> if present
  const firstDivIdx = mainSlice.search(/<div\s+class=["']?a["']?/i);
  if (firstDivIdx > 0) {
    const beforeDiv = mainSlice.slice(0, firstDivIdx);
    const openingMatch = beforeDiv.match(
      /(?:<b>\s*)?(?:<a\s+name=["']?1["']?[^>]*><\/a>\s*)?([А-ЯЁ])\s*<\/b>([\s\S]*)$/i,
    );
    if (openingMatch) {
      const openingText = cleanBodyText(`${openingMatch[1]}${openingMatch[2]}`);
      if (openingText.length > 20) {
        bodyBlocks.push(openingText);
      }
    }
  }

  // Capture all <div class=a> paragraphs and bold section subheadings
  const divRegex = /<div\s+class=["']?a["']?[^>]*>([\s\S]*?)<\/div>/gi;
  let divMatch;
  while ((divMatch = divRegex.exec(mainSlice)) !== null) {
    const rawInner = divMatch[1];
    const text = cleanBodyText(rawInner);
    if (!text) continue;
    const strippedBr = rawInner.replace(/<br\s*\/?>/gi, '').trim();
    if (/^<b>[\s\S]+<\/b>$/i.test(strippedBr) && text.length < 100) {
      bodyBlocks.push(`## ${text}`);
    } else {
      bodyBlocks.push(text);
    }
  }

  const wordCount = bodyBlocks.join(' ').split(/\s+/).filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.round(wordCount / 180));

  const slugBase = path
    .basename(legacyUrl, path.extname(legacyUrl))
    .toLowerCase()
    .replace(/_/g, '-')
    .replace(/-sutta-(sv|sirkin|ivakhnenko)$/i, '')
    .replace(/[^a-z0-9-]+/g, '-');

  const yamlEscape = (value) => JSON.stringify(String(value));

  const frontmatterLines = [
    '---',
    `code: ${yamlEscape(code)}`,
    `nikaya: ${yamlEscape(nikaya)}`,
    `title: ${yamlEscape(cleanedDocTitle || code)}`,
    `paliTitle: ${yamlEscape(slugBase)}`,
    `subtitle: ${yamlEscape(`Перевод с theravada.ru (${code}).`)}`,
    `translator: ${yamlEscape(translator)}`,
    `sourceEdition: ${yamlEscape(sourceEdition)}`,
    ...(revisionDate ? [`revisionDate: ${yamlEscape(revisionDate)}`] : []),
    'themes:',
    '  - "Палийский канон"',
    `readingMinutes: ${readingMinutes}`,
    'hasVerses: false',
    'featured: false',
    `legacyUrl: ${yamlEscape(legacyUrl)}`,
    `originalUrl: ${yamlEscape(originalUrl)}`,
    ...(footnotes.length > 0
      ? [
          'footnotes:',
          ...footnotes.flatMap((fn) => [`  - id: ${fn.id}`, `    text: ${yamlEscape(fn.text)}`]),
        ]
      : ['footnotes: []']),
    '---',
  ];

  const markdown = `${frontmatterLines.join('\n')}\n\n${bodyBlocks.join('\n\n')}\n`;

  const footnoteIdSet = new Set(footnotes.map((f) => f.id));
  const missingInFrontmatter = [...referencedFootnoteIds].filter((id) => !footnoteIdSet.has(id));

  return {
    slug: slugBase,
    code,
    nikaya,
    title: cleanedDocTitle,
    translator,
    sourceEdition,
    revisionDate,
    paragraphs: bodyBlocks.length,
    wordCount,
    readingMinutes,
    footnotesCount: footnotes.length,
    referencedFootnotesCount: referencedFootnoteIds.size,
    missingInFrontmatter,
    redirectVercel: {
      source: legacyUrl,
      destination: `/canon/${slugBase}`,
      statusCode: 301,
    },
    redirectApache: `RewriteRule ^${legacyUrl.replace(/^\//, '').replace(/\./g, '\\.')}$ /canon/${slugBase} [R=301,L,NC]`,
    markdown,
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  let rawHtml;
  let originalUrl = args.url;
  let legacyUrl = args.legacyUrl;

  if (args.file) {
    const buffer = fs.readFileSync(args.file);
    rawHtml = new TextDecoder('windows-1251').decode(buffer);
    legacyUrl = legacyUrl ?? `/${path.basename(args.file)}`;
  } else {
    rawHtml = await fetchWindows1251(originalUrl);
    const parsedUrl = new URL(originalUrl);
    legacyUrl = legacyUrl ?? parsedUrl.pathname;
  }

  const result = convertLegacyHtmlToAstroMarkdown(rawHtml, originalUrl, legacyUrl, {
    nikaya: args.nikaya ?? undefined,
    code: args.code ?? undefined,
  });

  if (args.out && !args.dryRun) {
    fs.mkdirSync(path.dirname(args.out), { recursive: true });
    fs.writeFileSync(args.out, result.markdown, 'utf8');
  }

  console.log(
    JSON.stringify(
      {
        status: 'ok',
        source: args.file ?? originalUrl,
        legacyUrl,
        slug: result.slug,
        code: result.code,
        nikaya: result.nikaya,
        title: result.title,
        translator: result.translator,
        sourceEdition: result.sourceEdition,
        revisionDate: result.revisionDate ?? null,
        paragraphs: result.paragraphs,
        wordCount: result.wordCount,
        readingMinutes: result.readingMinutes,
        footnotesCount: result.footnotesCount,
        referencedFootnotesCount: result.referencedFootnotesCount,
        missingInFrontmatter: result.missingInFrontmatter,
        writtenTo: args.out && !args.dryRun ? args.out : null,
        redirectVercel: result.redirectVercel,
        redirectApache: result.redirectApache,
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error('[migrate-sample] Failed:', err.message);
  process.exit(1);
});
