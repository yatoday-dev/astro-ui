import type { HTMLTag } from 'astro/types';
import type { Snippet } from 'svelte';
import type { WithElementRef } from 'bits-ui';
import type { HTMLAttributes } from 'svelte/elements';

export type ItemGrid0Props = {
  class?: string;
  columns?: number;
  /** The tag of the grid itself: `ul` or `ol` when its cells are `li`. */
  ['as']?: HTMLTag;
};

export type SvelteItemGrid0Props = WithElementRef<HTMLAttributes<HTMLDivElement>> &
  ItemGrid0Props & {
    ref?: HTMLDivElement | null;
    children?: Snippet;
  };
