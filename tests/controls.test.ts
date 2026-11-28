import { describe, expect, it } from 'vitest';
import { InputController } from '../src/game/input';
import { createMatch, STAGE } from '../src/game/rules';
import { FixedLoopRuntime, FIXED_DT } from '../src/game/runtime';

describe('InputController & FixedLoopRuntime restart flow', () => {
  it('maps keyboard and touch controls for movement, block, jump, four attacks, and actions', () => {
    const input = new InputController();
    const actions: string[] = [];

    input.handleKeyDown('a');
    input.handleKeyDown('w');
    expect(input.p1.left).toBe(true);
    expect(input.p1.jump).toBe(true);

    input.handleKeyUp('a');
    input.handleKeyUp('w');
    expect(input.p1.left).toBe(false);
    expect(input.p1.jump).toBe(false);

    input.setTouchButton('right', true);
    input.setTouchButton('block', true);
    expect(input.p1.right).toBe(true);
    expect(input.p1.block).toBe(true);

    input.triggerAttack('light');
    expect(input.p1.attack).toBe('light');
    input.triggerAttack('heavy');
    expect(input.p1.attack).toBe('heavy');
    input.triggerAttack('upper');
    expect(input.p1.attack).toBe('upper');
    input.triggerAttack('special');
    expect(input.p1.attack).toBe('special');

    input.handleKeyDown('Enter', (act) => actions.push(act));
    input.handleKeyDown('p', (act) => actions.push(act));
    input.handleKeyDown('r', (act) => actions.push(act));
    expect(actions).toEqual(['skip', 'pause', 'restart']);

    input.clearAll();
    expect(input.p1).toEqual({ left: false, right: false, jump: false, block: false, attack: null });
  });

  it('preserves buffered attack across hitstop in FixedLoopRuntime and resets cleanly on restart', () => {
    const runtime = new FixedLoopRuntime();
    const input = new InputController();
    let match = createMatch('boardy', 'volt', false);
    match.freezeFrames = 1;

    runtime.advance(0, match, input.p1, input.p2);
    input.triggerAttack('upper');
    // First frame advances during hitstop: runtime consumes input.p1.attack into fighter.queuedAttack
    runtime.advance(FIXED_DT + 1, match, input.p1, input.p2);
    expect(input.p1.attack).toBeNull();
    expect(match.fighters[0].queuedAttack).toBe('upper');

    // Second frame exits hitstop and launches the queued uppercut
    runtime.advance(FIXED_DT * 2 + 2, match, input.p1, input.p2);
    expect(match.fighters[0].attack).toBe('upper');

    // Simulate damage and timer progress, then verify restart flow resets health, timer, positions, and inputs
    match.fighters[0].hp = 42;
    match.fighters[1].hp = 15;
    match.timerFrames = 99 * 60;

    input.setTouchButton('left', true);
    input.clearAll();
    runtime.resetClock();
    match = createMatch('boardy', 'volt', false);

    expect(match.fighters[0].hp).toBe(100);
    expect(match.fighters[1].hp).toBe(100);
    expect(match.fighters[0].x).toBe(250);
    expect(match.fighters[1].x).toBe(710);
    expect(match.fighters[0].y).toBe(STAGE.floor);
    expect(match.timerFrames).toBe(STAGE.startTime * 60);
    expect(match.winner).toBeNull();
    expect(input.p1.left).toBe(false);
  });
});
