// Renderer: giant twin panels filling the frame, extra-large HUD,
// thick found-rings with check marks, pulsing hint ring.
import { drawScene } from "./draw.js";
import { sceneOf, remaining, diffSpot, LEVEL_SECONDS } from "./game.js";
import { SCENES } from "./scenes.js";

export const PANEL = { y: 150, size: 620, left: 14, right: 646 };
const INK = "#1d1430";

function text(ctx, str, x, y, size, colour, align = "center", weight = 900) {
  ctx.font = weight + " " + size + "px system-ui, sans-serif";
  ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.lineWidth = Math.max(4, size / 9); ctx.strokeStyle = INK; ctx.lineJoin = "round";
  ctx.strokeText(str, x, y); ctx.fillStyle = colour; ctx.fillText(str, x, y);
}
function pill(ctx, x, y, w, h, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2);
  ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
}

function drawHud(ctx, g, now) {
  const scene = sceneOf(g);
  text(ctx, "BIG-EYE TWINS", 24, 42, 44, "#ffe14d", "left");
  text(ctx, "SCENE " + (g.level + 1) + "/6  " + scene.name, 24, 96, 30, "#ffffff", "left");
  // remaining counter, huge and central
  pill(ctx, 470, 14, 340, 92, "#ff4d8d");
  text(ctx, remaining(g) + " LEFT", 640, 62, 62, "#ffffff");
  // timer
  const urgent = g.timeLeft <= 15 && g.screen === "play";
  pill(ctx, 838, 14, 190, 92, urgent && Math.floor(now / 300) % 2 ? "#ff2222" : "#2b1b5e");
  text(ctx, Math.ceil(g.timeLeft) + "s", 933, 62, 58, urgent ? "#ffffff" : "#7ed6ff");
  // score + combo
  text(ctx, "SCORE " + g.score, 1256, 40, 36, "#ffffff", "right");
  if (g.combo > 1) {
    pill(ctx, 1052, 66, 204, 52, "#ffb020");
    text(ctx, "COMBO x" + g.combo, 1154, 93, 34, "#1d1430");
  } else {
    text(ctx, "find fast = COMBO x5", 1256, 93, 24, "#b9a8ff", "right", 700);
  }
  // timer bar
  ctx.fillStyle = "#2b1b5e"; ctx.fillRect(14, 122, 1252, 16);
  ctx.fillStyle = urgent ? "#ff2222" : "#2ed573";
  ctx.fillRect(14, 122, 1252 * Math.max(0, g.timeLeft / LEVEL_SECONDS), 16);
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeRect(14, 122, 1252, 16);
}

function drawPanel(ctx, g, panelX, isTwin, now) {
  const { y, size } = PANEL, k = size / 600;
  ctx.save();
  ctx.beginPath(); ctx.roundRect(panelX, y, size, size, 18); ctx.clip();
  ctx.translate(panelX, y); ctx.scale(k, k);
  drawScene(ctx, sceneOf(g), isTwin);
  // found markers: thick ring + big check, on both panels
  for (const i of g.found) {
    const s = diffSpot(g, i);
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 0.82, 0, 7);
    ctx.lineWidth = 13; ctx.strokeStyle = "#ffe14d"; ctx.stroke();
    ctx.lineWidth = 6; ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 0.82 + 9, 0, 7); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s.x - s.r * 0.38, s.y + s.r * 0.02);
    ctx.lineTo(s.x - s.r * 0.1, s.y + s.r * 0.34);
    ctx.lineTo(s.x + s.r * 0.45, s.y - s.r * 0.36);
    ctx.lineWidth = 16; ctx.strokeStyle = "#2ed573"; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  }
  // hint ring pulses around one unfound difference
  if (g.hintDiff >= 0 && !g.found.has(g.hintDiff)) {
    const s = diffSpot(g, g.hintDiff);
    const pulse = 1 + 0.14 * Math.sin(now / 130);
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 1.05 * pulse, 0, 7);
    ctx.lineWidth = 12; ctx.strokeStyle = "#00e5ff"; ctx.setLineDash([26, 16]); ctx.stroke(); ctx.setLineDash([]);
    text(ctx, "HINT!", s.x, s.y - s.r - 34 < 44 ? s.y + s.r + 40 : s.y - s.r - 34, 44, "#00e5ff");
  }
  ctx.restore();
  ctx.beginPath(); ctx.roundRect(panelX, y, size, size, 18);
  ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  pill(ctx, panelX + size / 2 - 90, y + 12, 180, 46, isTwin ? "#ff4d8d" : "#4d96ff");
  text(ctx, isTwin ? "TWIN B" : "TWIN A", panelX + size / 2, y + 36, 30, "#ffffff");
}

