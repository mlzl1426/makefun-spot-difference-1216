// Entry point: input wiring, main loop, and ?shot= staging for screenshots.
import { createGame, startRun, startLevel, clickStage, useHint, tick, diffSpot } from "./game.js";
import { render, PANEL } from "./render.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const g = createGame();
const now = () => performance.now();

function advance() {
  if (g.screen === "menu" || g.screen === "win") startRun(g, now());
  else if (g.screen === "clear") startLevel(g, g.level + 1, now());
  else if (g.screen === "over") startLevel(g, g.level, now());
}

canvas.addEventListener("pointerdown", (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * 1280 / r.width;
  const y = (e.clientY - r.top) * 800 / r.height;
  if (g.screen !== "play") { advance(); return; }
  const k = PANEL.size / 600;
  for (const px of [PANEL.left, PANEL.right]) {
    if (x >= px && x <= px + PANEL.size && y >= PANEL.y && y <= PANEL.y + PANEL.size) {
      g.crosshair = { x: (x - px) / k, y: (y - PANEL.y) / k };
      clickStage(g, g.crosshair.x, g.crosshair.y, now());
      return;
    }
  }
});

window.addEventListener("keydown", (e) => {
  const step = e.shiftKey ? 60 : 26;
  if (e.key === "ArrowLeft") g.crosshair.x = Math.max(0, g.crosshair.x - step);
  else if (e.key === "ArrowRight") g.crosshair.x = Math.min(600, g.crosshair.x + step);
  else if (e.key === "ArrowUp") g.crosshair.y = Math.max(0, g.crosshair.y - step);
  else if (e.key === "ArrowDown") g.crosshair.y = Math.min(600, g.crosshair.y + step);
  else if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    if (g.screen !== "play") advance();
    else clickStage(g, g.crosshair.x, g.crosshair.y, now());
  }
  else if (e.key === "h" || e.key === "H") useHint(g, now());
  else if (e.key === "r" || e.key === "R") startRun(g, now());
});

// Screenshot staging: ?shot=cover|hint|clear|night jumps to a lively state.
function stageShot(name) {
  const t = now();
  if (name === "cover") {
    startRun(g, t);
    for (let i = 0; i < 3; i++) { const s = diffSpot(g, i); clickStage(g, s.x, s.y, t); }
    g.combo = 4; g.timeLeft = 63; g.crosshair = { x: 360, y: 330 };
    g.floaters = g.floaters.slice(-1); // one clean +300 x3 floater on the cover
  } else if (name === "hint") {
    startRun(g, t); startLevel(g, 2, t);
    for (let i = 0; i < 2; i++) { const s = diffSpot(g, i); clickStage(g, s.x, s.y, t); }
    g.score = 700; g.timeLeft = 41; g.floaters = []; useHint(g, t);
    g.crosshair = { x: 150, y: 450 };
  } else if (name === "clear") {
    startRun(g, t); startLevel(g, 1, t);
    const n = 7;
    for (let i = 0; i < n; i++) { const s = diffSpot(g, i); clickStage(g, s.x, s.y, t); }
    g.timeLeft = 38; g.clearBonus = 380; g.floaters = [];
  } else if (name === "night") {
    startRun(g, t); startLevel(g, 5, t);
    for (let i = 0; i < 2; i++) { const s = diffSpot(g, i); clickStage(g, s.x, s.y, t); }
    g.combo = 3; g.score = 1250; g.timeLeft = 74; g.floaters = g.floaters.slice(-1);
    g.crosshair = { x: 300, y: 380 };
  }
}
const shot = new URLSearchParams(location.search).get("shot");
if (shot) stageShot(shot);

let last = now();
function frame(t) {
  const dt = Math.min(0.05, (t - last) / 1000); last = t;
  if (!shot) tick(g, dt, t); // staged shots stay frozen mid-hunt
  else g.floaters = g.floaters.filter(f => t - f.born < 1400);
  render(ctx, g, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
