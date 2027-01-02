import type { WidgetWrapperProps, SvelteWidgetWrapperProps } from '../WidgetWrapper/types';
import type { HeadlineProps } from '../Headline/types';
import type { ItemGrid0Props } from '../ItemGrid0/types';
import type { Card4Props } from '../Card4/types';
import type { FaqClasses } from '../WidgetFaq2/types';
import type { Snippet } from 'svelte';

export type WidgetFaq1Props = {
  items?: Card4Props[];
  icon?: string;
  /** `false` leaves out the FAQPage JSON-LD: a page may carry it once, and only for its own questions. */
  schema?: boolean;
  /** For all the questions; `classes` of an item (see Card4) go over them. */
  classes?: FaqClasses;
  isAfterContent?: boolean;
  asHeader?: HeadlineProps['as'];
  asSubtitle?: HeadlineProps['asSubtitle'];
} & Omit<WidgetWrapperProps, 'classes'> &
  ItemGrid0Props &
  Omit<HeadlineProps, 'classes' | 'as' | 'asSubtitle'>;

export type SvelteWidgetFaq1Props = {
  items?: Card4Props[];
  icon?: string;
  classes?: FaqClasses;
  isAfterContent?: boolean;
  title?: string | Snippet;
  subtitle?: string | Snippet;
  tagline?: string | Snippet;
  bg?: Snippet;
  asHeader?: HeadlineProps['as'];
  asSubtitle?: HeadlineProps['asSubtitle'];
} & Omit<SvelteWidgetWrapperProps, 'classes'> &
  ItemGrid0Props &
  Omit<HeadlineProps, 'classes' | 'as' | 'asSubtitle'>;
