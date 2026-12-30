import { describe, expect, it } from 'vitest';
import navbarBreakpoints, { type NavbarBreakpoint } from '../breakpoints';

/** Tailwind 4's default breakpoints, which the classes' prefixes stand for. */
const widths: Record<NavbarBreakpoint, string> = { sm: '40rem', md: '48rem', lg: '64rem', xl: '80rem', '2xl': '96rem' };

const breakpoints = Object.keys(navbarBreakpoints) as NavbarBreakpoint[];

describe('navbarBreakpoints', () => {
  it('gives every breakpoint the same parts', () => {
    const parts = Object.keys(navbarBreakpoints.md).sort();
    for (const bp of breakpoints) {
      expect(Object.keys(navbarBreakpoints[bp]).sort(), bp).toEqual(parts);
    }
  });

  it('prefixes each set with its own breakpoint only', () => {
    for (const bp of breakpoints) {
      for (const [part, classes] of Object.entries(navbarBreakpoints[bp])) {
        if (part === 'foldQuery') continue;
        for (const cls of classes.split(' ')) {
          const prefix = /^(?:max-)?([a-z0-9]+):/.exec(cls)?.[1];
          if (prefix && (breakpoints as string[]).includes(prefix)) {
            expect(prefix, `${bp}.${part}: ${cls}`).toBe(bp);
          }
        }
      }
    }
  });

  it('folds the menu below the width its classes unfold it at', () => {
    for (const bp of breakpoints) {
      expect(navbarBreakpoints[bp].foldQuery).toBe(`(width < ${widths[bp]})`);
    }
  });
});
