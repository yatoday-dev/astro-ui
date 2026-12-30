/**
 * An action for a link whose `onclick` comes as text, the way an Astro page writes it: Svelte itself takes only functions.
 */
export const inlineHandler = (element: HTMLElement, code?: string): void => {
  if (code) element.setAttribute('onclick', code);
};
