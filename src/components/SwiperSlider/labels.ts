import type { SliderLabels } from './types';

const DEFAULT_LABELS: Required<SliderLabels> = {
  prev: 'Previous slide',
  next: 'Next slide',
  first: 'This is the first slide',
  last: 'This is the last slide',
};

/** The words of a slider: the site's own over the English defaults. */
export const sliderLabels = (labels: SliderLabels = {}): Required<SliderLabels> => ({ ...DEFAULT_LABELS, ...labels });

/** The same words for the `a11y` attribute of `<swiper-container>`: Swiper puts them on the arrows and reads them out. */
export const sliderA11y = ({ prev, next, first, last }: Required<SliderLabels>): string =>
  JSON.stringify({
    enabled: true,
    prevSlideMessage: prev,
    nextSlideMessage: next,
    firstSlideMessage: first,
    lastSlideMessage: last,
  });
