/**
 * Prefixes an internal site path with Astro's configured BASE_URL
 * so links work identically on root domains (Vercel) and subpath mirrors (GitHub Pages).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return cleanPath ? `${normalizedBase}${cleanPath}` : normalizedBase;
}

function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  let stripped = pathname;
  if (normalizedBase && stripped.startsWith(normalizedBase)) {
    stripped = stripped.slice(normalizedBase.length);
  }
  const normalized = stripped.replace(/\/+$/, '');
  return normalized === '' ? '/' : normalized;
}

/**
 * Determines whether a top-level navigation item matches the current route.
 */
export function isNavActive(
  currentPathname: string,
  itemPath: string,
  extraPrefixes: readonly string[] = [],
): boolean {
  const current = stripBase(currentPathname);
  const targets = [itemPath, ...extraPrefixes].map((p) => p.replace(/\/+$/, '') || '/');

  return targets.some((target) => {
    if (target === '/') {
      return current === '/';
    }
    return current === target || current.startsWith(`${target}/`);
  });
}
