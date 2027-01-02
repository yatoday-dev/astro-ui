import { render } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import Card5 from '../../Card5/Card5.svelte';
import WidgetCardSlider from '../WidgetCardSlider.svelte';

vi.mock('swiper/element/bundle', () => ({ register: vi.fn() }));

const items = [
  { description: 'Great', author: 'Anna' },
  { description: 'Good', author: 'Ben' },
];

describe('WidgetCardSlider', () => {
  it('shows testimonials, with a class on every part', () => {
    const { container, getByText } = render(WidgetCardSlider, {
      via: Card5,
      id: 'reviews',
      items,
      class: 'bg-secondary',
      classes: { swiper: 'flex', slide: 'shrink-0', button: 'bg-primary' },
      labels: { next: 'Siguiente' },
    });

    expect(getByText('Anna')).toBeInTheDocument();
    expect(container.querySelector('#reviews')).toHaveClass('bg-secondary');
    expect(container.querySelector('swiper-container')).toHaveClass('flex');
    expect(container.querySelectorAll('swiper-slide.shrink-0')).toHaveLength(2);
    expect(container.querySelector('#btn-next-reviews')).toHaveAttribute('title', 'Siguiente');
    expect(container.querySelector('#btn-next-reviews')).toHaveClass('bg-primary');
    expect(container.querySelector('#btn-next-reviews')).not.toHaveClass('bg-white');
  });
});
