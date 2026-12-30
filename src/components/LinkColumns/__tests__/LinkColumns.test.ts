import { render } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import { cn } from '../../../utils';
import LinkColumns from '../LinkColumns.svelte';
import linkColumnsLooks, { linkColumnsClasses, type LinkColumnsLook } from '../theme-variants';

const looks = Object.keys(linkColumnsLooks) as LinkColumnsLook[];

describe('linkColumnsClasses', () => {
  it('gives every look the same parts', () => {
    const parts = Object.keys(linkColumnsLooks.rows.parts);
    for (const look of looks) expect(Object.keys(linkColumnsLooks[look].parts), look).toEqual(parts);
  });

  it('lets a class of the caller replace the colours and win over the geometry, leaving the rest', () => {
    const { link, heading } = linkColumnsClasses('rows', { link: 'px-6 text-primary', heading: 'normal-case' }, cn);

    expect(link).toContain('px-6');
    expect(link).toContain('py-2');
    expect(link).not.toContain('px-3');
    expect(link).not.toContain('hover:bg-black/10');
    expect(heading).not.toContain('uppercase');
  });
});

describe('LinkColumns', () => {
  it('draws the columns, a title that leads somewhere and the page that is open', () => {
    window.history.pushState({}, '', '/shop/orders/');
    const { container, getByRole, getByText } = render(LinkColumns, {
      columns: [
        { title: 'Shop', href: '/shop/', links: [{ text: 'Orders', href: '/shop/orders' }] },
        { title: 'Company', links: [{ html: 'A <b>bold</b> one', href: '/a/', attrs: { target: '_blank' } }] },
      ],
      look: 'text',
      class: 'grid',
    });

    expect(container.firstElementChild).toHaveClass('grid');
    expect(getByRole('link', { name: 'Shop' })).toHaveAttribute('href', '/shop/');
    expect(getByText('Company').tagName).toBe('P');
    expect(getByRole('link', { name: 'Orders' })).toHaveAttribute('aria-current', 'page');
    expect(getByRole('link', { name: 'A bold one' })).toHaveAttribute('target', '_blank');
    expect(getByRole('link', { name: 'A bold one' })).not.toHaveAttribute('aria-current');
  });

  it('believes the caller about the open page before the address', () => {
    window.history.pushState({}, '', '/shop/orders/');
    const { getByRole } = render(LinkColumns, {
      columns: [{ links: [{ text: 'Orders', href: '/shop/orders/', active: false }] }],
    });

    expect(getByRole('link', { name: 'Orders' })).not.toHaveAttribute('aria-current');
  });
});
