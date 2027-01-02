import { render } from '@testing-library/svelte';
import { beforeAll, describe, expect, it } from 'vitest';
import BackToTopButton from '../BackToTopButton.svelte';

describe('BackToTopButton', () => {
  beforeAll(() => {
    /* jsdom draws no SVG. */
    Object.defineProperty(window.SVGElement.prototype, 'getTotalLength', { configurable: true, value: () => 0 });
  });

  it('is named in English by default and in the language of the page with a label', () => {
    expect(render(BackToTopButton).container.querySelector('button')).toHaveAttribute('title', 'Back to top');

    const button = render(BackToTopButton, { label: 'Volver arriba' }).container.querySelector('button');
    expect(button).toHaveAttribute('title', 'Volver arriba');
    expect(button).toHaveAttribute('aria-label', 'Volver arriba');
  });
});
