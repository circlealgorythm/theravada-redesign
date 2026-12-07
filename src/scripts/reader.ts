export interface ReaderPreferences {
  fontScale: number;
  lineHeightOffset: number;
}

interface FootnoteEntry {
  id: number;
  text: string;
}

const READER_PREFS_KEY = 'theravada-reader-prefs';
const FONT_SCALES = [0.9, 1, 1.1, 1.2, 1.3] as const;
const SPACING_STANDARD = 0;
const SPACING_RELAXED = 0.16;

const DEFAULT_PREFS: ReaderPreferences = {
  fontScale: 1,
  lineHeightOffset: SPACING_STANDARD,
};

function clampFontScale(value: number): number {
  let closest: number = FONT_SCALES[1];
  let minDiff = Infinity;
  for (const step of FONT_SCALES) {
    const diff = Math.abs(step - value);
    if (diff < minDiff) {
      minDiff = diff;
      closest = step;
    }
  }
  return closest;
}

function normalizeSpacing(value: number): number {
  return value >= 0.08 ? SPACING_RELAXED : SPACING_STANDARD;
}

function readStoredPrefs(): ReaderPreferences {
  try {
    const raw = window.localStorage.getItem(READER_PREFS_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return { ...DEFAULT_PREFS };
    const record = parsed as Record<string, unknown>;
    const fontScale =
      typeof record.fontScale === 'number' ? clampFontScale(record.fontScale) : DEFAULT_PREFS.fontScale;
    const lineHeightOffset =
      typeof record.lineHeightOffset === 'number'
        ? normalizeSpacing(record.lineHeightOffset)
        : DEFAULT_PREFS.lineHeightOffset;
    return { fontScale, lineHeightOffset };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

function savePrefs(prefs: ReaderPreferences): void {
  try {
    window.localStorage.setItem(READER_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Continue applying settings for current session when storage is unavailable
  }
}

function applyPrefsToRoot(prefs: ReaderPreferences): void {
  const root = document.documentElement;
  root.style.setProperty('--reader-font-scale', String(prefs.fontScale));
  root.style.setProperty('--reader-line-height-offset', String(prefs.lineHeightOffset));
}

function initToolbarKeyboardFallback(toolbar: HTMLElement): void {
  if ('focusGroup' in HTMLElement.prototype) return;

  const getItems = (): HTMLButtonElement[] =>
    Array.from(toolbar.querySelectorAll<HTMLButtonElement>('button')).filter(
      (btn) => !btn.disabled && btn.offsetParent !== null,
    );

  const items = getItems();
  if (items.length === 0) return;

  items.forEach((btn, idx) => {
    btn.tabIndex = idx === 0 ? 0 : -1;
  });

  toolbar.addEventListener('focusin', (event: FocusEvent) => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const currentItems = getItems();
    if (!currentItems.includes(target)) return;
    for (const btn of currentItems) {
      btn.tabIndex = btn === target ? 0 : -1;
    }
  });

  toolbar.addEventListener('keydown', (event: KeyboardEvent) => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const currentItems = getItems();
    const index = currentItems.indexOf(target);
    if (index === -1) return;

    const rtl = window.getComputedStyle(toolbar).direction === 'rtl';
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + (rtl ? -1 : 1) + currentItems.length) % currentItems.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index + (rtl ? 1 : -1) + currentItems.length) % currentItems.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = currentItems.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextBtn = currentItems[nextIndex];
    for (const btn of currentItems) {
      btn.tabIndex = btn === nextBtn ? 0 : -1;
    }
    nextBtn.focus();
  });
}

