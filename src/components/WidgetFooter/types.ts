import type { Snippet } from 'svelte';
import type { SvelteWidgetWrapperProps, WidgetWrapperProps } from '../WidgetWrapper/types';
import type { ILink, ILinkColumn } from '../LinkColumns/types';

export type { ILink } from '../LinkColumns/types';

/** A column of links; its `text` and those of the other links of the footer may hold markup. */
export type ILinks = ILinkColumn;

/**
 * The parts of the footer a site may give classes to. A part is its geometry and its colours: a class given here replaces the
 * colours and wins over the geometry.
 */
export type FooterPart =
  | 'container'
  | 'main'
  | 'brand'
  | 'logo'
  | 'secondary'
  | 'secondaryLink'
  | 'column'
  | 'heading'
  | 'list'
  | 'link'
  | 'linkActive'
  | 'linkIcon'
  | 'base'
  | 'social'
  | 'socialLink'
  | 'socialIcon'
  | 'note';

export type WidgetFooterProps = {
  /** The columns. */
  links?: ILinks[];
  /** A line of links under the logo. */
  secondaryLinks?: ILink[];
  socialLinks?: ILink[];
  /** The last line; may hold markup. */
  note?: string;
  /** Where the logo leads, unless the slot has its own. By default the home page of the language. */
  homeHref?: string;
  theme?: 'dark' | 'light';
  classes?: Partial<Record<FooterPart, string>>;
} & Omit<WidgetWrapperProps, 'classes'>;

export type SvelteWidgetFooterProps = Omit<WidgetFooterProps, 'bg'> &
  Omit<SvelteWidgetWrapperProps, 'classes'> & {
    top?: Snippet;
    beforeMain?: Snippet;
    brand?: Snippet;
    logo?: Snippet;
    subscribe?: Snippet;
    columns?: Snippet;
    afterMain?: Snippet;
    base?: Snippet;
    social?: Snippet;
    noteSlot?: Snippet;
    bottom?: Snippet;
    /** Draws an icon by its name: Svelte has no `astro-icon`. */
    renderIcon?: Snippet<[string]>;
  };
