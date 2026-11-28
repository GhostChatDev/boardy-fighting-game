import { MoveKey } from './roster';
import { InputState, emptyInput } from './rules';

export class InputController {
  public p1: InputState = emptyInput();
  public p2: InputState = emptyInput();

  private keyState = new Set<string>();
  private touchState = {
    left: false,
    right: false,
    jump: false,
    block: false,
  };

  public handleKeyDown(key: string, onAction?: (action: 'skip' | 'pause' | 'restart') => void): void {
    const k = key.toLowerCase();
    this.keyState.add(k);

    if (k === 'enter' || k === ' ') {
      onAction?.('skip');
    }
    if (k === 'p' || k === 'escape') {
      onAction?.('pause');
    }
    if (k === 'r') {
      onAction?.('restart');
    }

    // Player 1 attack bindings
    if (k === 'j' || k === 'z') this.p1.attack = 'light';
    if (k === 'k' || k === 'x') this.p1.attack = 'heavy';
    if (k === 'u' || k === 'c') this.p1.attack = 'upper';
    if (k === 'i' || k === 'v') this.p1.attack = 'special';

    // Player 2 local bindings
    if (k === '1' || k === 'n') this.p2.attack = 'light';
    if (k === '2' || k === 'm') this.p2.attack = 'heavy';
    if (k === '3' || k === ',') this.p2.attack = 'upper';
    if (k === '4' || k === '.') this.p2.attack = 'special';

    this.syncContinuous();
  }

  public handleKeyUp(key: string): void {
    const k = key.toLowerCase();
    this.keyState.delete(k);
    this.syncContinuous();
  }

  public setTouchButton(btn: 'left' | 'right' | 'jump' | 'block', pressed: boolean): void {
    this.touchState[btn] = pressed;
    this.syncContinuous();
  }

  public triggerAttack(move: MoveKey, slot: 1 | 2 = 1): void {
    if (slot === 1) {
      this.p1.attack = move;
    } else {
      this.p2.attack = move;
    }
  }

  public clearAll(): void {
    this.keyState.clear();
    this.touchState = { left: false, right: false, jump: false, block: false };
    this.p1 = emptyInput();
    this.p2 = emptyInput();
  }

  private syncContinuous(): void {
    this.p1.left = this.keyState.has('a') || this.touchState.left;
    this.p1.right = this.keyState.has('d') || this.touchState.right;
    this.p1.jump = this.keyState.has('w') || this.touchState.jump;
    this.p1.block = this.keyState.has('s') || this.keyState.has('shift') || this.touchState.block;

    this.p2.left = this.keyState.has('arrowleft');
    this.p2.right = this.keyState.has('arrowright');
    this.p2.jump = this.keyState.has('arrowup');
    this.p2.block = this.keyState.has('arrowdown') || this.keyState.has('/');
  }
}
