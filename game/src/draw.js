// Bold flat-shape painter for the giant scene objects. Every object is
// drawn with a thick dark outline so it reads at thumbnail size.
const INK = "#1d1430";

function shape(ctx, fill, path) {
  ctx.beginPath(); path();
  ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.stroke();
}
function circle(ctx, x, y, r, fill) { shape(ctx, fill, () => ctx.arc(x, y, r, 0, 7)); }
function rect(ctx, x, y, w, h, fill) { shape(ctx, fill, () => ctx.rect(x, y, w, h)); }
function tri(ctx, x, y, w, h, fill) {
  shape(ctx, fill, () => { ctx.moveTo(x, y - h); ctx.lineTo(x - w, y); ctx.lineTo(x + w, y); ctx.closePath(); });
}
function eyes(ctx, x, y, gap, r) {
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(x - gap, y, r, 0, 7); ctx.arc(x + gap, y, r, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y + r * 1.6, r * 1.7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
}

const PAINTERS = {
  sun(ctx, x, y, s, c) {
    ctx.strokeStyle = c; ctx.lineWidth = 11; ctx.lineCap = "round";
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * s * 0.78, y + Math.sin(a) * s * 0.78);
      ctx.lineTo(x + Math.cos(a) * s * 1.12, y + Math.sin(a) * s * 1.12);
      ctx.stroke();
    }
    circle(ctx, x, y, s * 0.72, c); eyes(ctx, x, y - s * 0.08, s * 0.24, s * 0.09);
  },
  moon(ctx, x, y, s, c) {
    circle(ctx, x, y, s * 0.8, c);
    ctx.fillStyle = "rgba(0,0,0,0.14)";
    ctx.beginPath(); ctx.arc(x - s * 0.3, y + s * 0.25, s * 0.18, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x + s * 0.35, y - s * 0.3, s * 0.13, 0, 7); ctx.fill();
    eyes(ctx, x, y - s * 0.05, s * 0.26, s * 0.09);
  },
  cloud(ctx, x, y, s, c) {
    // one smooth blob outline (no internal arc strokes)
    shape(ctx, c, () => {
      ctx.moveTo(x - s * 0.95, y + s * 0.42);
      ctx.bezierCurveTo(x - s * 1.15, y - s * 0.1, x - s * 0.72, y - s * 0.42, x - s * 0.42, y - s * 0.34);
      ctx.bezierCurveTo(x - s * 0.3, y - s * 0.85, x + s * 0.35, y - s * 0.85, x + s * 0.48, y - s * 0.36);
      ctx.bezierCurveTo(x + s * 0.85, y - s * 0.4, x + s * 1.12, y + s * 0.05, x + s * 0.95, y + s * 0.42);
      ctx.closePath();
    });
    eyes(ctx, x, y + s * 0.02, s * 0.22, s * 0.07);
  },
  tree(ctx, x, y, s, c) {
    rect(ctx, x - s * 0.13, y, s * 0.26, s * 0.75, "#8a5a33");
    circle(ctx, x, y - s * 0.55, s * 0.62, c);
    circle(ctx, x - s * 0.5, y - s * 0.15, s * 0.42, c);
    circle(ctx, x + s * 0.5, y - s * 0.15, s * 0.42, c);
    circle(ctx, x - s * 0.25, y - s * 0.5, s * 0.11, "#ff4757");
    circle(ctx, x + s * 0.3, y - s * 0.75, s * 0.11, "#ff4757");
  },
  house(ctx, x, y, s, c) {
    rect(ctx, x - s * 0.72, y - s * 0.25, s * 1.44, s * 1.05, "#fff7e6");
    tri(ctx, x, y - s * 0.2, s * 0.95, s * 0.8, c);
    rect(ctx, x - s * 0.2, y + s * 0.25, s * 0.4, s * 0.55, "#8a5a33");
    rect(ctx, x - s * 0.58, y, s * 0.3, s * 0.3, "#7ed6ff");
    rect(ctx, x + s * 0.3, y, s * 0.3, s * 0.3, "#7ed6ff");
  },
  balloon(ctx, x, y, s, c) {
    shape(ctx, c, () => ctx.ellipse(x, y - s * 0.25, s * 0.72, s * 0.9, 0, 0, 7));
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(x, y - s * 1.12); ctx.lineTo(x, y + s * 0.6); ctx.stroke();
    rect(ctx, x - s * 0.28, y + s * 0.62, s * 0.56, s * 0.42, "#b07a45");
  },
  flower(ctx, x, y, s, c) {
    ctx.strokeStyle = "#1f9d55"; ctx.lineWidth = 8; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x, y + s * 0.9); ctx.lineTo(x, y); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      circle(ctx, x + Math.cos(a) * s * 0.55, y - s * 0.2 + Math.sin(a) * s * 0.55, s * 0.38, c);
    }
    circle(ctx, x, y - s * 0.2, s * 0.36, "#fff3b0");
  },
  fence(ctx, x, y, s, c) {
    for (let i = -2; i <= 2; i++) rect(ctx, x + i * s * 0.55 - s * 0.14, y - s * 0.5, s * 0.28, s * 0.95, c);
    rect(ctx, x - s * 1.35, y - s * 0.28, s * 2.7, s * 0.18, c);
  },
  lighthouse(ctx, x, y, s, c) {
    shape(ctx, "#ffffff", () => {
      ctx.moveTo(x - s * 0.42, y + s * 0.9); ctx.lineTo(x - s * 0.28, y - s * 0.8);
      ctx.lineTo(x + s * 0.28, y - s * 0.8); ctx.lineTo(x + s * 0.42, y + s * 0.9); ctx.closePath();
    });
    rect(ctx, x - s * 0.36, y - s * 0.25, s * 0.72, s * 0.34, c);
    rect(ctx, x - s * 0.4, y + s * 0.42, s * 0.8, s * 0.34, c);
    circle(ctx, x, y - s * 1.0, s * 0.3, "#ffd23f");
    tri(ctx, x, y - s * 1.22, s * 0.42, s * 0.4, INK);
  },
  boat(ctx, x, y, s, c) {
    shape(ctx, c, () => {
      ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.65, y + s * 0.55);
      ctx.lineTo(x - s * 0.65, y + s * 0.55); ctx.closePath();
    });
    rect(ctx, x - s * 0.06, y - s * 1.05, s * 0.12, s * 1.05, "#8a5a33");
    shape(ctx, "#ffffff", () => {
      ctx.moveTo(x + s * 0.1, y - s * 1.0); ctx.lineTo(x + s * 0.1, y - s * 0.1);
      ctx.lineTo(x + s * 0.85, y - s * 0.1); ctx.closePath();
    });
  },
  fish(ctx, x, y, s, c) {
    shape(ctx, c, () => ctx.ellipse(x, y, s * 0.95, s * 0.55, 0, 0, 7));
    tri(ctx, x + s * 1.15, y + s * 0.5, s * 0.45, s * 1.0, c);
    circle(ctx, x - s * 0.45, y - s * 0.12, s * 0.13, "#ffffff");
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x - s * 0.45, y - s * 0.12, s * 0.07, 0, 7); ctx.fill();
  },
  star(ctx, x, y, s, c) {
    shape(ctx, c, () => {
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * 0.45 : s;
        const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath();
    });
  },
  rocket(ctx, x, y, s, c) {
    shape(ctx, "#f1f5f9", () => ctx.ellipse(x, y - s * 0.2, s * 0.48, s * 1.05, 0, 0, 7));
    shape(ctx, c, () => ctx.ellipse(x, y - s * 0.95, s * 0.34, s * 0.42, 0, Math.PI, 0));
    circle(ctx, x, y - s * 0.35, s * 0.26, "#7ed6ff");
    tri(ctx, x - s * 0.62, y + s * 0.75, s * 0.34, s * 0.8, c);
    tri(ctx, x + s * 0.62, y + s * 0.75, s * 0.34, s * 0.8, c);
    tri(ctx, x, y + s * 1.35, s * 0.3, s * 0.75, "#ffb020");
  },
  planet(ctx, x, y, s, c) {
    circle(ctx, x, y, s * 0.72, c);
    ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.ellipse(x, y + s * 0.12, s * 1.15, s * 0.34, -0.25, 0, 7); ctx.stroke();
    eyes(ctx, x, y - s * 0.1, s * 0.24, s * 0.09);
  },
  cactus(ctx, x, y, s, c) {
    rect(ctx, x - s * 0.24, y - s * 0.95, s * 0.48, s * 1.7, c);
    rect(ctx, x - s * 0.78, y - s * 0.55, s * 0.34, s * 0.7, c);
    rect(ctx, x + s * 0.44, y - s * 0.8, s * 0.34, s * 0.8, c);
    circle(ctx, x, y - s * 1.05, s * 0.2, "#ff4d8d");
  },
  tent(ctx, x, y, s, c) {
    tri(ctx, x, y + s * 0.75, s * 1.05, s * 1.6, c);
    tri(ctx, x, y + s * 0.75, s * 0.42, s * 0.85, "#1d1430");
    circle(ctx, x, y - s * 0.92, s * 0.14, "#ffd23f");
  },
  mountain(ctx, x, y, s, c) {
    tri(ctx, x, y + s * 0.8, s * 1.25, s * 1.7, c);
    tri(ctx, x, y - s * 0.42, s * 0.42, s * 0.55, "#ffffff");
  },
  snowman(ctx, x, y, s, c) {
    circle(ctx, x, y + s * 0.45, s * 0.62, c);
    circle(ctx, x, y - s * 0.45, s * 0.45, c);
    rect(ctx, x - s * 0.42, y - s * 1.05, s * 0.84, s * 0.18, INK);
    rect(ctx, x - s * 0.28, y - s * 1.42, s * 0.56, s * 0.4, INK);
    tri(ctx, x + s * 0.45, y - s * 0.35, s * 0.32, s * 0.2, "#ff7847");
    rect(ctx, x - s * 0.45, y - s * 0.08, s * 0.9, s * 0.22, "#ff4757");
  },
  temple(ctx, x, y, s, c) {
    rect(ctx, x - s * 0.95, y + s * 0.35, s * 1.9, s * 0.55, c);
    rect(ctx, x - s * 0.7, y - s * 0.2, s * 1.4, s * 0.55, c);
    rect(ctx, x - s * 0.45, y - s * 0.75, s * 0.9, s * 0.55, c);
    tri(ctx, x, y - s * 0.72, s * 0.4, s * 0.55, "#ff6b5e");
    rect(ctx, x - s * 0.18, y + s * 0.35, s * 0.36, s * 0.55, "#1d1430");
    circle(ctx, x, y - s * 0.48, s * 0.16, "#00d2d3");
  },
};

export function drawElement(ctx, el, changed) {
  const [kind, x, y, s, colour] = el;
  if (changed && changed.hide) return;
  const size = s * (changed && changed.scale ? changed.scale : 1);
  const yy = y + (changed && changed.dy ? changed.dy : 0);
  PAINTERS[kind](ctx, x, yy, size, changed && changed.colour ? changed.colour : colour);
}

export function drawScene(ctx, scene, isTwin) {
  const grad = ctx.createLinearGradient(0, 0, 0, 600);
  grad.addColorStop(0, scene.sky[0]); grad.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 600, 600);
  ctx.fillStyle = scene.hill;
  ctx.beginPath(); ctx.ellipse(120, 640, 420, 190, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(520, 660, 420, 210, 0, 0, 7); ctx.fill();
  ctx.fillStyle = scene.ground; ctx.fillRect(0, 520, 600, 80);
  scene.elements.forEach((el, i) => {
    const diff = isTwin ? scene.diffs.find(d => d.el === i) : null;
    drawElement(ctx, el, diff);
  });
}
