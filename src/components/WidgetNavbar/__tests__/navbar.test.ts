import { fireEvent, render } from '@testing-library/svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRawSnippet } from 'svelte';
import WidgetNavbar from '../WidgetNavbar.svelte';
import WidgetNavbarFlyout from '../../WidgetNavbarFlyout/WidgetNavbarFlyout.svelte';

/** jsdom has no media queries, no popovers and no animations: what the navbar needs of them. */
let isFolded = false;
let widthChanges: (() => void)[] = [];

const toggled = (element: HTMLElement, newState: 'open' | 'closed') => {
  for (const type of ['beforetoggle', 'toggle']) element.dispatchEvent(Object.assign(new Event(type), { newState }));
};

beforeEach(() => {
  isFolded = false;
  widthChanges = [];
  vi.useFakeTimers();
  vi.stubGlobal('matchMedia', (query: string) => ({
    get matches() {
      return query.startsWith('(width') ? isFolded : true;
    },
    media: query,
    addEventListener: (_: string, listener: () => void) => widthChanges.push(listener),
    removeEventListener: () => {},
  }));
  HTMLElement.prototype.hidePopover = function () {
    toggled(this, 'closed');
  };
  Element.prototype.getAnimations = () => [];
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const links = [
  { text: 'Shop', key: 'shop', mega: true, links: [{ text: 'Sell', links: [{ text: 'Orders', href: '/orders/' }] }] },
  { text: 'Brands', links: [{ text: 'One', href: '/one/' }] },
  { text: 'Plans', href: '#plans' },
];
const mouse = { pointerType: 'mouse' };

const setup = (props = {}, component = WidgetNavbar) => {
  const view = render(component, { links, ...props });
  const header = view.container.querySelector<HTMLElement>('[data-yt-navbar]')!;
  const triggers = [...header.querySelectorAll<HTMLElement>('[data-yt-navbar-trigger]')];
  const panels = [...header.querySelectorAll<HTMLElement>('[data-yt-navbar-panel]')];
  const heads = [...header.querySelectorAll<HTMLElement>('[data-yt-navbar-head]')];
  const opened = () => panels.map((panel) => panel.hasAttribute('data-open'));

  return { ...view, header, triggers, panels, heads, opened };
};

describe.each([
  ['WidgetNavbar', WidgetNavbar],
  ['WidgetNavbarFlyout', WidgetNavbarFlyout as typeof WidgetNavbar],
])('%s', (_, component) => {
  it('opens a panel under the pointer, moves on with it and closes when it has gone', async () => {
    const { header, heads, triggers, opened } = setup({}, component);

    await fireEvent(heads[0], Object.assign(new Event('pointerenter'), mouse));
    expect(opened()).toEqual([true, false]);
    expect(triggers[0]).toHaveAttribute('aria-expanded', 'true');
    expect(header).toHaveAttribute('data-panel-open');

    await fireEvent(heads[1], Object.assign(new Event('pointerenter'), mouse));
    expect(opened()).toEqual([false, true]);

    await fireEvent(header.querySelector('nav')!, new Event('pointerleave'));
    expect(opened()).toEqual([false, true]);
    vi.advanceTimersByTime(200);
    expect(opened()).toEqual([false, false]);
    expect(header).not.toHaveAttribute('data-panel-open');
  });

  it('opens and closes a panel from the keyboard, and gives the focus back on Escape', async () => {
    const { triggers, panels, opened } = setup({}, component);

    await fireEvent.click(triggers[0], { detail: 0 });
    expect(opened()).toEqual([true, false]);
    await fireEvent.click(triggers[0], { detail: 0 });
    expect(opened()).toEqual([false, false]);

    await fireEvent.click(triggers[0], { detail: 0 });
    panels[0].querySelector('a')!.focus();
    await fireEvent.keyDown(document, { key: 'Escape' });
    expect(opened()).toEqual([false, false]);
    expect(triggers[0]).toHaveFocus();
  });

  it('does not close by the click of the pointer that has opened it', async () => {
    const { heads, triggers, opened } = setup({}, component);

    await fireEvent(heads[0], Object.assign(new Event('pointerenter'), mouse));
    await fireEvent(triggers[0], Object.assign(new Event('pointerdown', { bubbles: true }), mouse));
    await fireEvent.click(triggers[0], { detail: 1 });

    expect(opened()).toEqual([true, false]);
  });

  it('closes a panel by a press anywhere else', async () => {
    const { triggers, opened } = setup({}, component);

    await fireEvent.click(triggers[1], { detail: 0 });
    await fireEvent(document.body, new Event('pointerdown', { bubbles: true }));

    expect(opened()).toEqual([false, false]);
  });
});

describe('the folded menu', () => {
  it('works in a header that is not sticky, and says that it is open', async () => {
    isFolded = true;
    const { header, getByRole } = setup();
    const toggle = getByRole('button', { name: 'Toggle Menu' });
    const menu = header.querySelector<HTMLElement>('[data-yt-navbar-menu]')!;

    expect(toggle).toHaveAttribute('popovertarget', menu.id);
    toggled(menu, 'open');
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(header).toHaveClass('expanded');
    expect(header).toHaveAttribute('data-menu-open');
  });

  it('closes by a link and not by a press beside one', async () => {
    isFolded = true;
    const { header } = setup();
    toggled(header.querySelector('[data-yt-navbar-menu]')!, 'open');

    await fireEvent.click(header.querySelector('nav p')!);
    expect(header).toHaveAttribute('data-menu-open');
    await fireEvent.click(header.querySelector('nav a[href="#plans"]')!);
    expect(header).not.toHaveAttribute('data-menu-open');
  });

  it('opens each closed panel by itself, leaving the others as they are', async () => {
    isFolded = true;
    const { triggers, opened } = setup({ foldedPanels: 'closed' });

    await fireEvent.click(triggers[0]);
    await fireEvent.click(triggers[1]);
    expect(opened()).toEqual([true, true]);
    await fireEvent.click(triggers[0]);
    expect(opened()).toEqual([false, true]);
  });

  it('closes everything when the window crosses the breakpoint', async () => {
    isFolded = true;
    const { header, triggers, opened } = setup({ foldedPanels: 'closed' });
    toggled(header.querySelector('[data-yt-navbar-menu]')!, 'open');
    await fireEvent.click(triggers[0]);

    isFolded = false;
    widthChanges.forEach((changed) => changed());

    expect(opened()).toEqual([false, false]);
    expect(header).not.toHaveAttribute('data-menu-open');
  });
});

describe('what a site can change', () => {
  it('says every word the way the site wants it', () => {
    const { getByRole } = setup({
      links: [{ text: 'Shop', href: '/shop/', split: true, links: [{ text: 'Orders', href: '/orders/' }] }],
      labels: { nav: 'Menú', toggle: 'Abrir el menú', panel: 'Más sobre {text}' },
    });

    expect(getByRole('navigation', { name: 'Menú' })).toBeInTheDocument();
    expect(getByRole('button', { name: 'Abrir el menú' })).toBeInTheDocument();
    expect(getByRole('button', { name: 'Más sobre Shop' })).toBeInTheDocument();
    expect(getByRole('link', { name: 'Shop' })).toHaveAttribute('href', '/shop/');
  });

  it('gives an item without links a panel of the site’s own', () => {
    const panel = createRawSnippet<[{ key?: string }]>((item) => ({
      render: () => `<section>${item().key === 'offer' ? 'Anything at all' : ''}</section>`,
    }));
    const { getByText, panels } = setup({ links: [{ text: 'Offer', key: 'offer' }], panel });

    expect(panels).toHaveLength(1);
    expect(panels[0]).toContainElement(getByText('Anything at all'));
  });

  it('keeps two headers of a page apart', async () => {
    const first = setup({ id: 'first' });
    const second = setup({ id: 'second' });

    await fireEvent.click(first.triggers[0], { detail: 0 });

    expect(first.opened()).toEqual([true, false]);
    expect(second.opened()).toEqual([false, false]);
    expect(second.panels[0].id).toBe('second-panel-shop');
  });
});

describe('a sticky header', () => {
  it('changes its classes once the page is scrolled, and back', async () => {
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => (callback(0), 0));
    const { header } = setup({
      isSticky: true,
      scrollOffset: 60,
      classes: { unpinned: 'bg-transparent shadow-xs', pinned: 'bg-background shadow-xs' },
    });
    const scrollTo = async (y: number) => {
      vi.stubGlobal('scrollY', y);
      await fireEvent.scroll(document);
    };

    await scrollTo(100);
    expect(header).toHaveClass('scroll', 'bg-background', 'shadow-xs');
    expect(header).not.toHaveClass('bg-transparent');
    await scrollTo(0);
    expect(header).toHaveClass('bg-transparent', 'shadow-xs');
    expect(header).not.toHaveClass('scroll');
  });
});
