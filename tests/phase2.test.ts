import { describe, expect, it } from 'vitest';
import { PLAYABLE_ROSTER, STAGE_DEFINITIONS } from '../src/game/roster';
import { createMatch, emptyInput, stepMatch } from '../src/game/rules';
import { InputController } from '../src/game/input';

describe('phase two roster, rounds, super, and joystick', () => {
  it('can start a match with each of the 12 fighters and 4 stages', () => {
    expect(PLAYABLE_ROSTER).toHaveLength(12);
    expect(STAGE_DEFINITIONS).toHaveLength(4);
    for (const f of PLAYABLE_ROSTER) {
      const m = createMatch(f.id, 'boardy', false, 1337, 2, 'rooftop');
      expect(m.fighters[0].def.id).toBe(f.id);
      expect(m.fighters[0].def.moves.special.name.length).toBeGreaterThan(0);
      expect(m.stageId).toBe('rooftop');
      expect(m.timerFrames).toBe(99 * 60);
    }
  });

  it('tracks best-of-3 round wins, super gauge consumption, and joystick directional inputs', () => {
    const m = createMatch('boardy', 'volt', false, 1337, 2);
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
    expect(m.winner).toBeNull();
    for (let i = 0; i < 100; i++) stepMatch(m, emptyInput(), emptyInput());
    expect(m.round).toBe(2);
    expect(m.fighters[1].hp).toBe(100);
    expect(m.fighters[0].x).toBe(250);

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

  it('ends the match when a fighter wins two rounds', () => {
    const m = createMatch('boardy', 'volt', false, 1337, 2);
    for (let r = 0; r < 2; r++) {
      m.fighters[1].hp = 0;
      stepMatch(m, emptyInput(), emptyInput());
      for (let i = 0; i < 100 && !m.winner; i++) stepMatch(m, emptyInput(), emptyInput());
    }
    expect(m.wins[0]).toBe(2);
    expect(m.matchWinner).toBe('p1');
    expect(m.winner).toBe('p1');
  });
});
