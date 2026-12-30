import { describe, expect, it } from 'vitest';
import { navbarClasses } from '../classes';

const base = {
  breakpoint: 'md',
  panels: 'dropdown',
  foldedPanels: 'open',
  position: 'center',
  classes: {},
} as const;

describe('navbarClasses', () => {
  it('lets a class of the site replace the colours of a part and win over its geometry', () => {
    const { link, header, container } = navbarClasses({
      ...base,
      classes: { links: 'md:px-2.5 hover:text-primary', header: 'bg-page', container: '2xl:max-w-7xl' },
    });

    expect(link()).toContain('md:px-2.5');
    expect(link()).toContain('px-4');
    expect(link()).not.toContain('hover:text-link');
    expect(header).toContain('bg-page');
    expect(container).not.toContain('2xl:max-w-screen-2xl');
  });

  it('writes the titles of the columns the way the site wants them', () => {
    const { linkColumns } = navbarClasses({ ...base, classes: { megaHeading: 'normal-case' } });

    expect(linkColumns(true).heading).toBe('normal-case');
  });

  it('sets the page that is open apart by a part of its own', () => {
    const { link, linkColumns } = navbarClasses({ ...base, classes: { linkActive: 'font-bold' } });

    expect(link(true)).toContain('link-active font-bold');
    expect(link()).not.toContain('font-bold');
    expect(linkColumns().linkActive).toBe('font-bold');
  });

  it('shows the panels of the folded menu at once or by a press', () => {
    const open = navbarClasses(base);
    const closed = navbarClasses({ ...base, foldedPanels: 'closed' });

    expect(open.panel('fit')).not.toContain('max-md:hidden');
    expect(open.trigger()).toContain('hidden md:flex');
    expect(closed.panel('fit')).toContain('max-md:hidden max-md:data-open:block');
    expect(closed.trigger()).not.toContain('hidden');
  });

  it('keeps the links to the bar when the folded menu has a content of its own', () => {
    expect(navbarClasses(base).nav(false)).toContain('max-md:block!');
    expect(navbarClasses(base).nav(true)).toContain('max-md:hidden!');
  });
});
