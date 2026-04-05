/**
 * Audio engine — Web Speech API (TTS) + optional pre-recorded files
 */

let enabled = true;
let ttsVoice = null;

// Find best Hebrew voice on init
function initVoice() {
  const voices = window.speechSynthesis.getVoices();
  ttsVoice = voices.find(v => v.lang === 'he-IL' || v.lang === 'he')
           ?? voices.find(v => v.lang.startsWith('he'))
           ?? null;
}

if (typeof window !== 'undefined') {
  window.speechSynthesis.onvoiceschanged = initVoice;
  initVoice();
}

export function setAudioEnabled(val) { enabled = val; }
export function isAudioEnabled() { return enabled; }

/**
 * Speak Hebrew text via TTS
 * @param {string} text - Hebrew text to speak
 * @param {number} rate - speech rate (default 0.85 for clarity)
 */
export function speakHebrew(text, rate = 0.85) {
  if (!enabled || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = 'he-IL';
  utt.rate = rate;
  utt.pitch = 1.0;
  if (ttsVoice) utt.voice = ttsVoice;
  window.speechSynthesis.speak(utt);
}

/**
 * Play pre-recorded audio file if it exists, fallback to TTS
 * @param {string} path - relative path, e.g. 'audio/letters/aleph.mp3'
 * @param {string} fallbackText - Hebrew text for TTS fallback
 */
export function playAudio(path, fallbackText = '') {
  if (!enabled) return;
  const audio = new Audio(path);
  audio.onerror = () => { if (fallbackText) speakHebrew(fallbackText); };
  audio.play().catch(() => { if (fallbackText) speakHebrew(fallbackText); });
}

/**
 * Play a short positive sound (correct answer)
 */
export function playCorrect() {
  if (!enabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.4);
  } catch {}
}

/**
 * Play a short negative sound (wrong answer)
 */
export function playWrong() {
  if (!enabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.setValueAtTime(180, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.35);
  } catch {}
}
