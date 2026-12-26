import { useEffect, useRef, useState } from "react";

const W = 540;
const H = 260;
const GROUND_Y = 212;
const DINO_X = 72;
const GRAVITY = 0.62;
const JUMP_VEL = -12.2;

export default function DinoGame() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const modeRef = useRef("idle");

  const [mode, setMode] = useState("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem("arcade_dino_best") || "0") || 0);

  const gRef = useRef({
    y: GROUND_Y,
    vel: 0,
    onGround: true,
    obstacles: [],
    clouds: [{ x: 140, y: 55 }, { x: 380, y: 80 }],
    spawnTimer: 0,
    score: 0,
    legPhase: 0,
  });

  const start = () => {
    gRef.current = {
      y: GROUND_Y,
      vel: 0,
      onGround: true,
      obstacles: [],
      clouds: [{ x: 140, y: 55 }, { x: 380, y: 80 }],
      spawnTimer: 0.9,
      score: 0,
      legPhase: 0,
    };
    setScore(0);
    modeRef.current = "playing";
    setMode("playing");
  };

  const jump = () => {
    if (modeRef.current === "idle" || modeRef.current === "gameover") {
      start();
      return;
    }
    const g = gRef.current;
    if (g.onGround) {
      g.vel = JUMP_VEL;
      g.onGround = false;
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault();
        jump();
      } else if (e.code === "KeyR" && modeRef.current === "gameover") {
        start();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let last = performance.now();

    const endGame = () => {
      modeRef.current = "gameover";
      setMode("gameover");
      const s = Math.floor(gRef.current.score);
      setBest((prev) => {
        if (s > prev) {
          localStorage.setItem("arcade_dino_best", String(s));
          return s;
        }
        return prev;
      });
    };

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const g = gRef.current;

      if (modeRef.current === "playing") {
        const speed = 280 + Math.min(g.score * 0.65, 180);
        g.score += dt * 12;
        setScore(Math.floor(g.score));
        g.legPhase += dt * 14;

        g.vel += GRAVITY;
        g.y += g.vel;
        if (g.y >= GROUND_Y) {
          g.y = GROUND_Y;
          g.vel = 0;
          g.onGround = true;
        }

        g.spawnTimer -= dt;
        if (g.spawnTimer <= 0) {
          const h = 32 + Math.floor(Math.random() * 20);
          g.obstacles.push({ x: W + 20, w: 22, h });
          g.spawnTimer = 1.15 + Math.random() * 0.85;
        }

        for (let i = g.obstacles.length - 1; i >= 0; i--) {
          const ob = g.obstacles[i];
          ob.x -= speed * dt;
          if (ob.x < -30) {
            g.obstacles.splice(i, 1);
            continue;
          }
          // Forgiving collision box
          if (
            DINO_X + 26 > ob.x + 4 &&
            DINO_X + 4 < ob.x + ob.w - 4 &&
            g.y > GROUND_Y - ob.h + 6
          ) {
            endGame();
          }
        }
      }

      // Draw
      ctx.fillStyle = "#111";
      ctx.fillRect(0, 0, W, H);

      // Clouds
      ctx.fillStyle = "#262626";
      for (const c of g.clouds) {
        if (modeRef.current === "playing") c.x -= 0.4;
        if (c.x < -60) c.x = W + 40;
        ctx.fillRect(c.x, c.y, 44, 12);
        ctx.fillRect(c.x + 8, c.y - 6, 26, 8);
      }

      // Ground line
      ctx.strokeStyle = "#525252";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.lineTo(W, GROUND_Y);
      ctx.stroke();

      // Obstacles (cactus)
      for (const ob of g.obstacles) {
        ctx.fillStyle = "#ff3d00";
        ctx.fillRect(ob.x + 6, GROUND_Y - ob.h, 10, ob.h);
        ctx.fillRect(ob.x, GROUND_Y - ob.h + 12, 6, 10);
        ctx.fillRect(ob.x + 16, GROUND_Y - ob.h + 8, 6, 10);
      }

      // Dino
      const dy = g.y - 38;
      ctx.fillStyle = "#f0f0f0";
      ctx.fillRect(DINO_X, dy + 10, 22, 20); // body
      ctx.fillRect(DINO_X + 12, dy, 18, 16); // head
      ctx.fillRect(DINO_X - 8, dy + 16, 10, 8); // tail
      // Eye
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(DINO_X + 22, dy + 4, 3, 3);
      // Legs
      ctx.fillStyle = "#f0f0f0";
      const legSwap = g.onGround && modeRef.current === "playing" && Math.sin(g.legPhase) > 0;
      ctx.fillRect(DINO_X + 2, dy + 30, 5, legSwap ? 8 : 5);
      ctx.fillRect(DINO_X + 13, dy + 30, 5, legSwap ? 5 : 8);

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="arcade-game-wrap wide">
      <div className="arcade-hud wide">
        <div className="flappy-hud-box">
          <span className="flappy-hud-label">SCORE</span>
          <span className="flappy-hud-val">{score}</span>
        </div>
        <div className="flappy-hud-box">
          <span className="flappy-hud-label">BEST</span>
          <span className="flappy-hud-val amber">{best}</span>
        </div>
      </div>

      <div className="arcade-stage wide" onClick={jump}>
        <canvas ref={canvasRef} width={W} height={H} className="arcade-canvas" />
        {mode === "idle" && (
          <div className="arcade-overlay">
            <p className="flappy-eyebrow">// ARCADE_04</p>
            <h2>DINO RUNNER</h2>
            <p className="flappy-hint">SPACE / UP / CLICK TO JUMP</p>
            <button type="button" className="btn-signal" onClick={(e) => { e.stopPropagation(); jump(); }}>
              [ START RUN ]
            </button>
          </div>
        )}
        {mode === "gameover" && (
          <div className="arcade-overlay">
            <p className="flappy-eyebrow">// CRASHED</p>
            <h2>SCORE: {score}</h2>
            <p className="flappy-final">BEST: <span className="amber">{best}</span></p>
            <button type="button" className="btn-signal" onClick={(e) => { e.stopPropagation(); start(); }}>
              [ RETRY (R) ]
            </button>
          </div>
        )}
      </div>
      <p className="flappy-footer-hint"><span>SPACE</span> / <span>↑</span> / <span>CLICK</span> to jump</p>
    </div>
  );
}
