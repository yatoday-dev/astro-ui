import type { WidgetWrapperProps, SvelteWidgetWrapperProps } from '../WidgetWrapper/types';
import type { HeadlineProps } from '../Headline/types';
import type { SwiperSliderProps } from '../SwiperSlider/types';
import type { ToAction, Image } from '../../types';
import type { Snippet } from 'svelte';
import type { ImageMetadata } from 'astro';

/** One slide of a slider given its photos as a list (`images`). */
export type WidgetSwiperPhotoSlide = {
  src: ImageMetadata;
  alt: string;
  /** Text shown under the photo when it is open full size, e.g. what the job was */
  caption?: string;
};

/**
 * Where the slides come from: every image in a folder, in filename order, or a
 * list, in the list's order. A list lets a site keep its files under stable
 * names and set the order in code, so a new photo going first does not mean
 * renaming every file after it.
 */
type WidgetSwiperPhotoSliderSource =
  | {
      /** Folder under `src/assets/images/`; its images are the slides, in filename order. */
      imagesFolder: string;
      alt?: string;
      /** Per-image alt text, keyed by filename with or without extension (e.g. `project-01` or `project-01.jpg`). Takes priority over `alt`. */
      alts?: Record<string, string>;
      images?: never;
    }
  | {
      /** The slides, in this order, each with its own alt text. */
      images: WidgetSwiperPhotoSlide[];
      imagesFolder?: never;
      alt?: never;
      alts?: never;
    };

export type WidgetSwiperPhotoSliderProps = {
  isAfterContent?: boolean;
  withNavigation?: boolean;
  classes?: {
    container?: string;
    headline?: Record<string, string>;
    /** Classes for the slide link. Use it to override the default `aspect-square` crop. */
    link?: string;
    image?: string;
  };
  callToAction?: ToAction;
  asHeader?: HeadlineProps['as'];
  asSubtitle?: HeadlineProps['asSubtitle'];
} & WidgetSwiperPhotoSliderSource &
  WidgetWrapperProps &
  Omit<HeadlineProps, 'classes' | 'as' | 'asSubtitle'> &
  /* Everything not consumed here is spread onto the inner SwiperSlider */
  Omit<SwiperSliderProps, 'id' | 'withNavigation' | 'classes'>;

export type SvelteWidgetSwiperPhotoSliderProps = {
  isAfterContent?: boolean;
  withNavigation?: boolean;
  images?: Image[];
  classes?: Record<string, string>;
  callToAction?: ToAction;
  title?: string | Snippet;
  subtitle?: string | Snippet;
  tagline?: string | Snippet;
  position?: 'center' | 'left' | 'right';
  asHeader?: HeadlineProps['as'];
  asSubtitle?: HeadlineProps['asSubtitle'];
} & SvelteWidgetWrapperProps;
