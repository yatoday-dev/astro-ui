import type { WidgetWrapperProps, SvelteWidgetWrapperProps } from '../WidgetWrapper/types';
import type { HeadlineProps } from '../Headline/types';
import type { Snippet } from 'svelte';

export type FaqItem = {
  title: string;
  description: string;
};

/** The parts of a FAQ, named alike in WidgetFaq1, WidgetFaq2 and WidgetFaq3. Every class is merged over the default. */
export type FaqClasses = {
  container?: string;
  headline?: Record<string, string>;
  /** What holds the questions: the grid of WidgetFaq1, the list of the accordions. */
  list?: string;
  item?: string;
  title?: string;
  description?: string;
  icon?: string;
};

/** What only the accordions have, WidgetFaq2 and WidgetFaq3. */
export type FaqAccordionClasses = FaqClasses & {
  /** The button that opens an answer. */
  trigger?: string;
  /** The panel that opens and closes, `description` is the text in it. */
  content?: string;
};

export type WidgetFaq2Props = {
  items?: FaqItem[];
  /** An icon in place of the chevron. It is turned over while the answer is open. */
  icon?: string;
  /** `false` leaves out the FAQPage JSON-LD: a page may carry it once, and only for its own questions. */
  schema?: boolean;
  classes?: FaqAccordionClasses;
  isAfterContent?: boolean;
  asHeader?: HeadlineProps['as'];
  asSubtitle?: HeadlineProps['asSubtitle'];
  openFirstItem?: boolean;
  openAllItems?: boolean;
} & Omit<WidgetWrapperProps, 'classes'> &
  Omit<HeadlineProps, 'classes' | 'as' | 'asSubtitle'>;

export type SvelteWidgetFaq2Props = {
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
