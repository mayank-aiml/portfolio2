import { useEffect, useRef, useState } from "react";

const FAKE_LOGS = [
  "[CRITICAL] Unauthorized session detected...",
  "[BREACH] Bypassing firewall rules: OK",
  "[EXFIL] Reading local browser cookies... 100%",
  "[ACCESS] Webcam stream hook initialized...",
  "[TRACE] Uploading system metadata to 185.220.101.42...",
  "[WARN] Encrypting local storage keys...",
];

export default function HackedPrank({ onBack, onRandom }) {
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(12);
  const [visibleLogs, setVisibleLogs] = useState(1);
  const canvasRef = useRef(null);

  useEffect(() => {
    const revealTimer = setTimeout(() => setRevealed(true), 4000);
    const progInterval = setInterval(() => {
      setProgress((p) => Math.min(99, p + 9));
    }, 320);
    const logInterval = setInterval(() => {
      setVisibleLogs((n) => Math.min(FAKE_LOGS.length, n + 1));
    }, 550);

    return () => {
      clearTimeout(revealTimer);
      clearInterval(progInterval);
      clearInterval(logInterval);
    };
  }, []);

  // Matrix rain canvas while in prank mode
  useEffect(() => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const cols = Math.floor(canvas.width / 18);
    const drops = Array.from({ length: cols }, () => Math.random() * 40);
    const chars = "01█▓▒░ERRORFAILBREACH";

    const id = setInterval(() => {
      ctx.fillStyle = "rgba(10, 0, 0, 0.16)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#ff1f1f";
      ctx.font = '14px "Space Mono", monospace';
      drops.forEach((y, i) => {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * 18, y * 18);
        if (y * 18 > canvas.height && Math.random() > 0.96) drops[i] = 0;
        drops[i] += 1;
      });
    }, 45);

    return () => clearInterval(id);
  }, [revealed]);

  if (revealed) {
    return (
      <div className="prank-reveal">
        <div className="prank-reveal-card">
          <p className="flappy-eyebrow">// PRANK_COMPLETE</p>
          <div className="prank-emoji">😄</div>
          <h1>GOTCHA! JUST A JOKE.</h1>
          <p className="prank-msg">
            Relax — nothing was hacked, no data was touched, and your device is completely safe.
            You just stumbled onto the secret easter egg!
          </p>
          <div className="prank-actions">
            <button type="button" className="btn-signal" onClick={onBack}>
              &larr; RETURN TO PORTFOLIO
            </button>
            <button type="button" className="btn-outline" onClick={onRandom}>
              🎲 TRY A REAL GAME
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="prank-scare">
      <canvas ref={canvasRef} className="prank-canvas" />
      <div className="prank-box">
        <p className="prank-alert">⚠ SYSTEM BREACH DETECTED ⚠</p>
        <h1 className="prank-glitch" data-text="YOU HAVE BEEN HACKED">
          YOU HAVE BEEN HACKED
        </h1>
        <div className="prank-progress">
          <div style={{ width: `${progress}%` }} />
        </div>
        <div className="prank-logs">
          {FAKE_LOGS.slice(0, visibleLogs).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
