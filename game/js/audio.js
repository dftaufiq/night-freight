// audio.js — synthesized whistle, clack, snap and chime; no audio files
let ctx = null;

function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, dur, type = "sine", gain = 0.12, slideTo = null, delay = 0) {
  try {
    const a = ac(), t = a.currentTime + delay;
    const osc = a.createOscillator(), g = a.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(a.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  } catch { /* sound is decoration; never break the game for it */ }
}

export const sfx = {
  select: () => tone(620, 0.07, "triangle", 0.06),
  deal: () => tone(300, 0.09, "triangle", 0.05, 520),
  snap: () => { tone(180, 0.1, "square", 0.08, 90); tone(880, 0.12, "triangle", 0.07, null, 0.03); },
  burn: () => tone(140, 0.35, "sawtooth", 0.05, 60),
  whistle: () => { tone(740, 0.4, "sine", 0.1); tone(932, 0.4, "sine", 0.08); },
  clack: () => { for (let i = 0; i < 4; i++) tone(150, 0.06, "square", 0.07, 80, i * 0.13); },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, "triangle", 0.11, null, i * 0.14)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, "triangle", 0.1, null, i * 0.18)),
  hurt: () => tone(220, 0.25, "sawtooth", 0.09, 110),
};