function initReaderSettings(): void {
  const toolbar = document.querySelector<HTMLElement>('[data-reader-toolbar]');
  if (!toolbar) return;

  const decreaseBtn = toolbar.querySelector<HTMLButtonElement>('[data-reader-font="decrease"]');
  const resetBtn = toolbar.querySelector<HTMLButtonElement>('[data-reader-font="reset"]');
  const increaseBtn = toolbar.querySelector<HTMLButtonElement>('[data-reader-font="increase"]');
  const scaleValueEl = toolbar.querySelector<HTMLElement>('[data-reader-scale-value]');
  const spacingStandardBtn = toolbar.querySelector<HTMLButtonElement>(
    '[data-reader-spacing="standard"]',
  );
  const spacingRelaxedBtn = toolbar.querySelector<HTMLButtonElement>(
    '[data-reader-spacing="relaxed"]',
  );
  const printBtn = toolbar.querySelector<HTMLButtonElement>('[data-reader-print]');
  const statusEl = document.querySelector<HTMLElement>('[data-reader-status]');

  let prefs = readStoredPrefs();

  const announce = (message: string): void => {
    if (statusEl) {
      statusEl.textContent = message;
    }
  };

  const renderControls = (): void => {
    applyPrefsToRoot(prefs);
    const percent = Math.round(prefs.fontScale * 100);
    if (scaleValueEl) {
      scaleValueEl.textContent = `${percent}%`;
    }

    const scaleIndex = FONT_SCALES.indexOf(prefs.fontScale as (typeof FONT_SCALES)[number]);
    const isMin = scaleIndex <= 0;
    const isMax = scaleIndex >= FONT_SCALES.length - 1;

    decreaseBtn?.setAttribute('aria-disabled', String(isMin));
    increaseBtn?.setAttribute('aria-disabled', String(isMax));
    resetBtn?.setAttribute('aria-label', `Сбросить размер шрифта (сейчас ${percent}%)`);

    const isRelaxed = prefs.lineHeightOffset === SPACING_RELAXED;
    spacingStandardBtn?.setAttribute('aria-pressed', String(!isRelaxed));
    spacingRelaxedBtn?.setAttribute('aria-pressed', String(isRelaxed));
  };

  const updatePrefs = (next: ReaderPreferences, message: string): void => {
    prefs = next;
    savePrefs(prefs);
    renderControls();
    announce(message);
  };

  decreaseBtn?.addEventListener('click', () => {
    if (decreaseBtn.getAttribute('aria-disabled') === 'true') return;
    const idx = FONT_SCALES.indexOf(prefs.fontScale as (typeof FONT_SCALES)[number]);
    if (idx > 0) {
      const nextScale = FONT_SCALES[idx - 1];
      updatePrefs(
        { ...prefs, fontScale: nextScale },
        `Размер шрифта: ${Math.round(nextScale * 100)}%`,
      );
    }
  });

  increaseBtn?.addEventListener('click', () => {
    if (increaseBtn.getAttribute('aria-disabled') === 'true') return;
    const idx = FONT_SCALES.indexOf(prefs.fontScale as (typeof FONT_SCALES)[number]);
    if (idx < FONT_SCALES.length - 1) {
      const nextScale = FONT_SCALES[idx + 1];
      updatePrefs(
        { ...prefs, fontScale: nextScale },
        `Размер шрифта: ${Math.round(nextScale * 100)}%`,
      );
    }
  });

  resetBtn?.addEventListener('click', () => {
    updatePrefs({ ...prefs, fontScale: 1 }, 'Размер шрифта сброшен: 100%');
  });

  spacingStandardBtn?.addEventListener('click', () => {
    updatePrefs({ ...prefs, lineHeightOffset: SPACING_STANDARD }, 'Межстрочный интервал: обычный');
  });

  spacingRelaxedBtn?.addEventListener('click', () => {
    updatePrefs(
      { ...prefs, lineHeightOffset: SPACING_RELAXED },
      'Межстрочный интервал: просторный',
    );
  });

  printBtn?.addEventListener('click', () => {
    window.print();
  });

  window.addEventListener('storage', (event: StorageEvent) => {
    if (event.key !== READER_PREFS_KEY && event.key !== null) return;
    prefs = readStoredPrefs();
    renderControls();
  });

  renderControls();
  initToolbarKeyboardFallback(toolbar);
}

function parseFootnotesData(): Map<number, string> {
  const map = new Map<number, string>();
  const scriptEl = document.getElementById('sutta-footnotes-data');
  if (!scriptEl?.textContent) return map;

  try {
    const parsed: unknown = JSON.parse(scriptEl.textContent);
    if (!Array.isArray(parsed)) return map;
    for (const item of parsed) {
      if (
        typeof item === 'object' &&
        item !== null &&
        typeof (item as FootnoteEntry).id === 'number' &&
        typeof (item as FootnoteEntry).text === 'string'
      ) {
        map.set((item as FootnoteEntry).id, (item as FootnoteEntry).text);
      }
    }
  } catch {
    // Fallback to plain anchor links when JSON cannot be parsed
  }

  return map;
}

