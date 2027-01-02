import { render } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import WidgetCallToAction1 from '../WidgetCallToAction1.svelte';

describe('WidgetCallToAction1', () => {
  it('makes a card of the headline and the actions with classes.panel', () => {
    const { getByRole } = render(WidgetCallToAction1, {
      title: 'Ready?',
      actions: [{ text: 'Write', href: '/write/' }],
      classes: { panel: 'rounded-3xl bg-accent gap-4', actions: 'gap-2' },
    });
    const actions = getByRole('link', { name: 'Write' }).parentElement?.parentElement;

    expect(actions).toHaveClass('gap-2', '@sm:flex-row');
    expect(actions?.parentElement).toHaveClass('rounded-3xl', 'bg-accent', 'gap-4', '@3xl:flex-row');
    expect(actions?.parentElement).not.toHaveClass('gap-6');
  });
});
