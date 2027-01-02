import { render } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import WidgetTestimonials from '../WidgetTestimonials.svelte';

const items = [{ description: 'Great', author: 'Anna', authorDescription: 'Client' }];
const words = (root: HTMLElement) => root.querySelector('blockquote')?.textContent?.trim().replace(/\s+/g, ' ');

describe('WidgetTestimonials', () => {
  it('quotes a review and draws a card by default', () => {
    const { container } = render(WidgetTestimonials, { items });

    expect(words(container)).toBe('« Great »');
    expect(container.querySelector('article')).toHaveClass('shadow-xl', 'bg-card');
    expect(container.querySelector('hr')).toHaveClass('my-4');
  });

  it('takes other marks or none', () => {
    expect(words(render(WidgetTestimonials, { items, quotes: ['“', '”'] }).container)).toBe('“Great”');
    expect(words(render(WidgetTestimonials, { items, quotes: false }).container)).toBe('Great');
  });

  it('passes a class to every part', () => {
    const { container, getByText } = render(WidgetTestimonials, {
      title: 'Reviews',
      items,
      classes: {
        headline: { title: 'text-5xl' },
        list: 'gap-12',
        items: {
          container: 'p-0',
          divider: 'hidden',
          footer: 'items-start',
          author: 'text-sm',
          authorDescription: 'text-base',
        },
      },
    });

    expect(getByText('Reviews')).toHaveClass('text-5xl');
    expect(container.querySelector('.grid')).toHaveClass('gap-12');
    expect(container.querySelector('hr')).toHaveClass('hidden');
    expect(container.querySelector('hr')?.nextElementSibling).toHaveClass('items-start');
    expect(getByText('Anna')).toHaveClass('text-sm');
    expect(getByText('Client')).toHaveClass('text-base');
  });
});
