import type { Snippet } from 'svelte';

export type BackToTopButtonProps = {
  selector?: string;
  scrollOffset?: number;
  /** Name and tooltip of the button, in the language of the page. */
  label?: string;
};

export type SvelteBackToTopButtonProps = BackToTopButtonProps & {
  iconSlot?: Snippet;
};
