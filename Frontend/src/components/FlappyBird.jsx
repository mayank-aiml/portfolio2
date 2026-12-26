import { useEffect, useRef, useState } from "react";

const W = 400;
const H = 580;
const GROUND_H = 88;
const BIRD_X = 100;
const BIRD_R = 14;
// Tuned to feel smooth and EASY to control
const GRAVITY = 0.28;
const FLAP_VEL = -5.9;
const MAX_FALL = 7.2;
const PIPE_W = 64;
const PIPE_GAP = 168;
const PIPE_SPEED = 2.25;
const PIPE_INTERVAL = 1850;

export default function FlappyBird() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const modeRef = useRef("idle");

  const [mode, setMode] = useState("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem("arcade_flappy_best") || "0") || 0);

  const gRef = useRef({
    birdY: H / 2 - 40,
    vel: 0,
    wingPhase: 0,
    pipes: [],
    clouds: [
      { x: 40, y: 90, s: 1.0 },
      { x: 220, y: 150, s: 0.8 },
      { x: 350, y: 70, s: 1.15 },
    ],
    groundX: 0,
    lastPipe: 0,
    score: 0,
  });

  const start = () => {
    gRef.current = {
      ...gRef.current,
      birdY: H / 2 - 50,
      vel: FLAP_VEL,
      pipes: [],
      lastPipe: performance.now(),
      score: 0,
    };
    setScore(0);
    modeRef.current = "playing";
    setMode("playing");
  };

  const flap = () => {
    if (modeRef.current === "idle") {
      start();
    } else if (modeRef.current === "playing") {
      gRef.current.vel = FLAP_VEL;
    } else if (modeRef.current === "gameover") {
      start();
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault();
        flap();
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

    const crash = () => {
      if (modeRef.current === "gameover") return;
      modeRef.current = "gameover";
      setMode("gameover");
      const s = gRef.current.score;
      setBest((prev) => {
        if (s > prev) {
          localStorage.setItem("arcade_flappy_best", String(s));
          return s;
        }
        return prev;
      });
    };

    const drawCloud = (x, y, s) => {
      ctx.fillStyle = "rgba(255,255,255,0.88)";
      ctx.beginPath();
      ctx.arc(x, y, 18 * s, 0, Math.PI * 2);
      ctx.arc(x + 18 * s, y - 8 * s, 22 * s, 0, Math.PI * 2);
      ctx.arc(x + 40 * s, y, 16 * s, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawPipe = (x, topH) => {
      const grad = ctx.createLinearGradient(x, 0, x + PIPE_W, 0);
      grad.addColorStop(0, "#4ca626");
      grad.addColorStop(0.25, "#7be045");
      grad.addColorStop(0.6, "#55b828");
      grad.addColorStop(1, "#2f6e14");

      const drawCap = (cx, cy) => {
        const capW = PIPE_W + 10;
        const capH = 28;
        const cg = ctx.createLinearGradient(cx, 0, cx + capW, 0);
        cg.addColorStop(0, "#4ca626");
        cg.addColorStop(0.25, "#8ef052");
        cg.addColorStop(0.65, "#55b828");
        cg.addColorStop(1, "#2a6311");
        ctx.fillStyle = cg;
        ctx.fillRect(cx, cy, capW, capH);
        ctx.strokeStyle = "#1f470c";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(cx, cy, capW, capH);
      };

      // Top pipe body
      ctx.fillStyle = grad;
      ctx.fillRect(x, 0, PIPE_W, topH - 28);
      ctx.strokeStyle = "#1f470c";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x, -2, PIPE_W, topH - 26);
      drawCap(x - 5, topH - 28);

      // Bottom pipe body
      const botY = topH + PIPE_GAP;
      const botH = H - GROUND_H - botY;
      ctx.fillStyle = grad;
      ctx.fillRect(x, botY + 28, PIPE_W, botH);
      ctx.strokeRect(x, botY + 28, PIPE_W, botH);
      drawCap(x - 5, botY);
    };

    const drawBird = (y, vel, wing) => {
      ctx.save();
      ctx.translate(BIRD_X, y);
      const tilt = modeRef.current === "idle" ? 0 : Math.max(-0.45, Math.min(0.65, vel * 0.08));
      ctx.rotate(tilt);

      // Body
      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#1e1b18";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, BIRD_R + 3, BIRD_R, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Belly highlight
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.ellipse(2, 4, BIRD_R - 4, BIRD_R - 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Wing (animated flap)
      const wingY = Math.sin(wing) * 5;
      ctx.fillStyle = "#fef9c3";
      ctx.beginPath();
      ctx.ellipse(-6, 2 + wingY, 9, 5.5, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Eye
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(7, -5, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.arc(9, -5, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Beak
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(11, -1);
      ctx.lineTo(22, 2);
      ctx.lineTo(11, 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    };

    const tick = (now) => {
      const g = gRef.current;
      const m = modeRef.current;

      // Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, H - GROUND_H);
      sky.addColorStop(0, "#4ec0ca");
      sky.addColorStop(0.7, "#8ce2ea");
      sky.addColorStop(1, "#d9f7fa");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H - GROUND_H);

      // Clouds
      for (const c of g.clouds) {
        if (m !== "gameover") c.x -= 0.35;
        if (c.x < -70) c.x = W + 50;
        drawCloud(c.x, c.y, c.s);
      }

      // Update game physics
      if (m === "playing") {
        g.wingPhase += 0.35;
        g.vel = Math.min(g.vel + GRAVITY, MAX_FALL);
        g.birdY += g.vel;
        g.groundX = (g.groundX + PIPE_SPEED) % 32;

        if (now - g.lastPipe > PIPE_INTERVAL) {
          const minTop = 64;
          const maxTop = H - GROUND_H - PIPE_GAP - 64;
          const topH = minTop + Math.random() * (maxTop - minTop);
          g.pipes.push({ x: W + 10, topH, scored: false });
          g.lastPipe = now;
        }

        for (let i = g.pipes.length - 1; i >= 0; i--) {
          const p = g.pipes[i];
          p.x -= PIPE_SPEED;

          if (!p.scored && p.x + PIPE_W < BIRD_X) {
            p.scored = true;
            g.score += 1;
            setScore(g.score);
          }

          // Slightly forgiving hitbox (-3px padding)
          const hitX = BIRD_X + BIRD_R - 3 > p.x && BIRD_X - BIRD_R + 3 < p.x + PIPE_W;
          const hitY = g.birdY - BIRD_R + 3 < p.topH || g.birdY + BIRD_R - 3 > p.topH + PIPE_GAP;
          if (hitX && hitY) crash();

          if (p.x + PIPE_W < -20) g.pipes.splice(i, 1);
        }

        if (g.birdY + BIRD_R >= H - GROUND_H || g.birdY - BIRD_R <= 0) {
          crash();
        }
      } else if (m === "idle") {
        g.wingPhase += 0.16;
        g.birdY = H / 2 - 50 + Math.sin(now / 260) * 10;
        g.groundX = (g.groundX + 1.2) % 32;
      }

      // Draw pipes
      for (const p of g.pipes) {
        drawPipe(p.x, p.topH);
      }

      // Ground
      ctx.fillStyle = "#ded895";
      ctx.fillRect(0, H - GROUND_H, W, GROUND_H);
      // Grass strip
      ctx.fillStyle = "#73bf2e";
      ctx.fillRect(0, H - GROUND_H, W, 20);
      ctx.fillStyle = "#55941d";
      for (let x = -g.groundX; x < W + 32; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, H - GROUND_H + 20);
        ctx.lineTo(x + 16, H - GROUND_H);
        ctx.lineTo(x + 28, H - GROUND_H);
        ctx.lineTo(x + 12, H - GROUND_H + 20);
        ctx.fill();
      }
      ctx.strokeStyle = "#543847";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, H - GROUND_H);
      ctx.lineTo(W, H - GROUND_H);
      ctx.stroke();

      // Bird
      drawBird(g.birdY, g.vel, g.wingPhase);

      // Score in sky
      if (m === "playing") {
        ctx.font = 'bold 44px "Space Mono", monospace';
        ctx.textAlign = "center";
        ctx.lineWidth = 5;
        ctx.strokeStyle = "#1e1b18";
        ctx.strokeText(String(g.score), W / 2, 68);
        ctx.fillStyle = "#ffffff";
        ctx.fillText(String(g.score), W / 2, 68);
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

      <div className="arcade-stage" onClick={flap}>
        <canvas ref={canvasRef} width={W} height={H} className="arcade-canvas" />
        {mode === "idle" && (
          <div className="arcade-overlay">
            <p className="flappy-eyebrow">// ARCADE_01</p>
            <h2>FLAPPY BIRD</h2>
            <p className="flappy-hint">SPACE / UP / CLICK TO FLAP</p>
            <button type="button" className="btn-signal" onClick={(e) => { e.stopPropagation(); flap(); }}>
              [ TAP TO START ]
            </button>
          </div>
        )}
        {mode === "gameover" && (
          <div className="arcade-overlay">
            <p className="flappy-eyebrow">// GAME_OVER</p>
            <h2>SCORE: {score}</h2>
            <p className="flappy-final">BEST: <span className="amber">{best}</span></p>
            <button type="button" className="btn-signal" onClick={(e) => { e.stopPropagation(); start(); }}>
              [ PLAY AGAIN (R) ]
            </button>
          </div>
        )}
      </div>
      <p className="flappy-footer-hint"><span>SPACE</span> / <span>↑</span> / <span>CLICK</span> to fly · Easy tuned gravity</p>
    </div>
  );
}
