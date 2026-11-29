import React, { useEffect, useRef, useState } from 'react';
import { MoveKey, PLAYABLE_ROSTER as ROSTER, STAGE_DEFINITIONS } from './game/roster';
import { MAX_HP, MatchState, STAGE, createMatch } from './game/rules';
import { drawArena } from './game/render';
import { FixedLoopRuntime } from './game/runtime';
import { InputController } from './game/input';
import { SoundBoard } from './game/audio';

type ScreenMode = 'title' | 'select' | 'fight';

export function PlayableApp(): React.ReactElement {
  const [screen, setScreen] = useState<ScreenMode>('title');
  const [p1Id, setP1Id] = useState<string>('boardy');
  const [p2Id, setP2Id] = useState<string>('volt');
  const [vsCpu, setVsCpu] = useState<boolean>(true);
  const [paused, setPaused] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [hud, setHud] = useState({
    p1Hp: MAX_HP,
    p2Hp: MAX_HP,
    timerSeconds: STAGE.startTime,
    winner: null as MatchState['winner'],
    statusText: 'Select your fighter or skip the intro to enter Warehouse Sector 7.',
    p1Super: 0,
    p2Super: 0,
    wins: [0, 0] as [number, number],
    round: 1,
  });
  const [stageId, setStageId] = useState('warehouse');
  const [knob, setKnob] = useState({ x: 0, y: 0 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const matchRef = useRef<MatchState>(createMatch('boardy', 'volt', true));
  const runtimeRef = useRef<FixedLoopRuntime>(new FixedLoopRuntime());
  const inputRef = useRef<InputController>(new InputController());
  const soundRef = useRef<SoundBoard>(new SoundBoard());
  const prevRef = useRef<{ hp0: number; hp1: number; round: number; winner: boolean } | null>(null);
  const [muted, setMuted] = useState<boolean>(false);

  const syncHud = (m: MatchState) => {
    const prev = prevRef.current;
    const hp0 = m.fighters[0].hp;
    const hp1 = m.fighters[1].hp;
    if (prev) {
      const lost = prev.hp0 - hp0 > 0 || prev.hp1 - hp1 > 0;
      if (m.winner && !prev.winner) soundRef.current.play('ko');
      else if (m.round !== prev.round) soundRef.current.play('round');
      else if (lost) soundRef.current.play(Math.max(prev.hp0 - hp0, prev.hp1 - hp1) >= 15 ? 'special' : 'hit');
    }
    prevRef.current = { hp0, hp1, round: m.round, winner: !!m.winner };
    setHud({
      p1Hp: Math.max(0, Math.round(m.fighters[0].hp)),
      p2Hp: Math.max(0, Math.round(m.fighters[1].hp)),
      timerSeconds: Math.max(0, Math.ceil(m.timerFrames / 60)),
      winner: m.winner,
      statusText: m.statusText,
      p1Super: Math.round(m.fighters[0].superGauge),
      p2Super: Math.round(m.fighters[1].superGauge),
      wins: [m.wins[0], m.wins[1]] as [number, number],
      round: m.round,
    });
  };

  const startFight = (first = p1Id, second = p2Id, cpu = vsCpu) => {
    const fresh = createMatch(first, second, cpu, 1337, 2, stageId);
    matchRef.current = fresh;
    runtimeRef.current.resetClock();
    inputRef.current.clearAll();
    setPaused(false);
    setScreen('fight');
    syncHud(fresh);
  };

  const handleRestart = () => {
    const fresh = createMatch(p1Id, p2Id, vsCpu, 1337, 2, stageId);
    matchRef.current = fresh;
    runtimeRef.current.resetClock();
    inputRef.current.clearAll();
    setPaused(false);
    syncHud(fresh);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key) && screen === 'fight') {
        e.preventDefault();
      }
      inputRef.current.handleKeyDown(e.key, (action) => {
        if (action === 'skip' && screen === 'title') {
          setScreen('select');
        } else if (action === 'pause' && screen === 'fight') {
          setPaused((prev) => !prev);
        } else if (action === 'restart' && screen === 'fight') {
          handleRestart();
        }
      });
    };
    const onKeyUp = (e: KeyboardEvent) => {
      inputRef.current.handleKeyUp(e.key);
    };
    const onBlur = () => inputRef.current.clearAll();
    const unlock = () => soundRef.current.unlock();
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [screen, p1Id, p2Id, vsCpu]);

  useEffect(() => {
    if (screen !== 'fight') return;
    let rafId = 0;

    const renderFrame = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        drawArena(ctx, matchRef.current, reducedMotion);
      }
    };

    const tick = (now: number) => {
      inputRef.current.pollGamepad();
      const steps = runtimeRef.current.advance(
        now,
        matchRef.current,
        inputRef.current.p1,
        matchRef.current.vsCpu ? undefined : inputRef.current.p2,
        paused
      );
      renderFrame();
      if (steps > 0) {
        syncHud(matchRef.current);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    renderFrame();
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [screen, paused, reducedMotion]);

  const p1Def = ROSTER.find((r) => r.id === p1Id) ?? ROSTER[0];
  const p2Def = ROSTER.find((r) => r.id === p2Id) ?? ROSTER[1] ?? ROSTER[0];
  const moveStick = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const radius = r.width / 2;
    let dx = e.clientX - (r.left + radius);
    let dy = e.clientY - (r.top + radius);
    const len = Math.hypot(dx, dy);
    if (len > radius) {
      dx = (dx / len) * radius;
      dy = (dy / len) * radius;
    }
    setKnob({ x: dx * 0.6, y: dy * 0.6 });
    inputRef.current.setStick(dx / radius, dy / radius);
  };
  const releaseStick = () => {
    setKnob({ x: 0, y: 0 });
    inputRef.current.setStick(0, 0);
  };
  const bindHold = (btn: 'left' | 'right' | 'jump' | 'block') => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      inputRef.current.setTouchButton(btn, true);
    },
    onPointerUp: (e: React.PointerEvent) => {
      e.preventDefault();
      inputRef.current.setTouchButton(btn, false);
    },
    onPointerLeave: () => inputRef.current.setTouchButton(btn, false),
    onPointerCancel: () => inputRef.current.setTouchButton(btn, false),
  });

  const bindAttack = (move: MoveKey) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      inputRef.current.triggerAttack(move, 1);
    },
    onClick: (e: React.MouseEvent) => {
      // Only fire from click on keyboard activation (detail === 0), avoiding duplicate fire after pointerdown
      if (e.detail === 0) {
        inputRef.current.triggerAttack(move, 1);
      }
    },
  });

  return (
    <main className="app-shell">
      <header className="top-nav">
        <div className="brand-group">
          <span className="brand-badge">SECTOR 7</span>
          <h1 className="brand-title">The Last Parcel Stands — Boardy Fighting Game</h1>
        </div>
        <nav className="nav-actions" aria-label="Game screens">
          <button type="button" className="btn" onClick={() => setScreen('title')}>
            Story Intro
          </button>
          <button type="button" className="btn" onClick={() => setScreen('select')}>
            Character Select
          </button>
          <button type="button" className="btn btn-primary" onClick={() => startFight(p1Id, p2Id, vsCpu)}>
            Play Warehouse Arena
          </button>
          <button
            type="button"
            className="btn"
            aria-pressed={reducedMotion}
            onClick={() => setReducedMotion((v) => !v)}
          >
            Motion: {reducedMotion ? 'Reduced' : 'Full'}
          </button>
          <button
            type="button"
            className="btn"
            aria-pressed={muted}
            onClick={() => {
              const next = !muted;
              soundRef.current.unlock();
              soundRef.current.setMuted(next);
              setMuted(next);
            }}
          >
            Sound: {muted ? 'Off' : 'On'}
          </button>
        </nav>
      </header>

      {screen === 'title' && (
        <section className="story-panel" aria-labelledby="story-title">
          <div>
            <span className="story-kicker">Original 2D Fighting Game Prototype</span>
            <h2 id="story-title" className="story-headline">
              The Last Parcel Stands.
            </h2>
            <div className="story-beats">
              <p className="story-beat">
                <strong>SETUP:</strong> Every midnight inside Sector 7&apos;s automated freight warehouse, an anonymous courier known only as Boardy straps on a corrugated smile and steps into the underground Iron Waybill tournament to keep the district&apos;s independent couriers free.
              </p>
              <p className="story-beat">
                <strong>TROUBLE:</strong> When neon-visor street prodigy Volt Kazama storms the dock to seize the master routing core, the warehouse lockdown traps eleven fighters inside a single steel cage.
              </p>
              <p className="story-beat story-turn">
                <strong>TURN:</strong> The parcel ticking inside Boardy&apos;s own cardboard helm isn&apos;t cargo at all—it is the warehouse&apos;s living ignition key, and it only opens for whoever is still standing at dawn. <strong>The Last Parcel Stands.</strong>
              </p>
            </div>
            <div className="nav-actions">
              <button type="button" className="btn btn-primary" onClick={() => setScreen('select')}>
                Skip Story / Character Select (Enter / Tap)
              </button>
              <button type="button" className="btn" onClick={() => startFight('boardy', 'volt', true)}>
                Start Instant Fight
              </button>
            </div>
          </div>

          <aside className="story-preview-card" aria-label="Prototype Matchup Summary">
            <div className="story-preview-title">Warehouse Sector 7 Clash</div>
            <div className="story-vs-row">
              <div className="mini-fighter">
                <span className="mini-fighter-name" style={{ color: '#38BDF8' }}>Boardy</span>
                <span className="mini-fighter-role">The last courier · Shoto / Electric Dash</span>
              </div>
              <span className="vs-pill">VS</span>
              <div className="mini-fighter" style={{ textAlign: 'right' }}>
                <span className="mini-fighter-name" style={{ color: '#FF2A4B' }}>Volt Kazama</span>
                <span className="mini-fighter-role">Crimson circuit · Neon Brawler</span>
              </div>
            </div>
            <p style={{ fontSize: 13, color: '#9ba8bc', lineHeight: 1.5 }}>
              Press <strong>Enter</strong> or <strong>Space</strong> or tap <strong>Skip Story</strong> to choose between Boardy and Volt Kazama, or jump straight into the Sector 7 Warehouse arena.
            </p>
          </aside>
        </section>
      )}

      {screen === 'select' && (
        <section className="select-panel" aria-labelledby="select-heading">
          <div className="select-header">
            <div>
              <h2 id="select-heading" style={{ fontSize: 22, fontWeight: 900 }}>
                Character Select — {ROSTER.length} Playable Fighters
              </h2>
              <p style={{ fontSize: 13, color: '#9ba8bc' }}>
                Select Player 1 fighter, toggle CPU or Local 2P Keyboard mode, and enter the Sector 7 Warehouse Arena.
              </p>
            </div>
            <div className="nav-actions">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  const idx = ROSTER.findIndex((r) => r.id === p2Id);
                  let next = ROSTER[(idx + 1) % ROSTER.length];
                  if (next.id === p1Id) next = ROSTER[(idx + 2) % ROSTER.length];
                  setP2Id(next.id);
                }}
              >
                Next Opponent ({p2Def.name})
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  const i = STAGE_DEFINITIONS.findIndex((st) => st.id === stageId);
                  setStageId(STAGE_DEFINITIONS[(i + 1) % STAGE_DEFINITIONS.length].id);
                }}
              >
                Stage: {(STAGE_DEFINITIONS.find((st) => st.id === stageId) ?? STAGE_DEFINITIONS[0]).name}
              </button>
              <button type="button" className="btn" onClick={() => setVsCpu((v) => !v)}>
                Mode: {vsCpu ? '1P vs CPU' : '2P Local Keyboard'}
              </button>
              <button type="button" className="btn btn-primary" onClick={() => startFight(p1Id, p2Id, vsCpu)}>
                Start Fight in Warehouse
              </button>
            </div>
          </div>

          <div className="selection-summary" role="status" aria-live="polite">
            <strong>P1 · {p1Def.name}</strong>
            <span>VS</span>
            <strong>{vsCpu ? 'CPU' : 'P2'} · {p2Def.name}</strong>
            <small>Choose your fighter below (all 12 are playable), then press Start Fight.</small>
          </div>
          <div className="playable-grid">
            {ROSTER.map((f) => {
              const isP1 = p1Id === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  className={`fighter-card ${isP1 ? 'selected' : ''}`}
                  aria-pressed={isP1}
                  aria-label={`Select ${f.name} as Player 1`}
                  onClick={() => {
                    setP1Id(f.id);
                    if (p2Id === f.id) setP2Id(ROSTER.find((r) => r.id !== f.id)!.id);
                  }}
                >
                  <div className="fighter-card-top">
                    <span className="fighter-name" style={{ color: f.color }}>
                      {f.name}
                    </span>
                    <span className="fighter-archetype">
                      {isP1 ? 'PLAYER 1' : 'OPPONENT'} · {f.title}
                    </span>
                  </div>
                  <div className="move-list">
                    <div className="move-chip">
                      <span>LP: {f.moves.light.name}</span>
                      <small>{f.moves.light.damage} dmg · Fast Jab</small>
                    </div>
                    <div className="move-chip">
                      <span>HP: {f.moves.heavy.name}</span>
                      <small>{f.moves.heavy.damage} dmg · Heavy Strike</small>
                    </div>
                    <div className="move-chip">
                      <span>UP: {f.moves.upper.name}</span>
                      <small>{f.moves.upper.damage} dmg · Rising Upper</small>
                    </div>
                    <div className="move-chip">
                      <span>SP: {f.moves.special.name}</span>
                      <small>{f.moves.special.damage} dmg · Projectile</small>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

        </section>
      )}
      {screen === 'fight' && (
        <section className="arena-layout" aria-label="Sector 7 Warehouse Fight Arena">
          <div className="hud-bar">
            <div className="fighter-hud">
              <div className="hud-meta">
                <span style={{ color: p1Def.color }}>P1 · {p1Def.name}</span>
                <span className="hp-num">{hud.p1Hp} / {MAX_HP} HP</span>
              </div>
              <div className="hp-track" role="progressbar" aria-label={`${p1Def.name} health`} aria-valuenow={hud.p1Hp} aria-valuemin={0} aria-valuemax={MAX_HP}>
                <div
                  className="hp-fill"
                  style={{
                    width: `${(hud.p1Hp / MAX_HP) * 100}%`,
                    background: hud.p1Hp > 50 ? '#10B981' : hud.p1Hp > 25 ? '#F59E0B' : '#EF4444',
                  }}
                />
              </div>
              <div className="super-track" role="progressbar" aria-label={`${p1Def.name} super gauge`} aria-valuenow={hud.p1Super} aria-valuemin={0} aria-valuemax={100}>
                <div className={`super-fill ${hud.p1Super >= 100 ? 'ready' : ''}`} style={{ width: `${hud.p1Super}%` }} />
              </div>
              <div className="win-pips" aria-label={`${p1Def.name} rounds won ${hud.wins[0]}`}>
                {[0, 1].map((i) => <span key={i} className={`pip ${hud.wins[0] > i ? 'on' : ''}`} />)}
              </div>
            </div>

            <div className="timer-box" aria-label="Match timer">
              <div className="timer-value">{hud.timerSeconds}</div>
              <div className="timer-label">ROUND {hud.round}</div>
            </div>

            <div className="fighter-hud right">
              <div className="hud-meta">
                <span className="hp-num">{hud.p2Hp} / {MAX_HP} HP</span>
                <span style={{ color: p2Def.color }}>{vsCpu ? 'CPU' : 'P2'} · {p2Def.name}</span>
              </div>
              <div className="hp-track" role="progressbar" aria-label={`${p2Def.name} health`} aria-valuenow={hud.p2Hp} aria-valuemin={0} aria-valuemax={MAX_HP}>
                <div
                  className="hp-fill"
                  style={{
                    width: `${(hud.p2Hp / MAX_HP) * 100}%`,
                    background: hud.p2Hp > 50 ? '#10B981' : hud.p2Hp > 25 ? '#F59E0B' : '#EF4444',
                  }}
                />
              </div>
              <div className="super-track" role="progressbar" aria-label={`${p2Def.name} super gauge`} aria-valuenow={hud.p2Super} aria-valuemin={0} aria-valuemax={100}>
                <div className={`super-fill ${hud.p2Super >= 100 ? 'ready' : ''}`} style={{ width: `${hud.p2Super}%` }} />
              </div>
              <div className="win-pips" aria-label={`${p2Def.name} rounds won ${hud.wins[1]}`}>
                {[0, 1].map((i) => <span key={i} className={`pip ${hud.wins[1] > i ? 'on' : ''}`} />)}
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
              background: '#131923',
              border: '1px solid #2e3a4b',
              borderRadius: 6,
              padding: '6px 12px',
              fontSize: 13,
            }}
          >
            <span style={{ fontWeight: 700, color: '#dce4f0' }}>Status: {hud.statusText}</span>
            <div className="nav-actions">
              <button type="button" className="btn" onClick={() => setPaused((p) => !p)}>
                {paused ? 'Resume (P)' : 'Pause (P)'}
              </button>
              <button type="button" className="btn btn-danger" onClick={handleRestart}>
                Restart Match (R)
              </button>
              <button type="button" className="btn" onClick={() => setScreen('select')}>
                Change Fighter
              </button>
            </div>
          </div>

          <div className="canvas-frame">
            <canvas
              ref={canvasRef}
              width={STAGE.width}
              height={STAGE.height}
              className="arena-canvas"
              aria-label="Warehouse Sector 7 combat canvas"
            />
            {(hud.winner || paused) && (
              <div className="match-banner" role="dialog" aria-live="polite">
                <h2>{paused && !hud.winner ? 'MATCH PAUSED' : hud.statusText}</h2>
                <p style={{ color: '#9ba8bc', fontSize: 14 }}>
                  {hud.winner
                    ? 'Tap Restart Match or press R to fight again immediately.'
                    : 'Tap Resume or Restart Match below.'}
                </p>
                <div className="nav-actions">
                  {paused && !hud.winner && (
                    <button type="button" className="btn btn-primary" onClick={() => setPaused(false)}>
                      Resume Fight
                    </button>
                  )}
                  <button type="button" className="btn btn-primary" onClick={handleRestart}>
                    Restart Match Now
                  </button>
                  <button type="button" className="btn" onClick={() => setScreen('select')}>
                    Back to Character Select
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="controls-dock" aria-label="Non-overlapping touch and click controls">
            <div className="dock-cluster">
              <div className="dock-label">Movement, Jump &amp; Block (Keys: A / D / W / S)</div>
              <div
                className="joystick"
                role="group"
                aria-label="Virtual joystick: drag left or right to walk, up to jump, down to block"
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.currentTarget.setPointerCapture(e.pointerId);
                  moveStick(e);
                }}
                onPointerMove={(e) => {
                  if (e.buttons || e.pointerType === 'touch') moveStick(e);
                }}
                onPointerUp={releaseStick}
                onPointerCancel={releaseStick}
              >
                <div className="joystick-knob" style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }} />
              </div>
              <div className="pad-grid">
                <button type="button" className="ctrl-btn" {...bindHold('left')}>
                  <span>◀ LEFT</span>
                  <small>Key: A</small>
                </button>
                <button type="button" className="ctrl-btn" {...bindHold('right')}>
                  <span>RIGHT ▶</span>
                  <small>Key: D</small>
                </button>
                <button type="button" className="ctrl-btn" {...bindHold('jump')}>
                  <span>▲ JUMP</span>
                  <small>Key: W</small>
                </button>
                <button type="button" className="ctrl-btn" {...bindHold('block')}>
                  <span>BLOCK</span>
                  <small>Key: S / Shift</small>
                </button>
              </div>
            </div>

            <div className="dock-cluster">
              <div className="dock-label">Six Attack Buttons (Keys: J / K / L / U / I / O or Numpad 1-6)</div>
              <div className="attack-grid">
                <button type="button" className="ctrl-btn" {...bindAttack('light')}>
                  <span>1. LP ({p1Def.moves.light.name})</span>
                  <small>Key: J / Z · {p1Def.moves.light.damage} dmg</small>
                </button>
                <button type="button" className="ctrl-btn" {...bindAttack('heavy')}>
                  <span>2. HP ({p1Def.moves.heavy.name})</span>
                  <small>Key: K / X · {p1Def.moves.heavy.damage} dmg</small>
                </button>
                <button type="button" className="ctrl-btn" {...bindAttack('heavy')}>
                  <span>3. HK (Sweep Kick)</span>
                  <small>Key: L · {p1Def.moves.heavy.damage} dmg</small>
                </button>
                <button type="button" className="ctrl-btn" {...bindAttack('upper')}>
                  <span>4. UP ({p1Def.moves.upper.name})</span>
                  <small>Key: U / C · {p1Def.moves.upper.damage} dmg</small>
                </button>
                <button type="button" className="ctrl-btn special-btn" {...bindAttack('special')}>
                  <span>5. SP ({p1Def.moves.special.name})</span>
                  <small>Key: I / V · {p1Def.moves.special.damage} dmg</small>
                </button>
                <button type="button" className="ctrl-btn special-btn" {...bindAttack('special')}>
                  <span>6. SUPER ({p1Def.moves.special.name})</span>
                  <small>Key: O · Super Burst</small>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
export default PlayableApp;
