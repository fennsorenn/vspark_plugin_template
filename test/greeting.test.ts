import { describe, expect, it, vi } from 'vitest';
import { formatGreeting } from '../src/shared/greeting.js';
import shared from '../src/shared/index.js';
import { GREET_KIND } from '../src/shared/ids.js';

describe('formatGreeting', () => {
  it('greets by name', () => expect(formatGreeting(' Ada ')).toBe('Hello, Ada!'));
  it('falls back without a name', () => expect(formatGreeting('')).toBe('Hello!'));
});

describe('shared module', () => {
  // A stub of the injected SDK: only what the factory calls.
  const sinkStep = vi.fn((type: string, def: { nodeKind: string }) => ({ type, nodeKind: def.nodeKind }));
  const out = shared({ apiVersion: 2, actions: { sinkStep } as never });
  it('declares the greet step for its own node kind', () => {
    expect(sinkStep).toHaveBeenCalledWith(
      GREET_KIND,
      expect.objectContaining({ nodeKind: GREET_KIND, inputs: [expect.objectContaining({ name: 'name', type: 'text', default: '${user}' })] })
    );
    expect(out.stepTypes?.map((s) => s.type)).toEqual([GREET_KIND]);
  });
  it('its preset uses the greet step', () => {
    expect(out.actionPresets?.[0]?.steps).toEqual([{ type: GREET_KIND, inputs: { name: 'everyone' } }]);
  });
  it('prefixes every contribution with the plugin id', () => {
    for (const c of out.compositeTypes ?? []) expect(c.type.startsWith('example_')).toBe(true);
    for (const p of out.actionPresets ?? []) expect(p.id.startsWith('example_')).toBe(true);
  });
});
