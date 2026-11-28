import { InputState, MatchState, stepMatch } from './rules';

export const FIXED_DT = 1000 / 60;
export const MAX_CATCHUP_STEPS = 5;

export class FixedLoopRuntime {
  private accumulator = 0;
  private lastTime: number | null = null;

  public resetClock(): void {
    this.accumulator = 0;
    this.lastTime = null;
  }

  public advance(nowMs: number, state: MatchState, p1: InputState, p2?: InputState, paused = false): number {
    if (paused) {
      this.lastTime = nowMs;
      return 0;
    }
    if (this.lastTime === null) {
      this.lastTime = nowMs;
      return 0;
    }
    const delta = Math.max(0, Math.min(250, nowMs - this.lastTime));
    this.lastTime = nowMs;
    this.accumulator += delta;

    let steps = 0;
    while (this.accumulator >= FIXED_DT && steps < MAX_CATCHUP_STEPS) {
      stepMatch(state, p1, p2);
      this.accumulator -= FIXED_DT;
      steps += 1;
      p1.attack = null;
      if (p2) p2.attack = null;
    }
    if (steps === MAX_CATCHUP_STEPS) {
      this.accumulator = 0;
    }
    return steps;
  }
}
