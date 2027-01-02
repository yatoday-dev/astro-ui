import { render } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import Card7 from '../Card7.svelte';

describe('Card7', () => {
  it('opens its link in the same tab unless the action says otherwise', () => {
    const { getByRole } = render(Card7, { title: 'Back', callToAction: { href: '/a/' } });

    expect(getByRole('link')).not.toHaveAttribute('target');
    expect(getByRole('link')).not.toHaveAttribute('rel');
  });

  it('protects the page from a new tab and takes classes for the row and the text', () => {
    const { getByRole } = render(Card7, {
      title: 'Back',
      callToAction: { href: '/a/', target: '_blank' },
      classes: { inner: 'w-full justify-between', content: 'p-0 border-r-0' },
    });
    const link = getByRole('link');

    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link.parentElement).toHaveClass('p-0', 'border-r-0');
    expect(link.parentElement).not.toHaveClass('p-4');
    expect(link.parentElement?.parentElement).toHaveClass('w-full', 'justify-between');
  });
});
