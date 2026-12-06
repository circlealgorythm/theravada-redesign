import { attachClosedByFallback } from './dialog-utils';
import { initSearchDialog } from './search';
import { bindThemeControls } from './theme';

function initMobileDrawer(openSearch?: () => void): void {
  const drawer = document.getElementById('mobile-nav-dialog');
  const openBtn = document.getElementById('mobile-nav-open');
  const closeBtn = drawer?.querySelector<HTMLButtonElement>('[data-drawer-close]');
  const drawerSearchBtn = drawer?.querySelector<HTMLButtonElement>('[data-drawer-search]');

  if (!(drawer instanceof HTMLDialogElement) || !(openBtn instanceof HTMLButtonElement)) {
    return;
  }

  attachClosedByFallback(drawer);

  const openDrawer = (): void => {
    if (!drawer.open) {
      drawer.showModal();
      openBtn.setAttribute('aria-expanded', 'true');
    }
  };

  const closeDrawer = (): void => {
    if (drawer.open) {
      drawer.close();
    }
  };

  openBtn.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);

  drawer.addEventListener('close', () => {
    openBtn.setAttribute('aria-expanded', 'false');
  });

  if (drawerSearchBtn && openSearch) {
    drawerSearchBtn.addEventListener('click', () => {
      closeDrawer();
      // Return focus to a visible header control before opening search so closing search restores focus visibly
      openBtn.focus();
      openSearch();
    });
  }

  const desktopQuery = window.matchMedia('(min-width: 64rem)');
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches && drawer.open) {
      closeDrawer();
    }
  });
}

export function initSiteChrome(): void {
  bindThemeControls();
  const searchController = initSearchDialog();
  initMobileDrawer(searchController?.open);
}

initSiteChrome();