function positionPopover(trigger: HTMLElement, popover: HTMLElement): void {
  const margin = 12;
  const gap = 8;
  const topSafe = 72;

  const clientWidth = document.documentElement.clientWidth;
  const vpWidth = Math.min(window.visualViewport?.width ?? clientWidth, clientWidth);
  const vpHeight = window.visualViewport?.height ?? window.innerHeight;

  popover.style.maxInlineSize = `${Math.max(220, vpWidth - margin * 2)}px`;

  const bodyEl = popover.querySelector<HTMLElement>('[data-fn-popover-body]');
  const triggerRect = trigger.getBoundingClientRect();

  const spaceBelow = Math.max(0, vpHeight - triggerRect.bottom - gap - margin);
  const spaceAbove = Math.max(0, triggerRect.top - gap - topSafe);

  const placeBelow = spaceBelow >= spaceAbove;
  const availableBlock = Math.max(140, placeBelow ? spaceBelow : spaceAbove);

  // Reserve space for header + footer (~92px) so popover never overlaps trigger or sticky header
  if (bodyEl) {
    const bodyMax = Math.max(88, Math.min(320, availableBlock - 92));
    bodyEl.style.maxBlockSize = `${Math.round(bodyMax)}px`;
  }

  const popRect = popover.getBoundingClientRect();
  const popWidth = Math.min(popRect.width || 360, vpWidth - margin * 2);
  const popHeight = popRect.height || 180;

  const idealLeft = triggerRect.left + triggerRect.width / 2 - popWidth / 2;
  const clampedLeft = Math.max(margin, Math.min(idealLeft, vpWidth - popWidth - margin));

  const placement: 'bottom' | 'top' = placeBelow ? 'bottom' : 'top';
  let top = placeBelow ? triggerRect.bottom + gap : triggerRect.top - popHeight - gap;
  top = Math.max(topSafe, Math.min(top, vpHeight - popHeight - margin));

  popover.dataset.placement = placement;
  popover.style.left = `${Math.round(clampedLeft)}px`;
  popover.style.top = `${Math.round(top)}px`;
}

