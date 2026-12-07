function initFaqToggleAll(): void {
  const sections = document.querySelectorAll<HTMLElement>('[data-faq-section]');
  for (const section of sections) {
    const toggleBtn = section.querySelector<HTMLButtonElement>('[data-faq-toggle-all]');
    const items = Array.from(section.querySelectorAll<HTMLDetailsElement>('details.faq-item'));
    if (!toggleBtn || items.length === 0) continue;

    const syncButtonState = (): void => {
      const allOpen = items.every((item) => item.open);
      toggleBtn.setAttribute('aria-expanded', String(allOpen));
    };

    toggleBtn.addEventListener('click', () => {
      const shouldOpen = toggleBtn.getAttribute('aria-expanded') !== 'true';
      for (const item of items) {
        item.open = shouldOpen;
      }
      syncButtonState();
    });

    // toggle does not bubble, so listen in capture phase
    section.addEventListener(
      'toggle',
      (event: Event) => {
        if (event.target instanceof HTMLDetailsElement && event.target.classList.contains('faq-item')) {
          syncButtonState();
        }
      },
      { capture: true },
    );

    syncButtonState();
  }
}

function initArticleTocHighlight(): void {
  const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-article-toc-link]'));
  if (tocLinks.length === 0 || typeof IntersectionObserver === 'undefined') return;

  const ids = Array.from(
    new Set(tocLinks.map((link) => link.dataset.articleTocLink).filter(Boolean)),
  );
  const targets = ids
    .map((id) => (id ? document.getElementById(id) : null))
    .filter((el): el is HTMLElement => el !== null);

  if (targets.length === 0) return;

  const setActive = (activeId: string): void => {
    for (const link of tocLinks) {
      if (link.dataset.articleTocLink === activeId) {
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

initFaqToggleAll();
initArticleTocHighlight();
