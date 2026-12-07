// Interactive filter tabs & native <dialog> lightbox for /gallery

interface GalleryMeta {
  readonly id: string;
  readonly src: string;
  readonly title: string;
  readonly region: string;
  readonly caption: string;
  readonly credit: string;
  readonly albumHref: string;
  readonly albumLabel: string;
}

function initGallery(): void {
  const filterButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-gallery-filter]'),
  );
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-gallery-card]'));
  const statusEl = document.querySelector<HTMLElement>('[data-gallery-status]');
  const dialog = document.querySelector<HTMLDialogElement>('#gallery-lightbox');

  if (cards.length === 0) return;

  // Category filtering
  const applyFilter = (category: string): void => {
    let visibleCount = 0;
    for (const card of cards) {
      const cardCat = card.dataset.category ?? '';
      const matches = category === 'all' || cardCat === category;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    }

    for (const btn of filterButtons) {
      const active = (btn.dataset.galleryFilter ?? 'all') === category;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    if (statusEl) {
      statusEl.textContent = `Показано фотографий: ${visibleCount}`;
    }
  };

  for (const btn of filterButtons) {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.galleryFilter ?? 'all');
    });
  }

  // Native <dialog> lightbox with keyboard prev/next
  if (!dialog) return;

  const imgEl = dialog.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const titleEl = dialog.querySelector<HTMLElement>('[data-lightbox-title]');
  const regionEl = dialog.querySelector<HTMLElement>('[data-lightbox-region]');
  const captionEl = dialog.querySelector<HTMLElement>('[data-lightbox-caption]');
  const creditEl = dialog.querySelector<HTMLElement>('[data-lightbox-credit]');
  const albumEl = dialog.querySelector<HTMLAnchorElement>('[data-lightbox-album]');
  const counterEl = dialog.querySelector<HTMLElement>('[data-lightbox-counter]');
  const prevBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
  const nextBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-next]');
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-close]');

  const getVisibleItems = (): GalleryMeta[] =>
    cards
      .filter((c) => !c.hidden)
      .map((card) => {
        const trigger = card.querySelector<HTMLButtonElement>('[data-lightbox-open]');
        const img = card.querySelector<HTMLImageElement>('img');
        return {
          id: card.dataset.galleryCard ?? '',
          src: trigger?.dataset.fullSrc || img?.currentSrc || img?.src || '',
          title: trigger?.dataset.title ?? '',
          region: trigger?.dataset.region ?? '',
          caption: trigger?.dataset.caption ?? '',
          credit: trigger?.dataset.credit ?? '',
          albumHref: trigger?.dataset.albumHref ?? '',
          albumLabel: trigger?.dataset.albumLabel ?? '',
        };
      });

  let activeIndex = 0;
  let lastTrigger: HTMLElement | null = null;

  const renderSlide = (index: number): void => {
    const items = getVisibleItems();
    if (items.length === 0) return;
    activeIndex = ((index % items.length) + items.length) % items.length;
    const item = items[activeIndex];
    if (!item) return;

    if (imgEl) {
      imgEl.src = item.src;
      imgEl.alt = item.title;
    }
    if (titleEl) titleEl.textContent = item.title;
    if (regionEl) regionEl.textContent = item.region;
    if (captionEl) captionEl.textContent = item.caption;
    if (creditEl) creditEl.textContent = item.credit;
    if (albumEl) {
      albumEl.href = item.albumHref;
      albumEl.textContent = item.albumLabel;
    }
    if (counterEl) {
      counterEl.textContent = `${activeIndex + 1} / ${items.length}`;
    }
  };

  for (const card of cards) {
    const trigger = card.querySelector<HTMLButtonElement>('[data-lightbox-open]');
    if (!trigger) continue;
    trigger.addEventListener('click', () => {
      const visible = getVisibleItems();
      const idx = visible.findIndex((i) => i.id === (card.dataset.galleryCard ?? ''));
      lastTrigger = trigger;
      renderSlide(idx >= 0 ? idx : 0);
      if (!dialog.open) {
        dialog.showModal();
      }
    });
  }

  prevBtn?.addEventListener('click', () => renderSlide(activeIndex - 1));
  nextBtn?.addEventListener('click', () => renderSlide(activeIndex + 1));
  closeBtn?.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderSlide(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      renderSlide(activeIndex + 1);
    }
  });

  dialog.addEventListener('close', () => {
    lastTrigger?.focus();
    lastTrigger = null;
  });
}

initGallery();
