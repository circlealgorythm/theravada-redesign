export type ThemeChoice = 'day' | 'sepia' | 'night';
export type ThemePreference = ThemeChoice | 'system';

export const THEME_STORAGE_KEY = 'theravada-theme';

export interface ThemeMetaEntry {
  readonly colorScheme: 'light' | 'dark';
  readonly themeColor: string;
  readonly label: string;
}

export const THEME_META: Readonly<Record<ThemeChoice, ThemeMetaEntry>> = {
  day: {
    colorScheme: 'light',
    themeColor: '#FAF6EE',
    label: 'День',
  },
  sepia: {
    colorScheme: 'light',
    themeColor: '#F0E5D1',
    label: 'Сепия',
  },
  night: {
    colorScheme: 'dark',
    themeColor: '#171411',
    label: 'Ночь',
  },
};

export function isThemeChoice(value: unknown): value is ThemeChoice {
  return value === 'day' || value === 'sepia' || value === 'night';
}

export function getStoredTheme(): ThemeChoice | null {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeChoice(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function getSystemTheme(): 'day' | 'night' {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'day';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day';
}

export function getResolvedTheme(): ThemeChoice {
  return getStoredTheme() ?? getSystemTheme();
}

function syncMetaTags(preference: ThemePreference): void {
  const colorSchemeMeta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const lightThemeColorMeta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"][data-theme-color="light"]',
  );
  const darkThemeColorMeta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"][data-theme-color="dark"]',
  );

  if (preference === 'system') {
    if (colorSchemeMeta) {
      colorSchemeMeta.content = 'light dark';
    }
    if (lightThemeColorMeta) {
      lightThemeColorMeta.content = THEME_META.day.themeColor;
    }
    if (darkThemeColorMeta) {
      darkThemeColorMeta.content = THEME_META.night.themeColor;
    }
    return;
  }

  const meta = THEME_META[preference];
  if (colorSchemeMeta) {
    colorSchemeMeta.content = meta.colorScheme;
  }
  if (lightThemeColorMeta) {
    lightThemeColorMeta.content = meta.themeColor;
  }
  if (darkThemeColorMeta) {
    darkThemeColorMeta.content = meta.themeColor;
  }
}

export function applyTheme(preference: ThemePreference): ThemeChoice {
  const root = document.documentElement;
  if (preference === 'system') {
    delete root.dataset.theme;
  } else {
    root.dataset.theme = preference;
  }

  syncMetaTags(preference);

  const resolved: ThemeChoice = preference === 'system' ? getSystemTheme() : preference;
  window.dispatchEvent(
    new CustomEvent<{ preference: ThemePreference; resolved: ThemeChoice }>(
      'theravada:theme-change',
      { detail: { preference, resolved } },
    ),
  );
  return resolved;
}

export function setTheme(preference: ThemePreference): ThemeChoice {
  try {
    if (preference === 'system') {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      window.localStorage.setItem(THEME_STORAGE_KEY, preference);
    }
  } catch {
    // Still apply theme for the current session when storage is unavailable
  }
  return applyTheme(preference);
}

export function bindThemeControls(scope: ParentNode = document): () => void {
  const buttons = Array.from(scope.querySelectorAll<HTMLButtonElement>('[data-theme-option]'));
  const statusEls = Array.from(scope.querySelectorAll<HTMLElement>('[data-theme-status]'));

  const updateUI = (): void => {
    const stored = getStoredTheme();
    const resolved = stored ?? getSystemTheme();
    const activePref: ThemePreference = stored ?? 'system';

    for (const btn of buttons) {
      const option = btn.dataset.themeOption;
      const isActive =
        option === 'system'
          ? activePref === 'system'
          : stored !== null
            ? option === stored
            : option === resolved;
      btn.setAttribute('aria-pressed', String(isActive));
    }

    const label = THEME_META[resolved].label;
    const statusText = stored === null ? `${label} (системная тема)` : label;
    for (const statusEl of statusEls) {
      statusEl.textContent = statusText;
    }
  };

  const handleClick = (event: Event): void => {
    const target = event.currentTarget;
    if (!(target instanceof HTMLButtonElement)) {
      return;
    }
    const option = target.dataset.themeOption;
    if (option === 'system' || isThemeChoice(option)) {
      setTheme(option);
      updateUI();
    }
  };

  for (const btn of buttons) {
    btn.addEventListener('click', handleClick);
  }

  const handleStorage = (event: StorageEvent): void => {
    if (event.key !== THEME_STORAGE_KEY && event.key !== null) {
      return;
    }
    const next = getStoredTheme();
    applyTheme(next ?? 'system');
    updateUI();
  };

  const colorQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const handleSystemChange = (): void => {
    if (getStoredTheme() === null) {
      applyTheme('system');
      updateUI();
    }
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener('theravada:theme-change', updateUI);
  colorQuery.addEventListener('change', handleSystemChange);

  updateUI();

  return () => {
    for (const btn of buttons) {
      btn.removeEventListener('click', handleClick);
    }
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener('theravada:theme-change', updateUI);
    colorQuery.removeEventListener('change', handleSystemChange);
  };
}