function initFootnotePopovers(): void {
  const suttaBody = document.querySelector<HTMLElement>('[data-sutta-body]');
  const popover = document.querySelector<HTMLElement>('[data-footnote-popover]');
  if (!suttaBody) return;

  const footnoteMap = parseFootnotesData();
  if (footnoteMap.size === 0) return;

  const rawLinks = Array.from(suttaBody.querySelectorAll<HTMLAnchorElement>('sup a[href^="#fn-"]'));
  if (rawLinks.length === 0) return;

  const supportsPopover =
    popover !== null &&
    typeof popover.showPopover === 'function' &&
    typeof popover.hidePopover === 'function';

  const seenCounts = new Map<number, number>();

  if (!supportsPopover || !popover) {
    // Graceful degradation: assign stable fnref IDs for bottom-list backlinks
    for (const link of rawLinks) {
      const id = Number.parseInt(link.getAttribute('href')?.replace('#fn-', '') ?? '', 10);
      if (Number.isNaN(id)) continue;
      const count = (seenCounts.get(id) ?? 0) + 1;
      seenCounts.set(id, count);
      link.id = count === 1 ? `fnref-${id}` : `fnref-${id}-${count}`;
    }
    return;
  }

  const titleEl = popover.querySelector<HTMLElement>('[data-fn-popover-title]');
  const bodyEl = popover.querySelector<HTMLElement>('[data-fn-popover-body]');
  const jumpEl = popover.querySelector<HTMLAnchorElement>('[data-fn-popover-jump]');
  const closeBtn = popover.querySelector<HTMLButtonElement>('[data-fn-popover-close]');

  let activeTrigger: HTMLButtonElement | null = null;
  let activeId: number | null = null;
  let rafPending = false;
  let skipFocusRestore = false;

  const isPopoverOpen = (): boolean => {
    try {
      return popover.matches(':popover-open');
    } catch {
      return false;
    }
  };

  const scheduleReposition = (): void => {
    if (!activeTrigger || !isPopoverOpen() || rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(() => {
      rafPending = false;
      if (!activeTrigger || !isPopoverOpen()) return;
      const rect = activeTrigger.getBoundingClientRect();
      const vpHeight = window.visualViewport?.height ?? window.innerHeight;
      if (rect.bottom < 0 || rect.top > vpHeight) {
        skipFocusRestore = true;
        popover.hidePopover();
        return;
      }
      positionPopover(activeTrigger, popover);
    });
  };

  const openForTrigger = (trigger: HTMLButtonElement, fnId: number): void => {
    const text = footnoteMap.get(fnId);
    if (!text) return;

    if (isPopoverOpen() && activeTrigger === trigger && activeId === fnId) {
      popover.hidePopover();
      return;
    }

    if (activeTrigger && activeTrigger !== trigger) {
      activeTrigger.setAttribute('aria-expanded', 'false');
    }

    activeTrigger = trigger;
    activeId = fnId;
    trigger.setAttribute('aria-expanded', 'true');

    if (titleEl) {
      titleEl.textContent = `Примечание ${fnId} из ${footnoteMap.size}`;
    }
    if (bodyEl) {
      bodyEl.textContent = text;
      bodyEl.scrollTop = 0;
    }
    if (jumpEl) {
      jumpEl.href = `#fn-${fnId}`;
    }

    if (!isPopoverOpen()) {
      popover.showPopover();
    }

    positionPopover(trigger, popover);
  };

  // Progressively replace inline footnote anchors with accessible popover trigger buttons
  for (const link of rawLinks) {
    const fnId = Number.parseInt(link.getAttribute('href')?.replace('#fn-', '') ?? '', 10);
    if (Number.isNaN(fnId) || !footnoteMap.has(fnId)) continue;

    const count = (seenCounts.get(fnId) ?? 0) + 1;
    seenCounts.set(fnId, count);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = count === 1 ? `fnref-${fnId}` : `fnref-${fnId}-${count}`;
    btn.className = 'fn-ref';
    btn.dataset.fnId = String(fnId);
    btn.textContent = link.textContent?.trim() || String(fnId);
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', popover.id);
    btn.setAttribute('aria-label', `Примечание ${fnId}`);

    btn.addEventListener('click', () => {
      openForTrigger(btn, fnId);
    });

    link.replaceWith(btn);
  }

  popover.addEventListener('toggle', (event: Event) => {
    const toggleEvent = event as ToggleEvent;
    if (toggleEvent.newState === 'open') {
      window.addEventListener('scroll', scheduleReposition, { passive: true });
      window.addEventListener('resize', scheduleReposition, { passive: true });
      return;
    }

    window.removeEventListener('scroll', scheduleReposition);
    window.removeEventListener('resize', scheduleReposition);

    const prevTrigger = activeTrigger;
    if (prevTrigger) {
      prevTrigger.setAttribute('aria-expanded', 'false');
    }

    const shouldRestoreFocus =
      !skipFocusRestore &&
      prevTrigger !== null &&
      (document.activeElement === document.body ||
        document.activeElement === closeBtn ||
        popover.contains(document.activeElement));

    skipFocusRestore = false;
    activeTrigger = null;
    activeId = null;

    if (shouldRestoreFocus && prevTrigger) {
      prevTrigger.focus({ preventScroll: true });
    }
  });

  jumpEl?.addEventListener('click', () => {
    skipFocusRestore = true;
    if (isPopoverOpen()) {
      popover.hidePopover();
    }
  });

  // Backlinks from bottom footnotes list focus the inline marker cleanly
  const backLinks = document.querySelectorAll<HTMLAnchorElement>('[data-fn-back]');
  for (const backLink of backLinks) {
    backLink.addEventListener('click', (event: MouseEvent) => {
      const id = backLink.dataset.fnBack;
      if (!id) return;
      const target = document.getElementById(`fnref-${id}`);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'auto', block: 'center' });
      target.focus({ preventScroll: true });
    });
  }
}

function initTocHighlight(): void {
  const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-toc-link]'));
  if (tocLinks.length === 0 || typeof IntersectionObserver === 'undefined') return;

  const ids = Array.from(new Set(tocLinks.map((link) => link.dataset.tocLink).filter(Boolean)));
  const targets = ids
    .map((id) => (id ? document.getElementById(id) : null))
    .filter((el): el is HTMLElement => el !== null);

  if (targets.length === 0) return;

  const setActive = (activeId: string): void => {
    for (const link of tocLinks) {
      if (link.dataset.tocLink === activeId) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    },
    {
      rootMargin: '-12% 0px -70% 0px',
      threshold: 0,
    },
  );

  for (const target of targets) {
    observer.observe(target);
  }
}

initReaderSettings();
initFootnotePopovers();
initTocHighlight();
