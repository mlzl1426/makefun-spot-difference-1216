// Tiny WebAudio blips: a rising chirp per combo step, a low buzz on a miss.
let ctx = null;
function ensureAudio() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, dur, type, gain) {
  const a = ensureAudio(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur);
  o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + dur);
}
export function playFind(combo) { tone(520 + combo * 110, 0.16, "sine", 0.18); tone(780 + combo * 110, 0.22, "triangle", 0.12); }
export function playMiss() { tone(140, 0.25, "sawtooth", 0.1); }
export function playClear() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.3, "triangle", 0.16), i * 110)); }
export function playHint() { tone(1180, 0.2, "sine", 0.12); }
