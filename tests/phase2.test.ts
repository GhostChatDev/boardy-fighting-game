import { describe, expect, it } from 'vitest';
import { PLAYABLE_ROSTER } from '../src/game/roster';
import { createMatch, emptyInput, stepMatch } from '../src/game/rules';
import { InputController } from '../src/game/input';

describe('phase two roster, rounds, super, and joystick', () => {
  it('can start a match with each of the 12 fighters', () => {
    expect(PLAYABLE_ROSTER).toHaveLength(12);
    for (const f of PLAYABLE_ROSTER) {
      const m = createMatch(f.id, 'boardy', false);
      expect(m.fighters[0].def.id).toBe(f.id);
      expect(m.fighters[0].def.moves.special.name.length).toBeGreaterThan(0);
    }
  });

  it('tracks best-of-3 round wins, super gauge consumption, and joystick directional inputs', () => {
    const m = createMatch('boardy', 'volt', false);
    m.fighters[0].superGauge = 100;
    m.fighters[0].x = 400;
    m.fighters[1].x = 430;
    m.fighters[1].hp = 5;

    const p1 = emptyInput();
    p1.attack = 'special';
    stepMatch(m, p1, emptyInput());
    expect(m.fighters[0].superGauge).toBe(0);

    for (let i = 0; i < 40 && m.wins[0] === 0; i++) {
      stepMatch(m, emptyInput(), emptyInput());
    }
    expect(m.wins[0]).toBe(1);
    expect(m.round).toBe(2);

    const ctrl = new InputController();
    ctrl.setStick(-0.8, -0.7);
    expect(ctrl.p1.left).toBe(true);
    expect(ctrl.p1.jump).toBe(true);
    ctrl.setStick(0.8, 0.7);
    expect(ctrl.p1.right).toBe(true);
    expect(ctrl.p1.block).toBe(true);
    ctrl.setStick(0, 0);
    expect(ctrl.p1.left).toBe(false);
    expect(ctrl.p1.right).toBe(false);
  });
});
