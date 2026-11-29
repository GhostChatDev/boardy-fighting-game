export type Sfx = 'hit' | 'block' | 'ko' | 'special' | 'round';

type AudioCtor = typeof AudioContext;

/** Small synthesized sound effects (Web Audio). Starts only after a user gesture; can be muted. */
export class SoundBoard {
  private ctx: AudioContext | null = null;
  muted = false;
  volume = 0.4;

  /** Call from a click/tap/key handler: browsers only allow audio after a gesture. */
  unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    const Ctor: AudioCtor | undefined =
      typeof window === 'undefined' ? undefined : window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext;
    if (!Ctor) return;
    try {
      this.ctx = new Ctor();
    } catch {
      this.ctx = null;
    }
  }

  setMuted(m: boolean): void {
    this.muted = m;
  }

  private tone(freq: number, endFreq: number, dur: number, type: OscillatorType, gainScale = 1, delay = 0): void {
    const ctx = this.ctx;
    if (!ctx || this.muted || ctx.state !== 'running') return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    gain.gain.setValueAtTime(this.volume * gainScale, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  play(kind: Sfx): void {
    switch (kind) {
      case 'hit':
        this.tone(220, 70, 0.12, 'square', 0.8);
        break;
      case 'block':
        this.tone(480, 300, 0.07, 'triangle', 0.6);
        break;
      case 'special':
        this.tone(300, 900, 0.25, 'sawtooth', 0.6);
        break;
      case 'ko':
        this.tone(400, 50, 0.6, 'sawtooth', 0.9);
        this.tone(200, 40, 0.7, 'square', 0.6, 0.1);
        break;
      case 'round':
        this.tone(440, 440, 0.1, 'square', 0.5);
        this.tone(660, 660, 0.18, 'square', 0.5, 0.12);
        break;
    }
  }
}
