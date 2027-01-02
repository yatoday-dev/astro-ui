import type { WidgetWrapperProps, SvelteWidgetWrapperProps } from '../WidgetWrapper/types';
import type { HeadlineProps } from '../Headline/types';
import type { Testimonial, ToAction } from '../../types';
import type { Card5Props } from '../Card5/types';
import type { ItemGrid0Props } from '../ItemGrid0/types.ts';
import type { Snippet } from 'svelte';

export type WidgetTestimonialsProps = {
  items?: Testimonial[];
  /** The marks around every review, `false` for none. See Card5. */
  quotes?: Card5Props['quotes'];
  callToAction?: ToAction;
  isAfterContent?: boolean;
  asHeader?: HeadlineProps['as'];
  asSubtitle?: HeadlineProps['asSubtitle'];
} & WidgetWrapperProps &
  ItemGrid0Props &
  Omit<HeadlineProps, 'classes' | 'as' | 'asSubtitle'>;

export type SvelteWidgetTestimonialsProps = {
  items?: Testimonial[];
  quotes?: Card5Props['quotes'];
  callToAction?: ToAction;
  isAfterContent?: boolean;
  title?: string | Snippet;
  subtitle?: string | Snippet;
  tagline?: string | Snippet;
  bg?: Snippet;
  asHeader?: HeadlineProps['as'];
  asSubtitle?: HeadlineProps['asSubtitle'];
} & SvelteWidgetWrapperProps &
  ItemGrid0Props &
  Omit<HeadlineProps, 'classes' | 'as' | 'asSubtitle'>;
