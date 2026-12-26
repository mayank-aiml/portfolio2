import { useEffect, useRef, useState } from "react";

// 15 x 15 classic compact maze: 1=wall, 0=pellet, 2=empty, 3=power pellet
const BASE_MAP = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,3,0,0,0,0,0,1,0,0,0,0,0,3,1],
  [1,0,1,1,0,1,0,1,0,1,0,1,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,0,1,1,1,1,1,0,1,1,0,1],
  [1,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
  [1,1,1,0,1,2,2,2,2,2,1,0,1,1,1],
  [1,0,0,0,1,2,2,2,2,2,1,0,0,0,1],
  [1,0,1,0,1,1,1,1,1,1,1,0,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,0,1,0,1,0,1,0,1,1,0,1],
  [1,0,0,1,0,0,0,1,0,0,0,1,0,0,1],
  [1,1,0,1,0,1,1,1,1,1,0,1,0,1,1],
  [1,3,0,0,0,0,0,0,0,0,0,0,0,3,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

const ROWS = BASE_MAP.length;
const COLS = BASE_MAP[0].length;
const TILE = 28;
const W = COLS * TILE;
const H = ROWS * TILE;

const DIRS = {
  up: { dx: 0, dy: -1 },
  down: { dx: 0, dy: 1 },
  left: { dx: -1, dy: 0 },
  right: { dx: 1, dy: 0 },
};

const cloneMap = () => BASE_MAP.map((row) => [...row]);

export default function PacmanGame() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const modeRef = useRef("idle");

  const [mode, setMode] = useState("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem("arcade_pacman_best") || "0") || 0);

  const gRef = useRef({
    map: cloneMap(),
    pac: { x: 7, y: 9, dir: "right", nextDir: "right", moveAcc: 0 },
    ghosts: [
      { x: 6, y: 7, dir: "up", color: "#ef4444" },
      { x: 8, y: 7, dir: "up", color: "#f472b6" },
      { x: 7, y: 6, dir: "left", color: "#22d3ee" },
    ],
    ghostAcc: 0,
    frightened: 0,
    score: 0,
    mouth: 0,
  });

  const canMove = (map, x, y) => map[y] && map[y][x] !== undefined && map[y][x] !== 1;

  const start = () => {
    gRef.current = {
      map: cloneMap(),
      pac: { x: 7, y: 9, dir: "right", nextDir: "right", moveAcc: 0 },
      ghosts: [
        { x: 6, y: 7, dir: "up", color: "#ef4444" },
        { x: 8, y: 7, dir: "up", color: "#f472b6" },
        { x: 7, y: 6, dir: "left", color: "#22d3ee" },
      ],
      ghostAcc: 0,
      frightened: 0,
      score: 0,
      mouth: 0,
    };
    setScore(0);
    modeRef.current = "playing";
    setMode("playing");
  };

  const setDir = (dir) => {
    if (modeRef.current === "idle") start();
    gRef.current.pac.nextDir = dir;
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "ArrowUp" || e.code === "KeyW") { e.preventDefault(); setDir("up"); }
      else if (e.code === "ArrowDown" || e.code === "KeyS") { e.preventDefault(); setDir("down"); }
      else if (e.code === "ArrowLeft" || e.code === "KeyA") { e.preventDefault(); setDir("left"); }
      else if (e.code === "ArrowRight" || e.code === "KeyD") { e.preventDefault(); setDir("right"); }
      else if (e.code === "Space" && modeRef.current !== "playing") { e.preventDefault(); start(); }
      else if (e.code === "KeyR" && (modeRef.current === "gameover" || modeRef.current === "won")) start();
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

    const finish = (result) => {
      if (modeRef.current === result) return;
      modeRef.current = result;
      setMode(result);
      const s = gRef.current.score;
      setBest((prev) => {
        if (s > prev) {
          localStorage.setItem("arcade_pacman_best", String(s));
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
        g.mouth += dt * 10;
        if (g.frightened > 0) g.frightened = Math.max(0, g.frightened - dt);

        // Pac-Man step (easy, crisp pace)
        g.pac.moveAcc += dt;
        if (g.pac.moveAcc >= 0.16) {
          g.pac.moveAcc = 0;
          const nd = DIRS[g.pac.nextDir];
          if (canMove(g.map, g.pac.x + nd.dx, g.pac.y + nd.dy)) {
            g.pac.dir = g.pac.nextDir;
          }
          const cd = DIRS[g.pac.dir];
          if (canMove(g.map, g.pac.x + cd.dx, g.pac.y + cd.dy)) {
            g.pac.x += cd.dx;
            g.pac.y += cd.dy;
          }
          const cell = g.map[g.pac.y][g.pac.x];
          if (cell === 0) {
            g.map[g.pac.y][g.pac.x] = 2;
            g.score += 10;
            setScore(g.score);
          } else if (cell === 3) {
            g.map[g.pac.y][g.pac.x] = 2;
            g.score += 50;
            g.frightened = 6;
            setScore(g.score);
          }
          // Check win
          const remaining = g.map.some((row) => row.some((c) => c === 0 || c === 3));
          if (!remaining) finish("won");
        }

        // Ghosts step (slightly slower than Pac-Man so it's fair & fun)
        g.ghostAcc += dt;
        const ghostStep = g.frightened > 0 ? 0.34 : 0.27;
        if (g.ghostAcc >= ghostStep) {
          g.ghostAcc = 0;
          for (const gh of g.ghosts) {
            const options = Object.keys(DIRS).filter((d) => {
              const v = DIRS[d];
              return canMove(g.map, gh.x + v.dx, gh.y + v.dy);
            });
            if (options.length > 0) {
              // Gentle chase or random
              if (g.frightened <= 0 && Math.random() < 0.55) {
                options.sort((a, b) => {
                  const da = Math.hypot(gh.x + DIRS[a].dx - g.pac.x, gh.y + DIRS[a].dy - g.pac.y);
                  const db = Math.hypot(gh.x + DIRS[b].dx - g.pac.x, gh.y + DIRS[b].dy - g.pac.y);
                  return da - db;
                });
                gh.dir = options[0];
              } else {
                gh.dir = options[Math.floor(Math.random() * options.length)];
              }
              gh.x += DIRS[gh.dir].dx;
              gh.y += DIRS[gh.dir].dy;
            }
          }
        }

        // Collision check
        for (const gh of g.ghosts) {
          if (gh.x === g.pac.x && gh.y === g.pac.y) {
            if (g.frightened > 0) {
              gh.x = 7;
              gh.y = 7;
              g.score += 200;
              setScore(g.score);
            } else {
              finish("gameover");
            }
          }
        }
      }

      // Render maze
      ctx.fillStyle = "#050510";
      ctx.fillRect(0, 0, W, H);
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const val = g.map[r][c];
          const px = c * TILE;
          const py = r * TILE;
          if (val === 1) {
            ctx.fillStyle = "#172554";
            ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
            ctx.strokeStyle = "#3b82f6";
            ctx.lineWidth = 1.5;
            ctx.strokeRect(px + 2, py + 2, TILE - 4, TILE - 4);
          } else if (val === 0) {
            ctx.fillStyle = "#fde68a";
            ctx.beginPath();
            ctx.arc(px + TILE / 2, py + TILE / 2, 3, 0, Math.PI * 2);
            ctx.fill();
          } else if (val === 3) {
            const pulse = 5.5 + Math.sin(now / 150) * 1.5;
            ctx.fillStyle = "#ffb800";
            ctx.beginPath();
            ctx.arc(px + TILE / 2, py + TILE / 2, pulse, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Draw Pac-Man
      const pcx = g.pac.x * TILE + TILE / 2;
      const pcy = g.pac.y * TILE + TILE / 2;
      const open = 0.25 + Math.abs(Math.sin(g.mouth)) * 0.35;
      const rotMap = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 };
      const rot = rotMap[g.pac.dir] || 0;
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.moveTo(pcx, pcy);
      ctx.arc(pcx, pcy, TILE / 2 - 3, rot + open, rot + Math.PI * 2 - open);
      ctx.closePath();
      ctx.fill();

      // Draw Ghosts
      for (const gh of g.ghosts) {
        const gx = gh.x * TILE + TILE / 2;
        const gy = gh.y * TILE + TILE / 2;
        ctx.fillStyle = g.frightened > 0 ? "#2563eb" : gh.color;
        ctx.beginPath();
        ctx.arc(gx, gy - 2, 10, Math.PI, 0);
        ctx.lineTo(gx + 10, gy + 9);
        ctx.lineTo(gx + 5, gy + 5);
        ctx.lineTo(gx, gy + 9);
        ctx.lineTo(gx - 5, gy + 5);
        ctx.lineTo(gx - 10, gy + 9);
        ctx.closePath();
        ctx.fill();
        // Eyes
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(gx - 3.5, gy - 2, 2.5, 0, Math.PI * 2);
        ctx.arc(gx + 3.5, gy - 2, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = g.frightened > 0 ? "#fff" : "#000";
        ctx.beginPath();
        ctx.arc(gx - 3.5, gy - 2, 1.2, 0, Math.PI * 2);
        ctx.arc(gx + 3.5, gy - 2, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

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
            <p className="flappy-eyebrow">// ARCADE_02</p>
            <h2>PAC-MAN</h2>
            <p className="flappy-hint">ARROWS / WASD TO MOVE</p>
            <button type="button" className="btn-signal" onClick={start}>[ START GAME ]</button>
          </div>
        )}
        {(mode === "gameover" || mode === "won") && (
          <div className="arcade-overlay">
            <p className="flappy-eyebrow">{mode === "won" ? "// LEVEL_CLEAR" : "// CAUGHT"}</p>
            <h2>{mode === "won" ? "YOU WIN!" : "GAME OVER"}</h2>
            <p className="flappy-final">SCORE: <span>{score}</span> | BEST: <span className="amber">{best}</span></p>
            <button type="button" className="btn-signal" onClick={start}>[ PLAY AGAIN (R) ]</button>
          </div>
        )}
      </div>

      <div className="dpad">
        <button type="button" onClick={() => setDir("up")}>▲</button>
        <div className="dpad-row">
          <button type="button" onClick={() => setDir("left")}>◀</button>
          <button type="button" onClick={() => setDir("down")}>▼</button>
          <button type="button" onClick={() => setDir("right")}>▶</button>
        </div>
      </div>
    </div>
  );
}
