function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replaceAll('ё', 'е')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function pluralizeSuttas(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} сутта`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} сутты`;
  return `${count} сутт`;
}

export function initCanonCatalog(): void {
  const root = document.querySelector<HTMLElement>('[data-canon-catalog]');
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-nikaya-tab]'));
  const nikayaPanels = Array.from(root.querySelectorAll<HTMLElement>('[data-nikaya-panel]'));
  const themeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-theme-filter]'));
  const inlineThemeButtons = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-inline-theme]'),
  );
  const searchInput = root.querySelector<HTMLInputElement>('[data-canon-search]');
  const clearInputBtn = root.querySelector<HTMLButtonElement>('[data-canon-clear-input]');
  const resetButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-canon-reset]'));
  const suggestionButtons = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-canon-suggestion]'),
  );
  const statusEl = root.querySelector<HTMLElement>('[data-canon-status]');
  const emptyEl = root.querySelector<HTMLElement>('[data-canon-empty]');
  const listEl = root.querySelector<HTMLElement>('[data-canon-list]');
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-sutta-item]'));

  if (!listEl || !emptyEl || !statusEl || tabs.length === 0) {
    return;
  }

  const validNikayas = new Set(tabs.map((tab) => tab.dataset.nikayaTab ?? 'all'));
  const validThemes = new Set(
    themeButtons
      .map((btn) => btn.dataset.themeFilter)
      .filter((value): value is string => Boolean(value)),
  );

  let activeNikaya = 'all';
  let activeTheme = '';
  let query = '';

  const readStateFromUrl = (): void => {
    const params = new URLSearchParams(window.location.search);
    const paramNikaya = params.get('nikaya') ?? 'all';
    const paramTheme = params.get('theme') ?? '';
    const paramQuery = params.get('q') ?? '';

    activeNikaya = validNikayas.has(paramNikaya) ? paramNikaya : 'all';
    activeTheme = validThemes.has(paramTheme) ? paramTheme : '';
    query = paramQuery;
    if (searchInput) {
      searchInput.value = query;
    }
  };

  const syncUrl = (): void => {
    const url = new URL(window.location.href);
    if (activeNikaya && activeNikaya !== 'all') {
      url.searchParams.set('nikaya', activeNikaya);
    } else {
      url.searchParams.delete('nikaya');
    }

    if (activeTheme) {
      url.searchParams.set('theme', activeTheme);
    } else {
      url.searchParams.delete('theme');
    }

    const trimmedQuery = query.trim();
    if (trimmedQuery) {
      url.searchParams.set('q', trimmedQuery);
    } else {
      url.searchParams.delete('q');
    }

    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  };

  const applyFilters = (shouldSyncUrl = true): void => {
    // 1. Sync Nikaya tabs and context panels
    for (const tab of tabs) {
      const id = tab.dataset.nikayaTab ?? 'all';
      const isSelected = id === activeNikaya;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
    }

    for (const panel of nikayaPanels) {
      const id = panel.dataset.nikayaPanel ?? 'all';
      panel.hidden = id !== activeNikaya;
    }

    // 2. Sync thematic rubricator chips
    for (const btn of themeButtons) {
      const theme = btn.dataset.themeFilter ?? '';
      btn.setAttribute('aria-pressed', String(theme === activeTheme));
    }

    for (const btn of inlineThemeButtons) {
      const theme = btn.dataset.inlineTheme ?? '';
      btn.setAttribute('aria-pressed', String(theme === activeTheme));
    }

    // 3. Filter sutta items
    const normalizedQuery = normalizeText(query);
    const tokens = normalizedQuery ? normalizedQuery.split(' ').filter(Boolean) : [];

    let visibleCount = 0;

    for (const item of items) {
      const itemNikaya = item.dataset.nikaya ?? '';
      const itemThemes = (item.dataset.themes ?? '').split('|').filter(Boolean);
      const itemSearch = item.dataset.search ?? '';

      const matchesNikaya = activeNikaya === 'all' || itemNikaya === activeNikaya;
      const matchesTheme = !activeTheme || itemThemes.includes(activeTheme);
      const matchesQuery =
        tokens.length === 0 || tokens.every((token) => itemSearch.includes(token));

      const visible = matchesNikaya && matchesTheme && matchesQuery;
      item.hidden = !visible;
      if (visible) {
        visibleCount += 1;
      }
    }

    // 4. Sync empty state, input clear button, reset controls, and live region status
    listEl.hidden = visibleCount === 0;
    emptyEl.hidden = visibleCount > 0;

    if (clearInputBtn) {
      clearInputBtn.hidden = query.length === 0;
    }

    const hasActiveFilters = activeNikaya !== 'all' || activeTheme !== '' || query.trim() !== '';
    for (const resetBtn of resetButtons) {
      if (resetBtn.dataset.canonReset === 'toolbar') {
        resetBtn.hidden = !hasActiveFilters;
      }
    }

    const total = items.length;
    if (visibleCount === 0) {
      statusEl.textContent = 'По выбранным фильтрам сутт не найдено';
    } else if (hasActiveFilters) {
      statusEl.textContent = `Показано: ${pluralizeSuttas(visibleCount)} из ${total}`;
    } else {
      statusEl.textContent = `В каталоге прототипа: ${pluralizeSuttas(total)} по всем 5 Никаям`;
    }

    if (shouldSyncUrl) {
      syncUrl();
    }
  };

  const selectNikaya = (nikayaId: string, scrollTab = true): void => {
    if (!validNikayas.has(nikayaId)) return;
    activeNikaya = nikayaId;
    applyFilters(true);

    if (scrollTab) {
      const selectedTab = tabs.find((tab) => tab.dataset.nikayaTab === nikayaId);
      selectedTab?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  const toggleTheme = (themeName: string): void => {
    if (!validThemes.has(themeName)) return;
    activeTheme = activeTheme === themeName ? '' : themeName;
    applyFilters(true);
  };

  const resetAll = (): void => {
    activeNikaya = 'all';
    activeTheme = '';
    query = '';
    if (searchInput) {
      searchInput.value = '';
    }
    applyFilters(true);
  };

  // Tab click & ARIA roving keyboard navigation (ArrowLeft / ArrowRight / Home / End)
  for (let i = 0; i < tabs.length; i += 1) {
    const tab = tabs[i];
    if (!tab) continue;

    tab.addEventListener('click', () => {
      selectNikaya(tab.dataset.nikayaTab ?? 'all');
    });

    tab.addEventListener('keydown', (event: KeyboardEvent) => {
      let nextIndex = -1;
      if (event.key === 'ArrowRight') nextIndex = (i + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (i - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;

      if (nextIndex === -1) return;
      event.preventDefault();
      const targetTab = tabs[nextIndex];
      if (!targetTab) return;
      targetTab.focus();
      selectNikaya(targetTab.dataset.nikayaTab ?? 'all');
    });
  }

  for (const btn of themeButtons) {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.themeFilter ?? '';
      toggleTheme(theme);
    });
  }

  for (const btn of inlineThemeButtons) {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.inlineTheme ?? '';
      toggleTheme(theme);
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      query = searchInput.value;
      applyFilters(true);
    });
  }

  if (clearInputBtn && searchInput) {
    clearInputBtn.addEventListener('click', () => {
      query = '';
      searchInput.value = '';
      applyFilters(true);
      searchInput.focus();
    });
  }

  for (const resetBtn of resetButtons) {
    resetBtn.addEventListener('click', () => {
      resetAll();
      searchInput?.focus();
    });
  }

  for (const suggestionBtn of suggestionButtons) {
    suggestionBtn.addEventListener('click', () => {
      const nextQuery = suggestionBtn.dataset.canonSuggestion ?? '';
      activeNikaya = 'all';
      activeTheme = '';
      query = nextQuery;
      if (searchInput) {
        searchInput.value = nextQuery;
        searchInput.focus();
      }
      applyFilters(true);
    });
  }

  readStateFromUrl();
  applyFilters(false);
}

initCanonCatalog();
