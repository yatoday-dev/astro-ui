import type { Snippet } from 'svelte';

/** Every word of a slider, in the language of the page. English by default. */
export type SliderLabels = {
  /** Name and tooltip of the arrow back. */
  prev?: string;
  /** Name and tooltip of the arrow forward. */
  next?: string;
  /** Read out on the first slide. */
  first?: string;
  /** Read out on the last slide. */
  last?: string;
};

export type SwiperSliderProps = {
  id?: string;
  withNavigation?: boolean;
  /** `swiper` is the row of slides, `button` both arrows. */
  classes?: Record<string, string | undefined>;
  /**
   * Swiper `breakpoints` config, passed through to <swiper-container> as a
   * JSON string. Overrides the component's default responsive breakpoints.
   */
  breakpoints?: string;
  labels?: SliderLabels;
};

export type SvelteSwiperSliderProps = SwiperSliderProps & {
  children?: Snippet;
};
