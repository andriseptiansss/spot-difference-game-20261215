// Short synth sounds, made with WebAudio so the game ships no audio files.
// The context is created on the first user gesture, as browsers require.

let context = null;
let muted = false;

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (AudioCtor) context = new AudioCtor();
  }
  if (context && context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type, gainValue) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const at = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  gain.gain.setValueAtTime(gainValue, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length + 0.02);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}

export function playFind(streak) {
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.16, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.14);
}

export function playWrong() {
  tone(160, 0, 0.22, 'square', 0.06);
  tone(120, 0.05, 0.24, 'square', 0.05);
}

export function playHint() {
  tone(880, 0, 0.14, 'triangle', 0.10);
  tone(1174, 0.10, 0.18, 'triangle', 0.10);
}

export function playLevelClear() {
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.11, 0.3, 'triangle', 0.14));
}

export function playLose() {
  [392, 330, 262].forEach((freq, i) => tone(freq, i * 0.16, 0.32, 'triangle', 0.12));
}

export function playClick() {
  tone(520, 0, 0.07, 'sine', 0.07);
}
