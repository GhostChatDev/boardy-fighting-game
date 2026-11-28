import { describe, expect, it } from 'vitest';
import { PLAYABLE_ROSTER } from '../src/game/roster';
import { createMatch } from '../src/game/rules';

describe('phase two roster', () => {
  it('can start a match with each of the 12 fighters', () => {
    expect(PLAYABLE_ROSTER).toHaveLength(12);
    for (const f of PLAYABLE_ROSTER) {
      const m = createMatch(f.id, 'boardy', false);
      expect(m.fighters[0].def.id).toBe(f.id);
      expect(m.fighters[0].def.moves.special.name.length).toBeGreaterThan(0);
    }
  });
});
