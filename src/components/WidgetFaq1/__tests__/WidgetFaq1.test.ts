import { render } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import WidgetFaq1 from '../WidgetFaq1.svelte';

const items = [
  { title: 'One?', description: 'First' },
  { title: 'Two?', description: 'Second', classes: { title: 'text-3xl' } },
];

describe('WidgetFaq1', () => {
  it('keeps its own look without classes', () => {
    const { getByText } = render(WidgetFaq1, { items: [items[0]] });

    expect(getByText('One?')).toHaveClass('text-lg/5', 'font-semibold');
    expect(getByText('One?').closest('article')).toHaveClass('p-0', 'border-0', 'bg-transparent');
  });

  it('lets a class win over the default of the same part, and an item over the widget', () => {
    const { getByText, container } = render(WidgetFaq1, {
      items,
      class: 'scroll-mt-16',
      classes: { list: 'gap-16', item: 'p-4', title: 'text-xl', description: 'text-lg' },
    });

    expect(container.querySelector('section')).toHaveClass('scroll-mt-16');
    expect(container.querySelector('.grid')).toHaveClass('gap-16');
    expect(container.querySelector('.grid')).not.toHaveClass('gap-6');
    expect(getByText('One?')).toHaveClass('text-xl', 'font-semibold');
    expect(getByText('One?')).not.toHaveClass('text-lg/5');
    expect(getByText('Two?')).toHaveClass('text-3xl');
    expect(getByText('First')).toHaveClass('text-lg');
    expect(getByText('One?').closest('article')).toHaveClass('p-4');
  });
});
