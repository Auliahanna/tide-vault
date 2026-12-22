// Tiny WebAudio sound kit: every noise the vault makes, no audio files.
let ctx = null;
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, dur, type = "sine", gain = 0.12, slideTo = null, delay = 0) {
  const a = ac(), t = a.currentTime + delay;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur, gain = 0.08, freq = 900, delay = 0) {
  const a = ac(), t = a.currentTime + delay;
  const len = Math.floor(a.sampleRate * dur);
  const buf = a.createBuffer(1, len, a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = a.createBufferSource(); src.buffer = buf;
  const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq;
  const g = a.createGain(); g.gain.value = gain;
  src.connect(f).connect(g).connect(a.destination); src.start(t);
}
export const sfx = {
  click() { tone(1400, 0.05, "square", 0.04); },
  pickup() { tone(660, 0.12, "sine", 0.1); tone(990, 0.16, "sine", 0.1, null, 0.07); },
  unlock() { noise(0.08, 0.12, 2400); tone(220, 0.18, "triangle", 0.14, 110, 0.05); tone(880, 0.2, "sine", 0.08, null, 0.16); },
  denied() { tone(160, 0.22, "sawtooth", 0.07, 120); },
  dial() { noise(0.04, 0.1, 3200); tone(500, 0.05, "square", 0.03); },
  crank() { noise(0.3, 0.06, 500); tone(90, 0.3, "triangle", 0.08, 60); },
  book() { noise(0.12, 0.07, 700); },
  keypad() { tone(1200, 0.07, "square", 0.05); },
  door() { noise(1.4, 0.14, 220); tone(55, 1.4, "sine", 0.16, 40); tone(523, 0.5, "sine", 0.08, null, 1.0); tone(784, 0.7, "sine", 0.08, null, 1.25); },
  wave() { noise(1.8, 0.03, 400); },
};
