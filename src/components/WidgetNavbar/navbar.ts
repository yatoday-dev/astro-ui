/**
 * What makes a navbar work, for the Astro and the Svelte component alike and for any number of headers on a page. It keeps
 * the state in attributes, by which a site can style anything: `data-pinned`, `data-menu-open` and `data-panel-open` on the
 * header, `data-open` on a panel, `aria-expanded` on its button.
 */
import { addClasses, removeClasses, setMenuToggleExpanded } from '../../utils/DOMUtils';

/** Time to cross the gap between an item and its panel. */
const LEAVE_MS = 140;
const MORPH_MS = 280;
/** What is left free under a panel that is taller than the window, and the least it is given. */
const MARGIN = 16;
const LEAST_HEIGHT = 160;

interface Entry {
  item: HTMLElement;
  trigger: HTMLElement;
  panel: HTMLElement;
}

const cleanups = new Map<HTMLElement, () => void>();

const isStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const classList = (names = '') => names.split(' ').filter(Boolean);

export function setupNavbar(header: HTMLElement): () => void {
  const already = cleanups.get(header);
  if (already) return already;

  const listening = new AbortController();
  const { signal } = listening;
  const all = (selector: string) => [...header.querySelectorAll<HTMLElement>(selector)];
  const row = header.querySelector<HTMLElement>('[data-yt-navbar-row]');
  const menu = header.querySelector<HTMLElement>('[data-yt-navbar-menu]');
  const toggles = all('[data-yt-toggle-menu]');
  const folded = window.matchMedia(header.dataset.foldQuery ?? 'not all');

  setupPinning(header, signal);

  // ---- The menu behind the burger ----
  let isMenuOpen = false;
  const closeMenu = () => {
    if (isMenuOpen) menu?.hidePopover();
  };

  if (menu) {
    // The browser opens and closes the menu by these buttons itself, the ones a site put in its slot as well
    toggles.forEach((toggle) => {
      if (toggle instanceof HTMLButtonElement) toggle.popoverTargetElement = menu;
    });
    menu.addEventListener(
      'beforetoggle',
      (event) => {
        if ((event as ToggleEvent).newState === 'open' && row) {
          header.style.setProperty('--yt-navbar-bottom', `${Math.max(0, row.getBoundingClientRect().bottom)}px`);
        }
      },
      { signal }
    );
    menu.addEventListener(
      'toggle',
      (event) => {
        isMenuOpen = (event as ToggleEvent).newState === 'open';
        toggles.forEach((toggle) => setMenuToggleExpanded(toggle, isMenuOpen));
        header.toggleAttribute('data-menu-open', isMenuOpen);
        header.classList.toggle('expanded', isMenuOpen);
      },
      { signal }
    );
  }

  // ---- The panels of the items ----
  const isFlyout = header.dataset.panels === 'flyout';
  const entries = all('[data-yt-navbar-item]').flatMap((item): Entry[] => {
    const trigger = item.querySelector<HTMLElement>('[data-yt-navbar-trigger]');
    const panel = item.querySelector<HTMLElement>('[data-yt-navbar-panel]');

    return trigger && panel ? [{ item, trigger, panel }] : [];
  });
  let open: Entry | null = null;
  let leaving: number | undefined;

  const mark = (entry: Entry, isOpen: boolean) => {
    entry.panel.toggleAttribute('data-open', isOpen);
    entry.trigger.setAttribute('aria-expanded', String(isOpen));
  };
  const stay = () => window.clearTimeout(leaving);
  const leave = () => {
    stay();
    leaving = window.setTimeout(hide, LEAVE_MS);
  };
  const hide = () => {
    stay();
    if (!open) return;
    mark(open, false);
    open = null;
    header.removeAttribute('data-panel-open');
  };

  /** Under its item, and never over the edge of the bar or of the window. */
  const place = ({ trigger, panel }: Entry) => {
    if (!row) return;
    const bar = row.getBoundingClientRect();
    panel.style.maxHeight = `${Math.max(LEAST_HEIGHT, window.innerHeight - bar.bottom - MARGIN)}px`;
    // Columns that do not fit even at their narrowest go on in the next row
    panel.querySelectorAll<HTMLElement>('[data-yt-navbar-columns]').forEach((columns) => {
      columns.removeAttribute('data-wrap');
      columns.toggleAttribute('data-wrap', columns.scrollWidth > columns.clientWidth);
    });
    if (panel.dataset.width === 'full') return;
    const at = trigger.closest<HTMLElement>('[data-yt-navbar-head]')?.getBoundingClientRect() ?? bar;
    // A dropdown hangs from its item, the flyout and a wide panel from the bar
    if (!isFlyout) panel.style.top = `${at.bottom - bar.top}px`;
    const isRtl = getComputedStyle(row).direction === 'rtl';
    const start = isRtl ? at.right - panel.offsetWidth : at.left;
    panel.style.left = `${Math.max(0, Math.min(start - bar.left, bar.width - panel.offsetWidth))}px`;
  };

  /** The panel of the next item starts as the box of the one before it and grows into its own. */
  const morph = ({ panel }: Entry, from: DOMRect) => {
    const body = panel.firstElementChild as HTMLElement | null;
    const to = panel.getBoundingClientRect();
    if (!body || !to.width) return;
    body.style.width = `${body.offsetWidth}px`;
    const move = panel.animate(
      [
        {
          width: `${from.width}px`,
          height: `${from.height}px`,
          transform: `translateX(${from.left - to.left}px)`,
          overflow: 'hidden',
        },
        { width: `${to.width}px`, height: `${to.height}px`, transform: 'none', overflow: 'hidden' },
      ],
      { duration: MORPH_MS, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
    );
    body.animate([{ opacity: 0 }, { opacity: 1 }], { duration: MORPH_MS / 2, easing: 'ease' });
    move.onfinish = move.oncancel = () => (body.style.width = '');
  };

  const show = (next: Entry) => {
    stay();
    if (next === open) return;
    const before = open;
    const from = before && isFlyout && !isStill() ? before.panel.getBoundingClientRect() : null;
    hide();
    next.panel.getAnimations().forEach((animation) => animation.cancel());
    mark(next, true);
    place(next);
    open = next;
    header.setAttribute('data-panel-open', '');
    if (before && from) {
      // One box moves: the panel that goes and the one that comes do not fade beside each other
      [before.panel, next.panel].forEach((panel) => {
        panel.getAnimations().forEach((animation) => animation.finish());
      });
      morph(next, from);
    }
  };

  entries.forEach((entry) => {
    const { item, trigger, panel } = entry;
    let pressedBy = '';

    item.querySelector('[data-yt-navbar-head]')?.addEventListener(
      'pointerenter',
      (event) => {
        if ((event as PointerEvent).pointerType === 'mouse' && !folded.matches) show(entry);
      },
      { signal }
    );
    trigger.addEventListener('pointerdown', ({ pointerType }) => (pressedBy = pointerType), { signal });
    trigger.addEventListener(
      'click',
      ({ detail }) => {
        if (folded.matches) {
          mark(entry, !panel.hasAttribute('data-open'));
        } else if (detail > 0 && pressedBy === 'mouse') {
          // The pointer has opened it on its way here: a click must not close what it was made for
          show(entry);
        } else if (open === entry) {
          hide();
        } else {
          show(entry);
        }
      },
      { signal }
    );
    item.addEventListener(
      'focusout',
      ({ relatedTarget }) => {
        if (open === entry && relatedTarget instanceof Node && !item.contains(relatedTarget)) hide();
      },
      { signal }
    );
  });

  const nav = menu?.querySelector('nav');
  nav?.addEventListener('pointerenter', stay, { signal });
  nav?.addEventListener('pointerleave', () => open && leave(), { signal });
  all('[data-yt-navbar-item]')
    .filter((item) => !entries.some((entry) => entry.item === item))
    .forEach((item) => item.addEventListener('pointerenter', () => open && leave(), { signal }));

  // Whoever has chosen has done with the menu: a link to a part of this page would leave it over the page
  header.addEventListener(
    'click',
    (event) => {
      if (!(event.target as Element).closest('a')) return;
      hide();
      closeMenu();
    },
    { signal }
  );
  document.addEventListener(
    'pointerdown',
    ({ target }) => {
      if (open && !open.item.contains(target as Node)) hide();
    },
    { signal }
  );
  document.addEventListener(
    'keydown',
    ({ key }) => {
      if (key !== 'Escape' || !open) return;
      if (open.item.contains(document.activeElement)) open.trigger.focus();
      hide();
    },
    { signal }
  );
  window.addEventListener('resize', () => open && place(open), { signal });

  /** A panel floats over the page or stands in the folded menu, and starts closed in both. */
  const lay = () => {
    closeMenu();
    hide();
    entries.forEach((entry) => {
      entry.panel.toggleAttribute('data-floating', !folded.matches);
      entry.panel.removeAttribute('style');
      mark(entry, false);
    });
  };
  folded.addEventListener('change', lay, { signal });
  lay();
  header.setAttribute('data-ready', '');

  const cleanup = () => {
    listening.abort();
    stay();
    header.removeAttribute('data-ready');
    cleanups.delete(header);
  };
  cleanups.set(header, cleanup);

  return cleanup;
}

/** A sticky header takes one set of classes at the top of the page and another once the page is scrolled. */
function setupPinning(header: HTMLElement, signal: AbortSignal): void {
  if (!header.hasAttribute('data-yt-sticky-header')) return;
  const offset = Number(header.dataset.scrollOffset) || 0;
  const pinned = classList(header.dataset.pinnedClasses);
  const unpinned = classList(header.dataset.unpinnedClasses);
  let isPinned: boolean | undefined;
  let isWaiting = false;

  const apply = () => {
    isWaiting = false;
    const isNow = window.scrollY > offset;
    if (isNow === isPinned) return;
    isPinned = isNow;
    header.toggleAttribute('data-pinned', isNow);
    header.classList.toggle('scroll', isNow);
    // What both sets hold stays
    removeClasses(header, ...(isNow ? unpinned : pinned));
    addClasses(header, ...(isNow ? pinned : unpinned));
  };
  apply();
  document.addEventListener(
    'scroll',
    () => {
      if (isWaiting) return;
      isWaiting = true;
      requestAnimationFrame(apply);
    },
    { signal, passive: true }
  );
}

/** Every navbar of the page; the ones a page change took away are let go. */
export function setupNavbars(): void {
  cleanups.forEach((cleanup, header) => !header.isConnected && cleanup());
  document.querySelectorAll<HTMLElement>('[data-yt-navbar]').forEach(setupNavbar);
}
