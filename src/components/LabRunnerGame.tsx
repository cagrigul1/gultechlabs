import { useEffect, useRef, useState, useCallback } from 'react';
import { RotateCcw, Play } from 'lucide-react';
import type { Lang } from '../data/content';

interface LabRunnerGameProps {
  lang: Lang;
  isDark: boolean;
}

type ObstacleKind = 'cactus' | 'sensor' | 'ai_node';

interface Obstacle {
  x: number;
  w: number;
  h: number;
  kind: ObstacleKind;
  yOffset: number;
}

interface CloudDot {
  x: number;
  y: number;
  w: number;
}

const CANVAS_W = 680;
const CANVAS_H = 210;
const GROUND_Y = 176;
const PLAYER_X = 68;
const PLAYER_W = 24;
const PLAYER_H = 42;

export function LabRunnerGame({ lang, isDark }: LabRunnerGameProps) {
  const isTr = lang === 'tr';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    const saved = window.localStorage.getItem('gultech-runner-hi');
    return saved ? parseInt(saved, 10) || 0 : 0;
  });

  // Mutable simulation ref for 60fps zero-re-render game loop
  const simRef = useRef({
    status: 'idle' as 'idle' | 'playing' | 'gameover',
    playerY: GROUND_Y,
    vy: 0,
    onGround: true,
    runFrame: 0,
    speed: 290,
    distance: 0,
    spawnTimer: 1.0,
    obstacles: [] as Obstacle[],
    groundOffset: 0,
    clouds: [
      { x: 160, y: 42, w: 34 },
      { x: 420, y: 60, w: 24 },
      { x: 610, y: 36, w: 40 },
    ] as CloudDot[],
    hi: highScore,
  });

  const resetAndStart = useCallback(() => {
    const s = simRef.current;
    s.status = 'playing';
    s.playerY = GROUND_Y;
    s.vy = 0;
    s.onGround = true;
    s.runFrame = 0;
    s.speed = 300;
    s.distance = 0;
    s.spawnTimer = 0.85;
    s.obstacles = [];
    setScore(0);
    setGameState('playing');
  }, []);

  const triggerJump = useCallback(() => {
    const s = simRef.current;
    if (s.status === 'idle' || s.status === 'gameover') {
      resetAndStart();
      s.vy = -560;
      s.onGround = false;
      return;
    }
    if (s.onGround) {
      s.vy = -560;
      s.onGround = false;
    }
  }, [resetAndStart]);

  // Keyboard controls (Space / ArrowUp / W)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        triggerJump();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerJump]);

  // Main 60fps Canvas Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const drawPlayer = (
      x: number,
      bottomY: number,
      frame: number,
      jumping: boolean,
      ink: string,
      bg: string
    ) => {
      ctx.save();
      ctx.translate(x, bottomY);

      // Ground shadow (scales softly when airborne)
      const airHeight = Math.max(0, GROUND_Y - bottomY);
      const shadowScale = Math.max(0.35, 1 - airHeight / 130);
      ctx.fillStyle = ink;
      ctx.globalAlpha = 0.14 * shadowScale;
      ctx.beginPath();
      ctx.ellipse(0, GROUND_Y - bottomY + 1, 13 * shadowScale, 3.5 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Animated legs
      const stride = jumping ? 6 : Math.sin(frame * 18) * 6;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-4, -10);
      ctx.lineTo(-4 - stride, -1);
      ctx.moveTo(4, -10);
      ctx.lineTo(4 + stride, -1);
      ctx.stroke();

      // Monochrome Lab Coat Torso (exact GULTECHLABS character!)
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.moveTo(-9, -10);
      ctx.lineTo(-7, -28);
      ctx.quadraticCurveTo(0, -31, 7, -28);
      ctx.lineTo(9, -10);
      ctx.closePath();
      ctx.fill();

      // Crisp coat center line
      ctx.strokeStyle = bg;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(1, -28);
      ctx.lineTo(1, -13);
      ctx.stroke();

      // Round geometric head + glasses eyes facing right
      ctx.fillStyle = bg;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, -37, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(3.5, -37, 1.4, 0, Math.PI * 2);
      ctx.arc(7.2, -37, 1.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawObstacle = (ob: Obstacle, ink: string, bg: string) => {
      const topY = GROUND_Y - ob.h - ob.yOffset;
      ctx.save();
      ctx.strokeStyle = ink;
      ctx.fillStyle = ink;
      ctx.lineWidth = 2;

      if (ob.kind === 'cactus') {
        // Minimal architectural field cactus
        const cx = ob.x + ob.w / 2;
        ctx.lineCap = 'square';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(cx, GROUND_Y);
        ctx.lineTo(cx, topY + 3);
        // Left arm
        ctx.moveTo(cx, topY + ob.h * 0.55);
        ctx.lineTo(cx - 8, topY + ob.h * 0.55);
        ctx.lineTo(cx - 8, topY + ob.h * 0.25);
        // Right arm
        ctx.moveTo(cx, topY + ob.h * 0.42);
        ctx.lineTo(cx + 8, topY + ob.h * 0.42);
        ctx.lineTo(cx + 8, topY + ob.h * 0.16);
        ctx.stroke();
      } else if (ob.kind === 'sensor') {
        // AgriTech field telemetry sensor mast
        const cx = ob.x + ob.w / 2;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx - 7, GROUND_Y);
        ctx.lineTo(cx + 7, GROUND_Y);
        ctx.moveTo(cx, GROUND_Y);
        ctx.lineTo(cx, topY + 9);
        ctx.stroke();

        // Sensor head box
        ctx.fillStyle = bg;
        ctx.fillRect(cx - 7, topY + 6, 14, 10);
        ctx.strokeRect(cx - 7, topY + 6, 14, 10);

        // Top antenna dot + tiny signal arc
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(cx, topY + 2, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, topY + 2, 7, -Math.PI * 0.85, -Math.PI * 0.15);
        ctx.stroke();
      } else {
        // AI Geometric Data Cube obstacle
        ctx.fillStyle = bg;
        ctx.fillRect(ob.x, topY, ob.w, ob.h);
        ctx.strokeRect(ob.x, topY, ob.w, ob.h);
        // Crisp inner AI matrix diagonal + nodes
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(ob.x + 5, topY + 5);
        ctx.lineTo(ob.x + ob.w - 5, topY + ob.h - 5);
        ctx.moveTo(ob.x + ob.w - 5, topY + 5);
        ctx.lineTo(ob.x + 5, topY + ob.h - 5);
        ctx.stroke();
        ctx.fillStyle = ink;
        ctx.fillRect(ob.x + ob.w / 2 - 3, topY + ob.h / 2 - 3, 6, 6);
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.045, (now - lastTime) / 1000);
      lastTime = now;

      const s = simRef.current;
      const bg = isDark ? '#111111' : '#FAFAF8';
      const ink = isDark ? '#F5F5F3' : '#141414';
      const muted = isDark ? '#333333' : '#D4D4CE';

      // Physics update when playing
      if (s.status === 'playing') {
        s.speed = Math.min(540, s.speed + dt * 9.5);
        s.distance += s.speed * dt;
        s.runFrame += dt;
        s.groundOffset = (s.groundOffset + s.speed * dt) % 32;

        // Gravity & jump
        s.vy += 1680 * dt;
        s.playerY += s.vy * dt;
        if (s.playerY >= GROUND_Y) {
          s.playerY = GROUND_Y;
          s.vy = 0;
          s.onGround = true;
        }

        // Scroll minimal clouds
        for (const c of s.clouds) {
          c.x -= s.speed * 0.14 * dt;
          if (c.x + c.w < -10) {
            c.x = CANVAS_W + 20 + Math.random() * 60;
            c.y = 26 + Math.random() * 52;
          }
        }

        // Spawn obstacles
        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          const roll = Math.random();
          let ob: Obstacle;
          if (roll < 0.42) {
            ob = {
              x: CANVAS_W + 20,
              w: 22,
              h: 28 + Math.round(Math.random() * 14),
              kind: 'cactus',
              yOffset: 0,
            };
          } else if (roll < 0.74) {
            ob = {
              x: CANVAS_W + 20,
              w: 20,
              h: 34 + Math.round(Math.random() * 10),
              kind: 'sensor',
              yOffset: 0,
            };
          } else {
            ob = {
              x: CANVAS_W + 20,
              w: 24,
              h: 24,
              kind: 'ai_node',
              yOffset: Math.random() > 0.65 ? 16 : 0,
            };
          }
          s.obstacles.push(ob);
          const minGap = Math.max(0.75, 1.38 - (s.speed - 300) / 550);
          s.spawnTimer = minGap + Math.random() * 0.65;
        }

        // Move obstacles & check forgiving hitbox collision
        const pLeft = PLAYER_X - PLAYER_W * 0.34;
        const pRight = PLAYER_X + PLAYER_W * 0.34;
        const pTop = s.playerY - PLAYER_H + 8;
        const pBottom = s.playerY - 2;

        for (let i = s.obstacles.length - 1; i >= 0; i--) {
          const ob = s.obstacles[i];
          ob.x -= s.speed * dt;
          if (ob.x + ob.w < -30) {
            s.obstacles.splice(i, 1);
            continue;
          }
          const oLeft = ob.x + 4;
          const oRight = ob.x + ob.w - 4;
          const oTop = GROUND_Y - ob.h - ob.yOffset + 4;
          const oBottom = GROUND_Y - ob.yOffset;

          if (pRight > oLeft && pLeft < oRight && pBottom > oTop && pTop < oBottom) {
            s.status = 'gameover';
            const finalScore = Math.floor(s.distance / 18);
            setScore(finalScore);
            if (finalScore > s.hi) {
              s.hi = finalScore;
              setHighScore(finalScore);
              try {
                window.localStorage.setItem('gultech-runner-hi', String(finalScore));
              } catch {
                // ignore
              }
            }
            setGameState('gameover');
            break;
          }
        }

        const liveScore = Math.floor(s.distance / 18);
        setScore(liveScore);
      }

      // ==================== RENDER FRAME ====================
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Minimal monochrome sky horizon clouds
      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.4;
      for (const c of s.clouds) {
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(c.x + c.w, c.y);
        ctx.moveTo(c.x + 6, c.y - 5);
        ctx.lineTo(c.x + c.w - 8, c.y - 5);
        ctx.stroke();
      }

      // Crisp horizon ground line
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.lineTo(CANVAS_W, GROUND_Y);
      ctx.stroke();

      // Scrolling architectural soil/grid ticks underneath horizon
      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.2;
      for (let gx = -s.groundOffset; gx < CANVAS_W; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, GROUND_Y + 7);
        ctx.lineTo(gx + 10, GROUND_Y + 7);
        ctx.moveTo(gx + 16, GROUND_Y + 14);
        ctx.lineTo(gx + 21, GROUND_Y + 14);
        ctx.stroke();
      }

      // Draw obstacles
      for (const ob of s.obstacles) {
        drawObstacle(ob, ink, bg);
      }

      // Draw GULTECHLABS Lab Runner Character
      drawPlayer(PLAYER_X, s.playerY, s.runFrame, !s.onGround, ink, bg);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isDark]);

  return (
    <div className="rounded-xl border border-[#0D0D0D] dark:border-white/25 overflow-hidden bg-[#FAFAF8] dark:bg-[#111111]">
      {/* Mini Arcade HUD Strip */}
      <div className="px-4 py-2 border-b border-black/10 dark:border-white/10 flex items-center justify-between text-[11px] font-mono-tech">
        <span className="font-semibold uppercase tracking-wider text-[#0D0D0D] dark:text-[#F5F5F3]">
          GULTECH RUNNER · {isTr ? 'TARIM & AI' : 'AGRI & AI'}
        </span>
        <div className="flex items-center gap-4 text-neutral-600 dark:text-neutral-400">
          <span>
            HI {String(Math.max(highScore, score)).padStart(5, '0')}
          </span>
          <span className="font-semibold text-[#0D0D0D] dark:text-[#F5F5F3]">
            {String(score).padStart(5, '0')}
          </span>
        </div>
      </div>

      {/* Interactive Canvas (clean sibling overlays — no nested buttons) */}
      <div className="relative select-none touch-manipulation">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onClick={triggerJump}
          className="w-full h-auto block cursor-pointer"
        />

        {/* Idle Start Overlay */}
        {gameState === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FAFAF8]/65 dark:bg-[#111111]/65 backdrop-blur-[1px]">
            <button
              type="button"
              onClick={triggerJump}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono-tech font-semibold uppercase tracking-wider bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D] hover:opacity-85 transition-opacity cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              {isTr ? 'Oyunu Başlat' : 'Start Game'}
            </button>
            <span className="mt-2 font-mono-tech text-[10px] text-neutral-600 dark:text-neutral-400">
              {isTr ? 'SPACE / ↑ / Ekrana dokunarak zıpla' : 'Press SPACE / ↑ / Tap to jump'}
            </span>
          </div>
        )}

        {/* Game Over Overlay */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FAFAF8]/75 dark:bg-[#111111]/75 backdrop-blur-[1px]">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[#0D0D0D] dark:text-[#F5F5F3] mb-2.5">
              {isTr ? 'OYUN BİTTİ' : 'GAME OVER'}
            </p>
            <button
              type="button"
              onClick={resetAndStart}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-mono-tech font-semibold bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D] hover:opacity-85 transition-opacity cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isTr ? 'Tekrar Oyna' : 'Play Again'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
