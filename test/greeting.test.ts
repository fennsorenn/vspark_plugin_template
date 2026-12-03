import { describe, expect, it } from 'vitest';
import { formatGreeting } from '../src/shared/greeting.js';
import shared from '../src/shared/index.js';
import { GREET_KIND } from '../src/shared/ids.js';

describe('formatGreeting', () => {
  it('greets by name', () => expect(formatGreeting(' Ada ')).toBe('Hello, Ada!'));
  it('falls back without a name', () => expect(formatGreeting('')).toBe('Hello!'));
});

describe('shared module', () => {
  // The shared factory ignores the SDK here, so a stub is enough.
  const out = shared({ apiVersion: 1, actions: {} as never });
  it('declares the greet response for its own node kind', () => {
    expect(out.responseTypes?.[GREET_KIND]?.nodeKind).toBe(GREET_KIND);
  });
  it('prefixes every contribution with the plugin id', () => {
    for (const c of out.compositeTypes ?? []) expect(c.type.startsWith('example_')).toBe(true);
  });
});
