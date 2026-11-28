import React, { useEffect, useRef, useState } from 'react';
import {
  FUTURE_ROSTER_SLOTS,
  FighterId,
  MoveKey,
  PLAYABLE_FIGHTERS,
  PLAYABLE_ORDER,
} from './game/roster';
import {
  MatchState,
  STAGE,
  createMatch,
  emptyInput,
  resetMatch,
} from './game/rules';
import { renderArena } from './game/render';
import { FixedLoopRuntime } from './game/runtime';
import { InputController } from './game/input';

type ScreenMode = 'title' | 'select' | 'fight';

export function App(): React.ReactElement {
  const [screen, setScreen] = useState<ScreenMode>('title');
  const [p1Id, setP1Id] = useState<FighterId>('boardy');
  const [p2Id, setP2Id] = useState<FighterId>('volt');
  const [aiEnabled, setAiEnabled] = useState<boolean>(true);
  const [paused, setPaused] = useState<boolean>(false);
  const [hudSnapshot, setHudSnapshot] = useState<{
    p1Hp: number;
    p1Max: number;
    p2Hp: number;
    p2Max: number;
    timer: number;
    winner: string | null;
    lastEvent: string;
  }>({
    p1Hp: PLAYABLE_FIGHTERS.boardy.maxHealth,
    p1Max: PLAYABLE_FIGHTERS.boardy.maxHealth,
    p2Hp: PLAYABLE_FIGHTERS.volt.maxHealth,
    p2Max: PLAYABLE_FIGHTERS.volt.maxHealth,
    timer: 99,
    winner: null,
    lastEvent: 'Select your fighter or skip the intro to enter Sector 7.',
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const matchRef = useRef<MatchState>(createMatch('boardy', 'volt', true));
  const runtimeRef = useRef<FixedLoopRuntime>(new FixedLoopRuntime());
  const inputRef = useRef<InputController>(new InputController());

  const startFight = (first: FighterId = p1Id, second: FighterId = p2Id, vsCpu: boolean = aiEnabled) => {
    const fresh = createMatch(first, second, vsCpu);
    matchRef.current = fresh;
    runtimeRef.current.resetClock();
    inputRef.current.clearAll();
    setPaused(false);
    setScreen('fight');
    syncHud(fresh);
  };

  const handleRestart = () => {
    resetMatch(matchRef.current);
    runtimeRef.current.resetClock();
    inputRef.current.clearAll();
    setPaused(false);
    syncHud(matchRef.current);
  };

  const syncHud = (m: MatchState) => {
    setHudSnapshot({
      p1Hp: Math.max(0, Math.round(m.fighters[0].hp)),
      p1Max: m.fighters[0].maxHp,
      p2Hp: Math.max(0, Math.round(m.fighters[1].hp)),
      p2Max: m.fighters[1].maxHp,
      timer: m.timerSeconds,
      winner: m.winner,
      lastEvent: m.lastEvent,
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        if (screen === 'fight') e.preventDefault();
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

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [screen, p1Id, p2Id, aiEnabled]);

  useEffect(() => {
    if (screen !== 'fight') return;
    let rafId = 0;

    const tick = (now: number) => {
      const steps = runtimeRef.current.advance(
        now,
        matchRef.current,
        inputRef.current.p1,
        matchRef.current.aiEnabled ? undefined : inputRef.current.p2,
        paused
      );

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          renderArena(ctx, matchRef.current);
        }
      }

      if (steps > 0) {
        syncHud(matchRef.current);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const initialCanvas = canvasRef.current;
    if (initialCanvas) {
      const ctx = initialCanvas.getContext('2d');
      if (ctx) renderArena(ctx, matchRef.current);
    }

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [screen, paused]);

  const p1Data = PLAYABLE_FIGHTERS[p1Id];
  const p2Data = PLAYABLE_FIGHTERS[p2Id];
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
    onClick: () => {
      inputRef.current.triggerAttack(move, 1);
    },
  });

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="brand-group">
          <span className="brand-badge">SECTOR 7</span>
          <h1 className="brand-title">The Last Parcel Stands — Boardy Fighting Game</h1>
        </div>
        <nav className="nav-actions" aria-label="Game screens">
          <button
            type="button"
            className="btn"
            onClick={() => setScreen('title')}
          >
            Story Intro
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setScreen('select')}
          >
            Fighter Select
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => startFight(p1Id, p2Id, aiEnabled)}
          >
            Enter Warehouse Fight
          </button>
        </nav>
      </header>

      {screen === 'title' && (
        <section className="story-panel" aria-labelledby="story-title">
          <div>
            <span className="story-kicker">Original 2D Arcade Fighter Prototype</span>
            <h2 id="story-title" className="story-headline">
              The Last Parcel Stands
            </h2>
            <div className="story-beats">
              <p className="story-beat">
                <strong>Setup:</strong> Boardy, a mild-mannered courier wearing a smiling cardboard box helmet and crisp navy suit, clocks in for the midnight shift at Automated Fulfillment Warehouse Sector 7.
              </p>
              <p className="story-beat">
                <strong>Trouble:</strong> Rogue cyber-brawlers led by Volt Kazama storm the shipping floor to hijack the central cargo core, turning the conveyor bay into an underground fighting pit.
              </p>
              <p className="story-beat story-turn">
                <strong>Turn:</strong> The mystery parcel Boardy swore to protect is the warehouse&apos;s master override core—and it channels high-voltage courier arts through his cardboard helm: The Last Parcel Stands.
              </p>
            </div>
            <div className="nav-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setScreen('select')}
              >
                Skip Intro / Choose Fighter (Enter / Tap)
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => startFight('boardy', 'volt', true)}
              >
                Quick Fight Now
              </button>
            </div>
          </div>

          <aside className="story-preview-card" aria-label="Prototype Matchup Summary">
            <div className="story-preview-title">Featured Warehouse Clash</div>
            <div className="story-vs-row">
              <div className="mini-fighter">
                <span className="mini-fighter-name" style={{ color: '#c89d66' }}>Boardy</span>
                <span className="mini-fighter-role">Shoto / Electric Dash Hybrid</span>
              </div>
              <span className="vs-pill">VS</span>
              <div className="mini-fighter" style={{ textAlign: 'right' }}>
                <span className="mini-fighter-name" style={{ color: '#ff2a4b' }}>Volt Kazama</span>
                <span className="mini-fighter-role">Cyber-Street Rushdown</span>
              </div>
            </div>
            <p style={{ fontSize: 13, color: '#9ba8bc', lineHeight: 1.5 }}>
              Press <strong>Enter</strong> or <strong>Space</strong> or tap <strong>Skip Intro</strong> to pick your fighter, or launch directly into the Warehouse Sector 7 arena.
            </p>
          </aside>
        </section>
      )}

      {screen === 'select' && (
        <section className="select-panel" aria-labelledby="select-heading">
          <div className="select-header">
            <div>
              <h2 id="select-heading" style={{ fontSize: 22, fontWeight: 900 }}>
                Character Select — Playable Prototype Roster (2 / 11 Active)
              </h2>
              <p style={{ fontSize: 13, color: '#9ba8bc' }}>
                Choose Player 1 and opponent, toggle CPU or 2P local keyboard, then launch the Warehouse Arena.
              </p>
            </div>
            <div className="nav-actions">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  const nextP1: FighterId = p1Id === 'boardy' ? 'volt' : 'boardy';
                  const nextP2: FighterId = nextP1 === 'boardy' ? 'volt' : 'boardy';
                  setP1Id(nextP1);
                  setP2Id(nextP2);
                }}
              >
                Swap Sides ({PLAYABLE_FIGHTERS[p1Id].name} vs {PLAYABLE_FIGHTERS[p2Id].name})
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => setAiEnabled((v) => !v)}
              >
                Opponent: {aiEnabled ? 'CPU Brawler' : 'Local 2P Keyboard'}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => startFight(p1Id, p2Id, aiEnabled)}
              >
                Start Warehouse Match
              </button>
            </div>
          </div>

          <div className="playable-grid">
            {PLAYABLE_ORDER.map((id) => {
              const f = PLAYABLE_FIGHTERS[id];
              const isP1 = p1Id === id;
              return (
                <button
                  key={id}
                  type="button"
                  className={`fighter-card ${isP1 ? 'selected' : ''}`}
                  onClick={() => {
                    setP1Id(id);
                    setP2Id(id === 'boardy' ? 'volt' : 'boardy');
                  }}
                >
                  <div className="fighter-card-top">
                    <span className="fighter-name" style={{ color: f.palette.primary }}>
                      {f.name}
                    </span>
                    <span className="fighter-archetype">
                      {isP1 ? 'PLAYER 1' : 'OPPONENT'} · {f.archetype}
                    </span>
                  </div>
                  <p style={{ fontSize: 13, color: '#dce4f0', lineHeight: 1.45 }}>
                    {f.bio}
                  </p>
                  <div className="move-list">
                    <div className="move-chip">
                      <span>1. {f.moves.light.name}</span>
                      <small>{f.moves.light.damage} dmg · Fast</small>
                    </div>
                    <div className="move-chip">
                      <span>2. {f.moves.heavy.name}</span>
                      <small>{f.moves.heavy.damage} dmg · Strike</small>
                    </div>
                    <div className="move-chip">
                      <span>3. {f.moves.upper.name}</span>
                      <small>{f.moves.upper.damage} dmg · Launcher</small>
                    </div>
                    <div className="move-chip">
                      <span>4. {f.moves.special.name}</span>
                      <small>{f.moves.special.damage} dmg · Signature</small>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="future-roster-box">
            <div className="future-roster-title">
              Extensible Roster Architecture — 9 Reserved Original Fighter Slots (Planned Roster)
            </div>
            <div className="future-grid">
              {FUTURE_ROSTER_SLOTS.map((slot) => (
                <div key={slot.id} className="future-slot">
                  <div className="future-slot-name">
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        background: slot.accent,
                        display: 'inline-block',
                      }}
                    />
                    {slot.name}
                  </div>
                  <div className="future-slot-role">
                    {slot.archetype} · {slot.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
