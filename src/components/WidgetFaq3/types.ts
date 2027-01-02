import type { WidgetWrapperProps, SvelteWidgetWrapperProps } from '../WidgetWrapper/types';
import type { HeadlineProps } from '../Headline/types';
import type { FaqAccordionClasses, FaqItem } from '../WidgetFaq2/types';
import type { Snippet } from 'svelte';

export type WidgetFaq3Props = {
  items?: FaqItem[];
  /** An icon in place of the plus. It is turned over while the answer is open. */
  icon?: string;
  /** `false` leaves out the FAQPage JSON-LD: a page may carry it once, and only for its own questions. */
  schema?: boolean;
  classes?: FaqAccordionClasses;
  isAfterContent?: boolean;
  asHeader?: HeadlineProps['as'];
  asSubtitle?: HeadlineProps['asSubtitle'];
  /** The tag of a question, one level below `asHeader`. */
  asQuestion?: HeadlineProps['as'];
  openFirstItem?: boolean;
  openAllItems?: boolean;
} & Omit<WidgetWrapperProps, 'classes'> &
  Omit<HeadlineProps, 'classes' | 'as' | 'asSubtitle'>;

export type SvelteWidgetFaq3Props = {
  items?: FaqItem[];
  isAfterContent?: boolean;
  title?: string | Snippet;
  subtitle?: string | Snippet;
  tagline?: string | Snippet;
  bg?: Snippet;
  asHeader?: HeadlineProps['as'];
  asSubtitle?: HeadlineProps['asSubtitle'];
  openFirstItem?: boolean;
  openAllItems?: boolean;
} & SvelteWidgetWrapperProps &
  Omit<HeadlineProps, 'classes' | 'as' | 'asSubtitle'>;
