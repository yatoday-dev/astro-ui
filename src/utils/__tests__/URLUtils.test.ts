import { describe, expect, it } from 'vitest';
import { isCurrentPath } from '../URLUtils';

describe('isCurrentPath', () => {
  it('takes an address with a slash at the end and without it for the same page', () => {
    expect(isCurrentPath('/en/shop', '/en/shop/')).toBe(true);
    expect(isCurrentPath('/en/shop/', '/en/shop')).toBe(true);
    expect(isCurrentPath('/', '/')).toBe(true);
  });

  it('does not take another page, another site or a part of a page for the open one', () => {
    expect(isCurrentPath('/en/shop/', '/en/shop/orders/')).toBe(false);
    expect(isCurrentPath('https://example.com/en/shop/', '/en/shop/')).toBe(false);
    expect(isCurrentPath('/en/#plans', '/en/')).toBe(false);
    expect(isCurrentPath(undefined, '/')).toBe(false);
  });
});
