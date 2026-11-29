import { describe, expect, it } from 'vitest';
import { App } from '../src/main';

describe('application entry', () => {
  it('provides an accessible main landmark before gameplay loads', () => {
    expect(App().type).toBe('main');
  });
});
