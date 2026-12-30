import type { HTMLAttributes } from 'astro/types';
import type { Snippet } from 'svelte';
import type { HTMLAttributes as SvelteHTMLAttributes } from 'svelte/elements';
import type { LinkColumnsLook, LinkColumnsPart } from './theme-variants';

/** A link of a menu, a footer or a list of links. */
export interface ILink {
  text?: string;
  /** The words as markup, where plain text is not enough. */
  html?: string;
  href?: string;
  ariaLabel?: string;
  icon?: string;
  /** A line of explanation under the words. */
  description?: string;
  /** Whether it is marked as the page that is open. Without it the link's address decides. */
  active?: boolean;
  /** An inline handler, for a link that acts, like the one that opens the cookie settings. */
  onclick?: string;
  /** Any other attributes of the `<a>`: `target`, `rel`, `hreflang`, `data-*`. */
  attrs?: Record<string, string | number | boolean | undefined>;
}

export interface ILinkColumn {
  title?: string;
  /** Makes the title a link. */
  href?: string;
  icon?: string;
  links?: ILink[];
}

export type LinkColumnsProps = {
  columns?: ILinkColumn[];
  /** `rows`: the words with a small icon. `tiles`: an icon on a tile, the words and the `description` under them. `text`: the words alone, as in a footer. */
  look?: LinkColumnsLook;
  /** The container: how the columns are laid out is the caller's to say (`grid grid-cols-4 gap-8`). */
  class?: string;
  /** Classes of a part of each column: they replace the colours of the look and win over its geometry. */
  classes?: Partial<Record<LinkColumnsPart, string>>;
} & Omit<HTMLAttributes<'div'>, 'class'>;

export type SvelteLinkColumnsProps = Pick<LinkColumnsProps, 'columns' | 'look' | 'classes'> &
  Omit<SvelteHTMLAttributes<HTMLDivElement>, 'class'> & {
    class?: string;
    /** Draws an icon by its name: Svelte has no `astro-icon`. */
    renderIcon?: Snippet<[string]>;
  };
