import { render } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import WidgetSteps1 from '../WidgetSteps1.svelte';

const items = [
  { title: 'Write', description: 'Tell us' },
  { title: 'Come', description: 'We work' },
];

describe('WidgetSteps1', () => {
  it('puts the steps down beside the headline by default', () => {
    const { container } = render(WidgetSteps1, { title: 'How', items });
    const list = container.querySelector('ul');

    expect(list).toHaveClass('space-y-10');
    expect(list?.parentElement).toHaveClass('lg:w-1/2');
    expect(container.querySelector('li')).toHaveClass('flex', 'md:-mx-4');
    expect(container.querySelector('ol')).toBeNull();
  });

  it('puts them side by side under the headline with columns', () => {
    const { container, getByText } = render(WidgetSteps1, {
      title: 'How',
      items,
      columns: 4,
      classes: { list: 'gap-4', item: 'gap-2', itemIcon: 'size-12 bg-accent' },
    });
    const list = container.querySelector('ol');

    expect(list).toHaveClass('grid', '@5xl:grid-cols-4', 'gap-4');
    expect(list?.children).toHaveLength(2);
    expect(list?.children[0]).toHaveClass('flex-col', 'gap-2');
    expect(list?.querySelector('span')).toHaveClass('size-12', 'bg-accent');
    expect(list?.querySelector('span')).not.toHaveClass('w-16');
    expect(container.querySelector('.lg\\:w-1\\/2')).toBeNull();
    expect(getByText('How').parentElement).toHaveClass('text-left');
    expect(getByText('How').parentElement).not.toHaveClass('md:mx-auto');
  });
});
