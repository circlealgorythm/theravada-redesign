import type { SearchItem, SearchItemKind } from '../lib/search-index';
import { attachClosedByFallback } from './dialog-utils';

type FilterKind = 'all' | SearchItemKind;

const SUGGESTED_QUERIES = ['Метта', 'Калама', 'Срединный путь', 'С чего начать'] as const;

function normalizeQuery(value: string): string {
  return value
    .toLowerCase()
    .replaceAll('ё', 'е')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreItem(item: SearchItem, tokens: string[], normalizedFull: string): number {
  for (const token of tokens) {
    if (!item.searchText.includes(token)) {
      return -1;
    }
  }

  let score = 10;
  const codeNorm = item.code ? normalizeQuery(item.code) : '';
  const titleNorm = normalizeQuery(item.title);
  const paliNorm = item.paliTitle ? normalizeQuery(item.paliTitle) : '';
  const themesNorm = normalizeQuery(item.themes.join(' '));

  if (codeNorm && codeNorm === normalizedFull) score += 120;
  else if (codeNorm && codeNorm.includes(normalizedFull)) score += 80;

  if (titleNorm.startsWith(normalizedFull)) score += 70;
  else if (titleNorm.includes(normalizedFull)) score += 50;

  if (paliNorm && paliNorm.includes(normalizedFull)) score += 45;
  if (themesNorm.includes(normalizedFull)) score += 35;

  for (const token of tokens) {
    if (titleNorm.includes(token)) score += 18;
    if (codeNorm.includes(token)) score += 20;
    if (paliNorm.includes(token)) score += 14;
    if (themesNorm.includes(token)) score += 12;
  }

  if (item.kind === 'sutta') score += 4;
  else if (item.kind === 'article') score += 2;

  return score;
}

function appendHighlightedText(container: HTMLElement, text: string, rawQuery: string): void {
  const cleanQuery = rawQuery.trim();
  if (!cleanQuery) {
    container.textContent = text;
    return;
  }

  const normalizedQuery = normalizeQuery(cleanQuery);
  const tokens = normalizedQuery.split(' ').filter((t) => t.length >= 2);
  if (tokens.length === 0) {
    container.textContent = text;
    return;
  }

  // Find first matching token range in normalized-aligned string (safe for Russian & Latin)
  const lower = text.toLowerCase().replaceAll('ё', 'е');
  let bestIndex = -1;
  let bestLength = 0;

  for (const token of tokens) {
    const idx = lower.indexOf(token);
    if (idx !== -1 && (bestIndex === -1 || idx < bestIndex)) {
      bestIndex = idx;
      bestLength = token.length;
    }
  }

  if (bestIndex === -1) {
    container.textContent = text;
    return;
  }

  if (bestIndex > 0) {
    container.append(document.createTextNode(text.slice(0, bestIndex)));
  }
  const mark = document.createElement('mark');
  mark.className = 'search-highlight';
  mark.textContent = text.slice(bestIndex, bestIndex + bestLength);
  container.append(mark);
  if (bestIndex + bestLength < text.length) {
    container.append(document.createTextNode(text.slice(bestIndex + bestLength)));
  }
}

function pluralizeMaterials(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} материал`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} материала`;
  return `${count} материалов`;
}

export interface SearchController {
  open: (initialQuery?: string) => void;
  close: () => void;
}

