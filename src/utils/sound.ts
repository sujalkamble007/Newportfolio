const STORAGE_KEY = "sound-muted";
const CLICK_SOUND_URL = "/sounds/click.wav";

let audioCtx: AudioContext | null = null;
let clickBuffer: AudioBuffer | null = null;
let loadingBuffer = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  return audioCtx;
}

function preloadClickBuffer(ctx: AudioContext): void {
  if (clickBuffer || loadingBuffer) return;
  loadingBuffer = true;
  fetch(CLICK_SOUND_URL)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error("audio load failed"))))
    .then((buf) => ctx.decodeAudioData(buf))
    .then((decoded) => {
      clickBuffer = decoded;
    })
    .catch(() => {
      loadingBuffer = false;
    });
}

export function isSoundMuted(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function setSoundMuted(muted: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(muted));
  } catch {
    // ignore storage errors
  }
}

function playDecodedClick(ctx: AudioContext): void {
  if (!clickBuffer) return;
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  source.buffer = clickBuffer;
  gain.gain.value = 0.7;
  source.connect(gain);
  gain.connect(ctx.destination);
  source.start(0);
}

/** Play the custom click/tap sound (/sounds/click.wav). */
export function playClickSound(): void {
  if (isSoundMuted()) return;

  const ctx = getAudioContext();
  if (ctx) {
    preloadClickBuffer(ctx);
    if (clickBuffer) {
      if (ctx.state === "suspended") {
        ctx.resume().then(() => playDecodedClick(ctx)).catch(() => {});
      } else {
        playDecodedClick(ctx);
      }
      return;
    }
  }

  // Fallback for the very first click before AudioBuffer finishes decoding
  try {
    const audio = new Audio(CLICK_SOUND_URL);
    audio.volume = 0.7;
    audio.play().catch(() => {});
  } catch {
    // ignore audio errors
  }
}

function triggerScrollTone(ctx: AudioContext, direction: "down" | "up"): void {
  const now = ctx.currentTime;

  // Crisp, minimal glass/digital-crown micro-tick matching the Onyx UI aesthetic
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const gain = ctx.createGain();
  const harmonicGain = ctx.createGain();

  const startFreq = direction === "down" ? 620 : 860;
  const endFreq = direction === "down" ? 860 : 620;

  osc.type = "sine";
  osc.frequency.setValueAtTime(startFreq, now);
  osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.018);

  harmonic.type = "sine";
  harmonic.frequency.setValueAtTime(startFreq * 2, now);
  harmonic.frequency.exponentialRampToValueAtTime(endFreq * 2, now + 0.014);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.065, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);

  harmonicGain.gain.setValueAtTime(0.001, now);
  harmonicGain.gain.linearRampToValueAtTime(0.02, now + 0.002);
  harmonicGain.gain.exponentialRampToValueAtTime(0.001, now + 0.015);

  osc.connect(gain);
  harmonic.connect(harmonicGain);
  gain.connect(ctx.destination);
  harmonicGain.connect(ctx.destination);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + 0.025);
  harmonic.stop(now + 0.018);
}

export function unlockAudio(onUnlock?: () => void): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  preloadClickBuffer(ctx);
  if (ctx.state === "running") {
    onUnlock?.();
    return;
  }
  if (ctx.state === "suspended") {
    ctx.resume().then(() => {
      if (ctx.state === "running") onUnlock?.();
    }).catch(() => {});
  }
}

export function isAudioUnlocked(): boolean {
  return audioCtx?.state === "running";
}

/** Play a subtle directional scroll sound. */
export function playScrollSound(direction: "down" | "up"): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  // Never queue scroll ticks while suspended; browsers only unlock AudioContext on click/key/touchstart
  if (ctx.state !== "running") {
    ctx.resume().catch(() => {});
    return;
  }

  try {
    triggerScrollTone(ctx, direction);
  } catch {
    // ignore audio errors
  }
}