function drawFloaters(ctx, g, now) {
  const k = PANEL.size / 600;
  for (const f of g.floaters) {
    const age = (now - f.born) / 1400;
    ctx.globalAlpha = 1 - age * age;
    for (const px of [PANEL.left, PANEL.right])
      text(ctx, f.text, px + f.x * k, PANEL.y + (f.y - age * 70) * k, 52, f.colour);
  }
  ctx.globalAlpha = 1;
}

function overlay(ctx, title, lines, colour) {
  ctx.fillStyle = "rgba(16,8,40,0.78)"; ctx.fillRect(0, 0, 1280, 800);
  text(ctx, title, 640, 250, 92, colour);
  lines.forEach((l, i) => text(ctx, l, 640, 360 + i * 58, 40, "#ffffff"));
}

export function render(ctx, g, now) {
  ctx.fillStyle = "#14102e"; ctx.fillRect(0, 0, 1280, 800);
  ctx.save();
  if (now < g.shakeUntil) ctx.translate(Math.sin(now / 18) * 7, 0);
  drawPanel(ctx, g, PANEL.left, false, now);
  drawPanel(ctx, g, PANEL.right, true, now);
  ctx.restore();
  drawHud(ctx, g, now);
  drawFloaters(ctx, g, now);
  // footer controls + hints
  text(ctx, "CLICK a difference   H = hint ring (" + g.hints + " left, -150)   wrong click -5s   arrows+SPACE also work",
    640, 786, 25, "#b9a8ff", "center", 700);
  // keyboard crosshair on the left panel
  if (g.screen === "play") {
    const k = PANEL.size / 600;
    const cx = PANEL.left + g.crosshair.x * k, cy = PANEL.y + g.crosshair.y * k;
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, 26, 0, 7); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 38, cy); ctx.lineTo(cx - 14, cy); ctx.moveTo(cx + 14, cy); ctx.lineTo(cx + 38, cy);
    ctx.moveTo(cx, cy - 38); ctx.lineTo(cx, cy - 14); ctx.moveTo(cx, cy + 14); ctx.lineTo(cx, cy + 38);
    ctx.stroke();
  }
  if (g.screen === "menu") overlay(ctx, "BIG-EYE TWINS", [
    "6 giant scenes · 5-7 BOLD differences each · 90s a scene",
    "Click what changed. Fast finds build COMBO x5!",
    "Wrong click -5s · H for a hint ring",
    "▶  CLICK or press ENTER to start",
  ], "#ffe14d");
  if (g.screen === "clear") overlay(ctx, "SCENE CLEAR! ✓", [
    sceneOf(g).name + " solved · time bonus +" + g.clearBonus,
    "SCORE " + g.score + " · best combo x" + Math.max(1, g.bestCombo),
    "Next: " + SCENES[g.level + 1].name,
    "▶  CLICK or ENTER for scene " + (g.level + 2) + "/6",
  ], "#2ed573");
  if (g.screen === "over") overlay(ctx, "TIME UP!", [
    remaining(g) + " differences stayed hidden in " + sceneOf(g).name,
    "SCORE " + g.score + " · found " + g.totalFound + " in all",
    "▶  CLICK or ENTER to retry this scene",
  ], "#ff5e5e");
  if (g.screen === "win") overlay(ctx, "ALL 6 SCENES! 🏆", [
    "Every bold difference found. Eagle eyes!",
    "FINAL SCORE " + g.score + " · best combo x" + Math.max(1, g.bestCombo),
    "▶  CLICK or ENTER to play again",
  ], "#ffe14d");
}
