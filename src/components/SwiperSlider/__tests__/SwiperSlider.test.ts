import { render } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import SwiperSlider from '../SwiperSlider.svelte';
import { sliderA11y, sliderLabels } from '../labels';

vi.mock('swiper/element/bundle', () => ({ register: vi.fn() }));

const labels = { prev: 'Anterior', next: 'Siguiente', first: 'La primera', last: 'La última' };
const a11y = (root: HTMLElement) => JSON.parse(root.querySelector('swiper-container')?.getAttribute('a11y') ?? '{}');

describe('SwiperSlider', () => {
  it('speaks English by default', () => {
    const { container } = render(SwiperSlider, { id: 'photos' });

    expect(container.querySelector('#btn-prev-photos')).toHaveAttribute('title', 'Previous slide');
    expect(container.querySelector('#btn-next-photos')).toHaveAttribute('aria-label', 'Next slide');
    expect(a11y(container)).toEqual({
      enabled: true,
      prevSlideMessage: 'Previous slide',
      nextSlideMessage: 'Next slide',
      firstSlideMessage: 'This is the first slide',
      lastSlideMessage: 'This is the last slide',
    });
  });

  it('puts the words of the page on the arrows and gives them to Swiper', () => {
    const { container } = render(SwiperSlider, { id: 'photos', labels });
    const prev = container.querySelector('#btn-prev-photos');
    const next = container.querySelector('#btn-next-photos');

    expect(prev).toHaveAttribute('title', 'Anterior');
    expect(prev).toHaveAttribute('aria-label', 'Anterior');
    expect(next).toHaveAttribute('title', 'Siguiente');
    expect(next).toHaveAttribute('aria-label', 'Siguiente');
    expect(a11y(container)).toMatchObject({ prevSlideMessage: 'Anterior', lastSlideMessage: 'La última' });
  });

  it('keeps the default of a word that is not given', () => {
    expect(JSON.parse(sliderA11y(sliderLabels({ next: 'Siguiente' })))).toMatchObject({
      prevSlideMessage: 'Previous slide',
      nextSlideMessage: 'Siguiente',
    });
  });

  it('takes its own breakpoints', () => {
    const breakpoints = JSON.stringify({ 0: { slidesPerView: 1 } });
    const { container } = render(SwiperSlider, { breakpoints });

    expect(container.querySelector('swiper-container')).toHaveAttribute('breakpoints', breakpoints);
  });
});
