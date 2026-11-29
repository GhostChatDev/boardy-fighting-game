import { describe, expect, it } from 'vitest';
import { FUTURE_SLOTS, MOVE_KEYS, ROSTER } from '../src/game/roster';
import { createMatch, emptyInput, STAGE, stepMatch } from '../src/game/rules';

describe('Boardy Fighting Game rules & roster', () => {
  it('exposes Boardy and Volt Kazama with four distinct moves and 9 reserved slots', () => {
    expect(ROSTER.map((r) => r.id)).toEqual(['boardy', 'volt']);
    expect(FUTURE_SLOTS).toBe(9);
    for (const fighter of ROSTER) {
      expect(Object.keys(fighter.moves)).toEqual(MOVE_KEYS);
      expect(fighter.moves.special.projectile).toBe(true);
    }
  });

  it('supports movement, jump, and block reducing incoming damage', () => {
    const match = createMatch('boardy', 'volt', false);
    match.fighters[0].x = 400;
    match.fighters[1].x = 470;
    const p1 = emptyInput();
    const p2 = emptyInput();
    p2.block = true;
    p1.attack = 'heavy';

    for (let i = 0; i < 48; i++) {
      stepMatch(match, i === 0 ? p1 : emptyInput(), p2);
    }
    expect(match.fighters[1].hp).toBeGreaterThan(87);
    expect(match.fighters[1].hp).toBeLessThan(100);

    const jumpInput = emptyInput();
    jumpInput.jump = true;
    stepMatch(match, jumpInput, emptyInput());
    expect(match.fighters[0].y).toBeLessThan(STAGE.floor);
  });

  it('spawns special projectile and declares KO winner when HP hits zero', () => {
    const match = createMatch('boardy', 'volt', false);
    match.fighters[0].x = 320;
    match.fighters[1].x = 520;
    match.fighters[1].hp = 10;

    const p1 = emptyInput();
    p1.attack = 'special';
    for (let i = 0; i < 65; i++) {
      stepMatch(match, i === 0 ? p1 : emptyInput(), emptyInput());
      if (match.winner) break;
    }
    expect(match.winner).toBe('p1');
    expect(match.fighters[1].hp).toBe(0);
  });

  it('buffers an attack input received during hitstop or hitstun and fires on the first recovery frame', () => {
    const match = createMatch('boardy', 'volt', false);
    match.fighters[0].x = 400;
    match.fighters[1].x = 460;
    match.freezeFrames = 2;
    match.fighters[0].hitstun = 1;

    const p1 = emptyInput();
    p1.attack = 'light';
    // Step 1: freezeFrames ticks 2 -> 1, input is buffered into queuedAttack
    stepMatch(match, p1, emptyInput());
    expect(match.fighters[0].queuedAttack).toBe('light');
    expect(match.fighters[0].attack).toBeNull();

    // Step 2: freezeFrames ticks 1 -> 0
    stepMatch(match, emptyInput(), emptyInput());
    expect(match.fighters[0].attack).toBeNull();

    // Step 3: hitstun ticks 1 -> 0
    stepMatch(match, emptyInput(), emptyInput());
    expect(match.fighters[0].attack).toBeNull();

    // Step 4: fighter is actionable, queuedAttack fires automatically
    stepMatch(match, emptyInput(), emptyInput());
    expect(match.fighters[0].attack).toBe('light');
    expect(match.fighters[0].queuedAttack).toBeNull();
  });
});

