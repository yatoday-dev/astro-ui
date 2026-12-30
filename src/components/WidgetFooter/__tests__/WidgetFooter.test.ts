import { render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import { footerClasses, footerColumns } from '../classes';
import WidgetFooter from '../WidgetFooter.svelte';

const text = (words: string) => createRawSnippet(() => ({ render: () => `<div>${words}</div>` }));
const links = [{ title: 'Company', links: [{ text: 'Terms &amp; <b>conditions</b>', href: '/terms/' }] }];

describe('footer', () => {
  it('reads the words of its links as markup, as it always has', () => {
    expect(footerColumns(links)[0].links?.[0]).toEqual({ html: 'Terms &amp; <b>conditions</b>', href: '/terms/' });
    const { getByRole } = render(WidgetFooter, { links });
    expect(getByRole('link', { name: 'Terms & conditions' })).toBeInTheDocument();
  });

  it('gives every part a class of the caller that wins over its own', () => {
    const part = footerClasses({ brand: 'lg:col-span-12', note: 'text-foreground', column: 'col-span-12' });

    expect(part.brand).toBe('col-span-12 lg:col-span-12');
    expect(part.note).toBe('me-4 text-sm text-foreground');
    expect(part.linkColumns.column).toContain('col-span-12');
    expect(part.linkColumns.column).not.toContain('col-span-6');
  });

  it('takes any content in the place of a part or beside it', () => {
    const { container } = render(WidgetFooter, {
      links,
      note: 'the note',
      top: text('top'),
      beforeMain: text('before'),
      brand: text('brand'),
      columns: text('columns'),
      afterMain: text('after'),
      base: text('base'),
      bottom: text('bottom'),
    });

    expect(container.textContent?.replace(/\s+/g, '')).toBe('topbeforebrandcolumnsafterbasebottom');
  });
});
