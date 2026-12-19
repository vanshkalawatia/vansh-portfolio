/**
 * Cozy, calm, looping 16-bit retro RPG background music synthesizer (Web Audio API).
 * Enabled by default. Uses a fast gentle fade-in and overlapping chords so there is
 * no blank gap when audio unlocks. Browsers still require one user gesture before
 * AudioContext can output sound, so we expose playback state to the HUD button.
 */

const STORAGE_KEY = "rpg-bgm-enabled";
const STEP_MS = 400; // ~75 BPM eighth notes

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let filterNode: BiquadFilterNode | null = null;
let timerId: number | null = null;
let step = 0;
let playing = false;
const listeners = new Set<(active: boolean) => void>();

// Fmaj7 -> Em7 -> Dm7 -> Cmaj7 (warm, calm RPG town-at-night vibe)
const CHORDS: number[][] = [
  [53, 57, 60, 64], // Fmaj7
  [52, 55, 59, 62], // Em7
  [50, 53, 57, 60], // Dm7
  [48, 52, 55, 59], // Cmaj7
];

// Continuous gentle melody over 32 steps (4 bars) without dead silence
const MELODY: Array<number | null> = [
  72, null, 76, null, 79, null, 76, 74,
  74, null, 71, null, 69, null, 71, null,
  69, null, 72, null, 76, null, 74, 72,
  72, null, 67, null, 64, null, 67, null,
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function emit() {
  const active = isBgmPlaying();
  listeners.forEach((fn) => fn(active));
}

export function subscribeBgmState(fn: (active: boolean) => void): () => void {
  listeners.add(fn);
  fn(isBgmPlaying());
  return () => {
    listeners.delete(fn);
  };
}

export function isBgmEnabled(): boolean {
  if (typeof window === "undefined") return true;
  return localStorage.getItem(STORAGE_KEY) !== "false";
}

export function setBgmEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, String(enabled));
}

function ensureGraph(): boolean {
  if (typeof window === "undefined") return false;
  if (!ctx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return false;
    ctx = new AudioContextClass();

    filterNode = ctx.createBiquadFilter();
    filterNode.type = "lowpass";
    filterNode.frequency.value = 1200;
    filterNode.Q.value = 0.6;

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    filterNode.connect(masterGain);
    masterGain.connect(ctx.destination);

    ctx.onstatechange = () => {
      emit();
    };
  }
  return true;
}

function playNote(
  freq: number,
  startTime: number,
  duration: number,
  type: OscillatorType,
  volume: number,
  attack = 0.025
) {
  if (!ctx || !filterNode) return;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(volume, startTime + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(env);
  env.connect(filterNode);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.04);
}

function tick() {
  if (!ctx || !playing || ctx.state !== "running") return;

  const now = ctx.currentTime + 0.01;
  const stepInBar = step % 8;
  const chordIndex = Math.floor(step / 8) % CHORDS.length;
  const chord = CHORDS[chordIndex];

  // Overlapping warm pad (3.8s > 3.2s bar so chords blend with zero gap)
  if (stepInBar === 0) {
    for (const note of chord) {
      playNote(midiToFreq(note), now, 3.8, "triangle", 0.05, 0.06);
    }
    playNote(midiToFreq(chord[0] - 12), now, 3.8, "sine", 0.09, 0.05);
  }

  // Soft music-box arpeggio every beat for steady calm motion
  const arpNote = chord[stepInBar % chord.length] + 12;
  playNote(midiToFreq(arpNote), now, 0.65, "sine", stepInBar % 2 === 0 ? 0.038 : 0.022, 0.015);

  // Warm retro lead
  const lead = MELODY[step % MELODY.length];
  if (lead !== null) {
    playNote(midiToFreq(lead), now, 0.95, "triangle", 0.06, 0.02);
  }

  step = (step + 1) % 32;
}

export async function startBgm(): Promise<boolean> {
  if (!ensureGraph() || !ctx || !masterGain) return false;
  if (ctx.state === "suspended") {
    try {
      await ctx.resume();
    } catch {
      emit();
      return false;
    }
  }
  if (ctx.state !== "running") {
    emit();
    return false;
  }

  playing = true;
  const now = ctx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
  // Crisp gentle ramp (0.12s instead of 0.8s) so the first chord is audible right away
  masterGain.gain.linearRampToValueAtTime(0.45, now + 0.12);

  if (timerId === null) {
    // Reset to step 0 when starting fresh from silence so the opening chord plays immediately
    if (step % 8 !== 0) step = Math.floor(step / 8) * 8;
    tick();
    timerId = window.setInterval(tick, STEP_MS);
  }
  emit();
  return true;
}

export function stopBgm(): void {
  playing = false;
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
  if (ctx && masterGain) {
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
  }
  emit();
}

export function isBgmPlaying(): boolean {
  return playing && ctx?.state === "running";
}
