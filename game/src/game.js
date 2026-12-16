// Game state: 6 scenes, 90 seconds each, combo multiplier up to x5,
// wrong clicks cost 5 seconds, 3 hint rings per scene.
import { SCENES } from "./scenes.js";
import { playFind, playMiss, playClear, playHint } from "./audio.js";

export const LEVEL_SECONDS = 90;

export function createGame() {
  return {
    screen: "menu", level: 0, score: 0, totalFound: 0,
    found: new Set(), combo: 0, bestCombo: 0, misses: 0,
    timeLeft: LEVEL_SECONDS, hints: 3, hintUntil: 0, hintDiff: -1,
    floaters: [], shakeUntil: 0, lastFindAt: 0, clearBonus: 0,
    crosshair: { x: 300, y: 300 }, startedAt: 0,
  };
}

export function sceneOf(g) { return SCENES[g.level]; }
export function remaining(g) { return sceneOf(g).diffs.length - g.found.size; }

export function startLevel(g, level, now) {
  g.level = level; g.screen = "play";
  g.found = new Set(); g.combo = 0; g.misses = 0;
  g.timeLeft = LEVEL_SECONDS; g.hints = 3; g.hintDiff = -1;
  g.floaters = []; g.startedAt = now; g.lastFindAt = now;
}

export function startRun(g, now) { g.score = 0; g.totalFound = 0; g.bestCombo = 0; startLevel(g, 0, now); }

// Where a difference sits on the 600x600 stage (its element's centre).
export function diffSpot(g, i) {
  const scene = sceneOf(g), d = scene.diffs[i], el = scene.elements[d.el];
  return { x: el[1], y: el[2] + (d.dy ? d.dy / 2 : 0), r: Math.max(58, el[3] * 1.05) };
}

function addFloater(g, x, y, text, colour, now) {
  g.floaters.push({ x, y, text, colour, born: now });
  if (g.floaters.length > 6) g.floaters.shift();
}

// A click at stage coords (either panel maps to the same stage).
export function clickStage(g, x, y, now) {
  if (g.screen !== "play") return;
  const scene = sceneOf(g);
  for (let i = 0; i < scene.diffs.length; i++) {
    if (g.found.has(i)) continue;
    const s = diffSpot(g, i);
    if (Math.hypot(x - s.x, y - s.y) <= s.r) {
      g.found.add(i); g.totalFound++;
      g.combo = Math.min(5, g.combo + 1);
      g.bestCombo = Math.max(g.bestCombo, g.combo);
      const pts = 100 * g.combo;
      g.score += pts; g.lastFindAt = now; g.hintDiff = -1;
      addFloater(g, s.x, s.y - 70, "+" + pts + (g.combo > 1 ? "  x" + g.combo : ""), "#ffe14d", now);
      playFind(g.combo);
      if (remaining(g) === 0) {
        g.clearBonus = Math.round(g.timeLeft) * 10;
        g.score += g.clearBonus;
        g.screen = g.level >= SCENES.length - 1 ? "win" : "clear";
        playClear();
      }
      return;
    }
  }
  g.misses++; g.combo = 0; g.timeLeft = Math.max(0, g.timeLeft - 5);
  g.shakeUntil = now + 280;
  addFloater(g, x, y - 40, "-5s", "#ff5e5e", now);
  playMiss();
  if (g.timeLeft <= 0) g.screen = "over";
}

export function useHint(g, now) {
  if (g.screen !== "play" || g.hints <= 0) return;
  const open = sceneOf(g).diffs.map((_, i) => i).filter(i => !g.found.has(i));
  if (!open.length) return;
  g.hints--; g.combo = 0; g.score = Math.max(0, g.score - 150);
  g.hintDiff = open[0]; g.hintUntil = now + 2600;
  playHint();
}

export function tick(g, dt, now) {
  g.floaters = g.floaters.filter(f => now - f.born < 1400);
  if (g.screen !== "play") return;
  g.timeLeft -= dt;
  if (now - g.lastFindAt > 9000) g.combo = 0; // combo cools off
  if (g.hintDiff >= 0 && now > g.hintUntil) g.hintDiff = -1;
  if (g.timeLeft <= 0) { g.timeLeft = 0; g.screen = "over"; }
}