export function initSearchDialog(): SearchController | null {
  const dialog = document.getElementById('site-search-dialog');
  const dataEl = document.getElementById('site-search-data');
  const input = document.getElementById('site-search-input');
  const clearBtn = document.querySelector<HTMLButtonElement>('[data-search-clear]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-search-close]');
  const statusEl = document.querySelector<HTMLElement>('[data-search-status]');
  const resultsEl = document.querySelector<HTMLElement>('[data-search-results]');
  const filterButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-search-filter]'),
  );

  if (
    !(dialog instanceof HTMLDialogElement) ||
    !(input instanceof HTMLInputElement) ||
    !dataEl ||
    !statusEl ||
    !resultsEl
  ) {
    return null;
  }

  let items: SearchItem[] = [];
  try {
    items = JSON.parse(dataEl.textContent || '[]') as SearchItem[];
  } catch {
    items = [];
  }

  attachClosedByFallback(dialog);

  let activeFilter: FilterKind = 'all';

  const getFilteredItems = (query: string): SearchItem[] => {
    const scoped =
      activeFilter === 'all' ? items : items.filter((item) => item.kind === activeFilter);

    const normalized = normalizeQuery(query);
    if (!normalized) {
      return scoped;
    }

    const tokens = normalized.split(' ').filter(Boolean);
    const ranked: Array<{ item: SearchItem; score: number }> = [];

    for (const item of scoped) {
      const score = scoreItem(item, tokens, normalized);
      if (score >= 0) {
        ranked.push({ item, score });
      }
    }

    ranked.sort((a, b) => b.score - a.score);
    return ranked.map((entry) => entry.item);
  };

  const renderEmptyState = (query: string): void => {
    const wrapper = document.createElement('div');
    wrapper.className = 'search-empty';

    const title = document.createElement('p');
    title.className = 'search-empty-title';
    title.textContent = query.trim()
      ? `По запросу «${query.trim()}» ничего не найдено`
      : 'В выбранном разделе пока нет материалов';

    const hint = document.createElement('p');
    hint.className = 'search-empty-hint text-ui';
    hint.textContent =
      'Попробуйте другое слово (например, название сутты, Никаи или тему) либо обратитесь к полному архиву theravada.ru.';

    const suggestions = document.createElement('div');
    suggestions.className = 'search-suggestions';
    suggestions.setAttribute('role', 'group');
    suggestions.setAttribute('aria-label', 'Примеры запросов');

    for (const suggestion of SUGGESTED_QUERIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-suggestion-btn';
      btn.textContent = suggestion;
      btn.addEventListener('click', () => {
        activeFilter = 'all';
        syncFilterButtons();
        input.value = suggestion;
        render();
        input.focus();
      });
      suggestions.append(btn);
    }

    const archiveLink = document.createElement('a');
    archiveLink.className = 'search-archive-link text-ui';
    archiveLink.href = 'https://theravada.ru/Teaching/canon.htm';
    archiveLink.target = '_blank';
    archiveLink.rel = 'noopener noreferrer';
    archiveLink.textContent = 'Перейти к полному каталогу Палийского канона на theravada.ru ↗';

    wrapper.append(title, hint, suggestions, archiveLink);
    resultsEl.replaceChildren(wrapper);
  };

  const render = (): void => {
    const query = input.value;
    if (clearBtn) {
      clearBtn.hidden = query.length === 0;
    }

    const matched = getFilteredItems(query);

    if (query.trim()) {
      statusEl.textContent =
        matched.length > 0
          ? `Найдено: ${pluralizeMaterials(matched.length)} по запросу «${query.trim()}»`
          : `Ничего не найдено по запросу «${query.trim()}»`;
    } else {
      statusEl.textContent = `В библиотеке прототипа: ${pluralizeMaterials(matched.length)}`;
    }

    if (matched.length === 0) {
      renderEmptyState(query);
      return;
    }

    const list = document.createElement('ul');
    list.className = 'search-results-list';
    list.setAttribute('role', 'list');

    for (const item of matched) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'search-result';
      link.href = item.href;

      const topRow = document.createElement('span');
      topRow.className = 'search-result-top';

      const badge = document.createElement('span');
      badge.className = `search-badge search-badge--${item.kind} tabular-nums`;
      badge.textContent = item.code ? item.code : item.kindLabel;
      topRow.append(badge);

      const titleSpan = document.createElement('span');
      titleSpan.className = 'search-result-title';
      appendHighlightedText(titleSpan, item.title, query);
      topRow.append(titleSpan);

      link.append(topRow);

      if (item.paliTitle) {
        const paliSpan = document.createElement('span');
        paliSpan.className = 'search-result-pali pali';
        paliSpan.lang = 'pi';
        appendHighlightedText(paliSpan, item.paliTitle, query);
        link.append(paliSpan);
      }

      const subtitleSpan = document.createElement('span');
      subtitleSpan.className = 'search-result-subtitle';
      appendHighlightedText(subtitleSpan, item.subtitle, query);
      link.append(subtitleSpan);

      const metaSpan = document.createElement('span');
      metaSpan.className = 'search-result-meta text-label';
      metaSpan.textContent =
        item.themes.length > 0 ? `${item.meta} · ${item.themes.slice(0, 2).join(', ')}` : item.meta;
      link.append(metaSpan);

      li.append(link);
      list.append(li);
    }

    resultsEl.replaceChildren(list);
  };

  const syncFilterButtons = (): void => {
    for (const btn of filterButtons) {
      const kind = btn.dataset.searchFilter;
      btn.setAttribute('aria-pressed', String(kind === activeFilter));
    }
  };

  const open = (initialQuery?: string): void => {
    if (typeof initialQuery === 'string') {
      input.value = initialQuery;
    }
    if (!dialog.open) {
      dialog.showModal();
    }
    render();
    input.focus();
    if (input.value) {
      input.select();
    }
  };

  const close = (): void => {
    if (dialog.open) {
      dialog.close();
    }
  };

  input.addEventListener('input', render);

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      render();
      input.focus();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', close);
  }

  for (const btn of filterButtons) {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.searchFilter;
      if (kind === 'all' || kind === 'sutta' || kind === 'article' || kind === 'nikaya') {
        activeFilter = kind;
        syncFilterButtons();
        render();
      }
    });
  }

  // Keyboard navigation across search input and result links
  dialog.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'Enter') {
      return;
    }

    const resultLinks = Array.from(resultsEl.querySelectorAll<HTMLAnchorElement>('.search-result'));
    if (resultLinks.length === 0) {
      return;
    }

    const currentIndex = resultLinks.findIndex((el) => el === document.activeElement);

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % resultLinks.length;
      resultLinks[nextIndex]?.focus();
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (currentIndex <= 0) {
        input.focus();
      } else {
        resultLinks[currentIndex - 1]?.focus();
      }
      return;
    }

    if (event.key === 'Enter' && document.activeElement === input) {
      const firstResult = resultLinks[0];
      if (firstResult) {
        event.preventDefault();
        window.location.assign(firstResult.href);
      }
    }
  });

  // Global keyboard shortcuts: Ctrl+K / Cmd+K (works on both EN and RU layouts via event.code) and /
  document.addEventListener('keydown', (event: KeyboardEvent) => {
    const isCmdK =
      (event.ctrlKey || event.metaKey) &&
      !event.altKey &&
      (event.code === 'KeyK' || event.key.toLowerCase() === 'k');

    if (isCmdK) {
      event.preventDefault();
      if (dialog.open) {
        close();
      } else {
        open();
      }
      return;
    }

    if (
      event.key === '/' &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      !dialog.open
    ) {
      const target = event.target;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        (target instanceof HTMLElement && target.isContentEditable);
      if (!isEditable) {
        event.preventDefault();
        open();
      }
    }
  });

  // Wire all explicit search open triggers on the page
  for (const trigger of document.querySelectorAll<HTMLButtonElement>('[data-search-open]')) {
    trigger.addEventListener('click', () => open());
  }

  syncFilterButtons();
  render();

  return { open, close };
}
