import { useEffect, useRef, useState } from "react";

const GRID = 20;
const TILE = 21;
const W = GRID * TILE;
const H = GRID * TILE;

export default function SnakeGame() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const modeRef = useRef("idle");

  const [mode, setMode] = useState("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem("arcade_snake_best") || "0") || 0);

  const gRef = useRef({
    snake: [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ],
    dir: { x: 1, y: 0 },
    queue: [],
    food: { x: 15, y: 10 },
    acc: 0,
    score: 0,
  });

  const spawnFood = (snake) => {
    let f;
    do {
      f = {
        x: Math.floor(Math.random() * GRID),
        y: Math.floor(Math.random() * GRID),
      };
    } while (snake.some((s) => s.x === f.x && s.y === f.y));
    return f;
  };

  const start = () => {
    const snake = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ];
    gRef.current = {
      snake,
      dir: { x: 1, y: 0 },
      queue: [],
      food: spawnFood(snake),
      acc: 0,
      score: 0,
    };
    setScore(0);
    modeRef.current = "playing";
    setMode("playing");
  };

  const queueDir = (dx, dy) => {
    if (modeRef.current === "idle") start();
    const g = gRef.current;
    const last = g.queue.length ? g.queue[g.queue.length - 1] : g.dir;
    if (last.x + dx === 0 && last.y + dy === 0) return;
    if (last.x === dx && last.y === dy) return;
    if (g.queue.length < 3) g.queue.push({ x: dx, y: dy });
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "ArrowUp" || e.code === "KeyW") { e.preventDefault(); queueDir(0, -1); }
      else if (e.code === "ArrowDown" || e.code === "KeyS") { e.preventDefault(); queueDir(0, 1); }
      else if (e.code === "ArrowLeft" || e.code === "KeyA") { e.preventDefault(); queueDir(-1, 0); }
      else if (e.code === "ArrowRight" || e.code === "KeyD") { e.preventDefault(); queueDir(1, 0); }
      else if (e.code === "Space" && modeRef.current !== "playing") { e.preventDefault(); start(); }
      else if (e.code === "KeyR" && modeRef.current === "gameover") start();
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
      const s = gRef.current.score;
      setBest((prev) => {
        if (s > prev) {
          localStorage.setItem("arcade_snake_best", String(s));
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
        g.acc += dt;
        const speed = Math.max(0.085, 0.135 - g.score * 0.002);
        if (g.acc >= speed) {
          g.acc = 0;
          if (g.queue.length > 0) g.dir = g.queue.shift();
          const head = {
            x: g.snake[0].x + g.dir.x,
            y: g.snake[0].y + g.dir.y,
          };

          if (
            head.x < 0 ||
            head.x >= GRID ||
            head.y < 0 ||
            head.y >= GRID ||
            g.snake.some((s) => s.x === head.x && s.y === head.y)
          ) {
            endGame();
          } else {
            g.snake.unshift(head);
            if (head.x === g.food.x && head.y === g.food.y) {
              g.score += 1;
              setScore(g.score);
              g.food = spawnFood(g.snake);
            } else {
              g.snake.pop();
            }
          }
        }
      }

      // Draw board
      ctx.fillStyle = "#08120c";
      ctx.fillRect(0, 0, W, H);
      for (let y = 0; y < GRID; y++) {
        for (let x = 0; x < GRID; x++) {
          ctx.fillStyle = (x + y) % 2 === 0 ? "#0c1b12" : "#0a160f";
          ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
        }
      }

      // Draw food (glowing apple)
      const fx = g.food.x * TILE + TILE / 2;
      const fy = g.food.y * TILE + TILE / 2;
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(fx, fy, TILE / 2 - 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fca5a5";
      ctx.beginPath();
      ctx.arc(fx - 2.5, fy - 2.5, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Draw snake
      g.snake.forEach((seg, idx) => {
        ctx.fillStyle = idx === 0 ? "#4ade80" : idx % 2 === 0 ? "#22c55e" : "#16a34a";
        ctx.fillRect(seg.x * TILE + 1.5, seg.y * TILE + 1.5, TILE - 3, TILE - 3);
        if (idx === 0) {
          ctx.fillStyle = "#052e16";
          ctx.fillRect(seg.x * TILE + 5, seg.y * TILE + 5, 3, 3);
          ctx.fillRect(seg.x * TILE + TILE - 8, seg.y * TILE + 5, 3, 3);
        }
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="arcade-game-wrap">
      <div className="arcade-hud">
        <div className="flappy-hud-box">
          <span className="flappy-hud-label">SCORE</span>
          <span className="flappy-hud-val">{score}</span>
        </div>
        <div className="flappy-hud-box">
          <span className="flappy-hud-label">BEST</span>
          <span className="flappy-hud-val amber">{best}</span>
        </div>
      </div>

      <div className="arcade-stage">
        <canvas ref={canvasRef} width={W} height={H} className="arcade-canvas" />
        {mode === "idle" && (
          <div className="arcade-overlay">
            <p className="flappy-eyebrow">// ARCADE_03</p>
            <h2>SNAKE</h2>
            <p className="flappy-hint">ARROWS / WASD TO STEER</p>
            <button type="button" className="btn-signal" onClick={start}>[ START GAME ]</button>
          </div>
        )}
        {mode === "gameover" && (
          <div className="arcade-overlay">
            <p className="flappy-eyebrow">// GAME_OVER</p>
            <h2>SCORE: {score}</h2>
            <p className="flappy-final">BEST: <span className="amber">{best}</span></p>
            <button type="button" className="btn-signal" onClick={start}>[ PLAY AGAIN (R) ]</button>
          </div>
        )}
      </div>

      <div className="dpad">
        <button type="button" onClick={() => queueDir(0, -1)}>▲</button>
        <div className="dpad-row">
          <button type="button" onClick={() => queueDir(-1, 0)}>◀</button>
          <button type="button" onClick={() => queueDir(0, 1)}>▼</button>
          <button type="button" onClick={() => queueDir(1, 0)}>▶</button>
        </div>
      </div>
    </div>
  );
}
