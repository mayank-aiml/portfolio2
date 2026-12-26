import FlappyBird from "./FlappyBird.jsx";
import PacmanGame from "./PacmanGame.jsx";
import SnakeGame from "./SnakeGame.jsx";
import DinoGame from "./DinoGame.jsx";
import HackedPrank from "./HackedPrank.jsx";

const TITLES = {
  flappy: "FLAPPY_BIRD",
  pacman: "PAC-MAN",
  snake: "SNAKE",
  dino: "DINO_RUNNER",
  hacked: "SYSTEM_BREACH",
};

export default function ArcadeHub({ mode, handle, onBack, onRandom }) {
  if (mode === "hacked") {
    return <HackedPrank onBack={onBack} onRandom={onRandom} />;
  }

  return (
    <div className="grid-overlay flappy-page">
      <div aria-hidden="true" className="scanlines" />
      <div className="flappy-shell">
        <header className="flappy-header">
          <button type="button" className="btn-signal" onClick={onBack}>
            &larr; BACK TO PORTFOLIO
          </button>
          <span className="flappy-brand">
            <span>&gt;</span> {handle} / {TITLES[mode] || "ARCADE"}
          </span>
          <button type="button" className="btn-outline" onClick={onRandom}>
            🎲 RANDOM
          </button>
        </header>

        <main className="flappy-main">
          {mode === "flappy" && <FlappyBird />}
          {mode === "pacman" && <PacmanGame />}
          {mode === "snake" && <SnakeGame />}
          {mode === "dino" && <DinoGame />}
        </main>
      </div>
    </div>
  );
}
