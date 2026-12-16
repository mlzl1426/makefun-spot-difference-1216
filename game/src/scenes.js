// Six giant scenes. Each panel is a 600x600 stage with only big, bold
// objects, and each difference changes one whole object: it vanishes,
// changes colour, or grows/shrinks a lot. No fiddly pixel hunts.
// Element: [kind, x, y, size, colour]
// Diff:    { el: index, hide } | { el, colour } | { el, scale } | { el, dy }

export const SCENES = [
  {
    name: "SUNNY FARM", sky: ["#7ed6ff", "#d8f7ff"], ground: "#58c14e", hill: "#7edb6a",
    elements: [
      ["sun", 95, 95, 62, "#ffd23f"], ["cloud", 300, 80, 58, "#ffffff"],
      ["cloud", 490, 130, 46, "#ffffff"], ["house", 150, 360, 105, "#ff6b5e"],
      ["tree", 360, 330, 95, "#1f9d55"], ["tree", 520, 390, 70, "#27ae60"],
      ["balloon", 455, 190, 52, "#ff4d8d"], ["flower", 90, 540, 42, "#ff4d8d"],
      ["flower", 280, 555, 38, "#ffd23f"], ["flower", 500, 545, 44, "#9b5de5"],
      ["fence", 300, 470, 80, "#b07a45"],
    ],
    diffs: [
      { el: 0, colour: "#ff8c42" }, { el: 3, colour: "#4d96ff" },
      { el: 6, hide: true }, { el: 4, scale: 0.55 },
      { el: 9, colour: "#ff4d8d" }, { el: 1, dy: 70 },
    ],
  },
  {
    name: "HARBOR DAWN", sky: ["#ffb36b", "#ffe3b3"], ground: "#1b7fbf", hill: "#2fa3d8",
    elements: [
      ["sun", 500, 110, 66, "#ff7847"], ["cloud", 140, 90, 55, "#fff3e0"],
      ["lighthouse", 105, 330, 95, "#ff4757"], ["boat", 330, 420, 105, "#ffd23f"],
      ["boat", 520, 500, 70, "#ffffff"], ["balloon", 300, 150, 48, "#4d96ff"],
      ["fish", 170, 540, 52, "#ff9f43"], ["fish", 450, 330, 40, "#00d2d3"],
      ["star", 420, 70, 34, "#ffffff"], ["cloud", 470, 220, 42, "#ffe0c2"],
    ],
    diffs: [
      { el: 2, colour: "#2ed573" }, { el: 3, scale: 0.55 },
      { el: 5, hide: true }, { el: 6, colour: "#9b5de5" },
      { el: 0, scale: 1.45 }, { el: 8, hide: true }, { el: 4, colour: "#ff4d8d" },
    ],
  },
  {
    name: "NIGHT ROCKET", sky: ["#1b1040", "#3b2a7a"], ground: "#2c1e5e", hill: "#45308c",
    elements: [
      ["moon", 500, 100, 58, "#ffeaa7"], ["rocket", 300, 300, 120, "#ff6b5e"],
      ["planet", 115, 180, 62, "#9b5de5"], ["planet", 480, 330, 48, "#00d2d3"],
      ["star", 90, 70, 36, "#ffd23f"], ["star", 220, 120, 30, "#ffffff"],
      ["star", 400, 90, 34, "#ffd23f"], ["star", 140, 420, 32, "#ffffff"],
      ["tent", 130, 520, 80, "#ff9f43"], ["tree", 500, 500, 75, "#1f9d55"],
      ["cloud", 320, 520, 55, "#574b9e"],
    ],
    diffs: [
      { el: 1, colour: "#4d96ff" }, { el: 2, scale: 0.5 },
      { el: 0, colour: "#ffb8d9" }, { el: 5, hide: true },
      { el: 8, colour: "#2ed573" }, { el: 3, colour: "#ff9f43" },
    ],
  },
  {
    name: "CANDY DESERT", sky: ["#ff9ecb", "#ffe0f0"], ground: "#f6c453", hill: "#ffd97a",
    elements: [
      ["sun", 100, 100, 60, "#ff7847"], ["cactus", 140, 400, 95, "#1f9d55"],
      ["cactus", 500, 430, 75, "#27ae60"], ["tent", 320, 470, 95, "#9b5de5"],
      ["balloon", 330, 150, 58, "#00d2d3"], ["cloud", 490, 90, 50, "#ffffff"],
      ["mountain", 300, 300, 110, "#e07a5f"], ["flower", 90, 555, 40, "#ff4d8d"],
      ["flower", 520, 555, 42, "#4d96ff"], ["star", 450, 210, 34, "#ffd23f"],
    ],
    diffs: [
      { el: 4, colour: "#ff4d8d" }, { el: 1, scale: 0.5 },
      { el: 3, colour: "#ff7847" }, { el: 9, hide: true },
      { el: 6, colour: "#9b5de5" }, { el: 7, scale: 1.7 },
    ],
  },
  {
    name: "SNOW VILLAGE", sky: ["#a8d8ff", "#eaf7ff"], ground: "#ffffff", hill: "#dff2ff",
    elements: [
      ["moon", 95, 95, 52, "#ffd23f"], ["house", 150, 380, 100, "#4d96ff"],
      ["house", 470, 400, 85, "#ff6b5e"], ["snowman", 320, 460, 85, "#ffffff"],
      ["tree", 320, 300, 80, "#1f7a4d"], ["tree", 70, 520, 60, "#27ae60"],
      ["balloon", 480, 150, 50, "#ffd23f"], ["cloud", 300, 90, 55, "#ffffff"],
      ["star", 200, 160, 34, "#ff9f43"], ["flower", 520, 555, 38, "#ff4d8d"],
    ],
    diffs: [
      { el: 3, colour: "#ffb8d9" }, { el: 6, hide: true },
      { el: 1, colour: "#2ed573" }, { el: 4, scale: 0.5 },
      { el: 8, scale: 1.8 }, { el: 2, colour: "#9b5de5" }, { el: 0, dy: 80 },
    ],
  },
  {
    name: "JUNGLE TEMPLE", sky: ["#0f766e", "#99f6e4"], ground: "#166534", hill: "#22c55e",
    elements: [
      ["sun", 505, 95, 58, "#ffd23f"], ["temple", 300, 380, 125, "#f6c453"],
      ["tree", 95, 360, 100, "#15803d"], ["tree", 515, 390, 90, "#16a34a"],
      ["balloon", 150, 140, 52, "#ff4d8d"], ["cloud", 340, 90, 55, "#ecfdf5"],
      ["flower", 110, 550, 44, "#ffd23f"], ["flower", 490, 550, 44, "#ff7847"],
      ["star", 430, 200, 36, "#ffffff"], ["fish", 300, 555, 48, "#00d2d3"],
    ],
    diffs: [
      { el: 1, colour: "#ff9f43" }, { el: 4, scale: 0.5 },
      { el: 8, hide: true }, { el: 2, colour: "#84cc16" },
      { el: 9, colour: "#ff4d8d" }, { el: 0, colour: "#ff7847" },
    ],
  },
];
