import { MoveKey } from './roster';
import { InputState, emptyInput } from './rules';

export type TouchButton = 'left' | 'right' | 'jump' | 'block';
export type Action = 'skip' | 'pause' | 'restart';

// Six attack keys (J/K/L punches, U/I/O kicks) map onto the four move slots.
const P1_ATTACKS: Record<string, MoveKey> = {
  j: 'light', k: 'heavy', l: 'special', u: 'light', i: 'upper', o: 'special',
  z: 'light', x: 'heavy', c: 'upper', v: 'special',
};
const P2_ATTACKS: Record<string, MoveKey> = {
  '1': 'light', '2': 'heavy', '3': 'upper', '4': 'special',
  '7': 'light', '8': 'heavy', '9': 'upper', '6': 'special',
  n: 'light', m: 'heavy', ',': 'upper', '.': 'special',
};
const STICK_DEADZONE = 0.35;

export class InputController {
  public p1: InputState = emptyInput();
  public p2: InputState = emptyInput();

  private keyState = new Set<string>();
  private touchState: Record<TouchButton, boolean> = { left: false, right: false, jump: false, block: false };
  // Virtual joystick, each axis from -1 to 1 (y: up is negative).
  private stick = { x: 0, y: 0 };
  private pad = { left: false, right: false, jump: false, block: false };

  public handleKeyDown(key: string, onAction?: (action: Action) => void): void {
    const k = key.toLowerCase();
    const repeat = this.keyState.has(k);
    this.keyState.add(k);

    if (!repeat) {
      if (k === 'enter' || k === ' ') onAction?.('skip');
      if (k === 'p' || k === 'escape') onAction?.('pause');
      if (k === 'r') onAction?.('restart');
      if (P1_ATTACKS[k]) this.p1.attack = P1_ATTACKS[k];
      if (P2_ATTACKS[k]) this.p2.attack = P2_ATTACKS[k];
    }
    this.syncContinuous();
  }

  public handleKeyUp(key: string): void {
    this.keyState.delete(key.toLowerCase());
    this.syncContinuous();
  }

  public setTouchButton(btn: TouchButton, pressed: boolean): void {
    this.touchState[btn] = pressed;
    this.syncContinuous();
  }

  /** Joystick position from the on-screen pad: x, y in -1..1. Pass 0, 0 on release. */
  public setStick(x: number, y: number): void {
    this.stick = { x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) };
    this.syncContinuous();
  }

  public triggerAttack(move: MoveKey, slot: 1 | 2 = 1): void {
    if (slot === 1) this.p1.attack = move;
    else this.p2.attack = move;
  }

  /** Read the first connected gamepad (Gamepad API). Call once per frame. */
  public pollGamepad(): void {
    const pads = typeof navigator !== 'undefined' && navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = Array.from(pads).find((g) => g && g.connected);
    if (!gp) {
      if (this.pad.left || this.pad.right || this.pad.jump || this.pad.block) {
        this.pad = { left: false, right: false, jump: false, block: false };
        this.syncContinuous();
      }
      return;
    }
    const ax = gp.axes[0] ?? 0;
    const ay = gp.axes[1] ?? 0;
    const b = (i: number) => Boolean(gp.buttons[i]?.pressed);
    const next = {
      left: ax < -STICK_DEADZONE || b(14),
      right: ax > STICK_DEADZONE || b(15),
      jump: ay < -STICK_DEADZONE || b(12),
      block: ay > STICK_DEADZONE || b(13) || b(4) || b(5),
    };
    const was = this.gpButtons;
    const map: MoveKey[] = ['light', 'heavy', 'upper', 'special'];
    [2, 0, 3, 1].forEach((idx, n) => {
      const down = b(idx);
      if (down && !was[idx]) this.p1.attack = map[n];
      was[idx] = down;
    });
    if (next.left !== this.pad.left || next.right !== this.pad.right || next.jump !== this.pad.jump || next.block !== this.pad.block) {
      this.pad = next;
      this.syncContinuous();
    }
  }

  private gpButtons: Record<number, boolean> = {};

  /** Release everything: used when the window loses focus so no key stays stuck. */
  public clearAll(): void {
    this.keyState.clear();
    this.touchState = { left: false, right: false, jump: false, block: false };
    this.stick = { x: 0, y: 0 };
    this.pad = { left: false, right: false, jump: false, block: false };
    this.p1 = emptyInput();
    this.p2 = emptyInput();
  }

  private syncContinuous(): void {
    const s = this.stick;
    this.p1.left = this.keyState.has('a') || this.touchState.left || s.x < -STICK_DEADZONE || this.pad.left;
    this.p1.right = this.keyState.has('d') || this.touchState.right || s.x > STICK_DEADZONE || this.pad.right;
    this.p1.jump = this.keyState.has('w') || this.touchState.jump || s.y < -STICK_DEADZONE || this.pad.jump;
    this.p1.block =
      this.keyState.has('s') || this.keyState.has('shift') || this.touchState.block || s.y > STICK_DEADZONE || this.pad.block;

    this.p2.left = this.keyState.has('arrowleft');
    this.p2.right = this.keyState.has('arrowright');
    this.p2.jump = this.keyState.has('arrowup');
    this.p2.block = this.keyState.has('arrowdown') || this.keyState.has('/');
  }
}
