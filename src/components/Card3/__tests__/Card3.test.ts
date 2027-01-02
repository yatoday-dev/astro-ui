import { render } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import Card3 from '../Card3.svelte';

describe('Card3', () => {
  it('puts the action beside the text, or under it with classes.inner', () => {
    const row = (classes?: Record<string, string>) =>
      render(Card3, {
        title: 'Neck',
        callToAction: { text: 'Write', href: '/write/' },
        classes,
      }).container.querySelector('.items-start');

    expect(row()).toHaveClass('flex', 'gap-2');
    expect(row()).not.toHaveClass('flex-col');
    expect(row({ inner: 'flex-col gap-4' })).toHaveClass('flex-col', 'gap-4');
  });
});
