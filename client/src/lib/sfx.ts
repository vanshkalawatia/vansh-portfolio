/**
 * Minimal Web Audio 8-bit chiptune sound effects.
 * Muted by default until the user toggles SFX on in the HUD.
 */

let audioCtx: AudioContext | null = null;
const STORAGE_KEY = "rpg-sfx-enabled";

export function isSfxEnabled(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_KEY) === "true";
}

export function setSfxEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, String(enabled));
}

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq: number, endFreq: number, duration: number, type: OscillatorType = "square", gainVal = 0.045) {
  if (!isSfxEnabled()) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== freq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }
  gain.gain.setValueAtTime(gainVal, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

export function sfxClick() {
  playTone(520, 740, 0.06, "square", 0.035);
}

export function sfxSelect() {
  playTone(440, 660, 0.08, "triangle", 0.05);
}

export function sfxConfirm() {
  playTone(523.25, 523.25, 0.06, "square", 0.035);
  setTimeout(() => playTone(659.25, 659.25, 0.07, "square", 0.035), 60);
  setTimeout(() => playTone(783.99, 783.99, 0.14, "square", 0.04), 120);
}

export function sfxOpen() {
  playTone(320, 640, 0.09, "square", 0.035);
}

export function sfxClose() {
  playTone(480, 220, 0.09, "square", 0.035);
}
