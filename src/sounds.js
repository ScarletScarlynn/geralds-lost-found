export function createSoundPlayer() {
  'use strict';

  let audioContext = null;
  let muted = false;

  function getAudioContext() {
    if (!audioContext) {
      const AudioCtor = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!AudioCtor) {
        return null;
      }
      audioContext = new AudioCtor();
    }
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }
    return audioContext;
  }

  function playTone(frequency, startTime, duration, type = 'sine', volume = 0.2) {
    const ctx = getAudioContext();
    if (!ctx || muted) {
      return;
    }

    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + startTime);

    gain.gain.setValueAtTime(0.0001, ctx.currentTime + startTime);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startTime + duration);

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(ctx.currentTime + startTime);
    oscillator.stop(ctx.currentTime + startTime + duration + 0.02);
  }

  function playMatch() {
    playTone(660, 0, 0.12, 'square', 0.12);
    playTone(880, 0.07, 0.1, 'square', 0.1);
  }

  function playMisFile() {
    playTone(140, 0, 0.2, 'sine', 0.18);
    playTone(90, 0.08, 0.18, 'triangle', 0.12);
  }

  function playLastItem() {
    const notes = [523.25, 659.25, 783.99];
    const step = 0.13;
    notes.forEach((frequency, index) => {
      playTone(frequency, index * step, 0.22, 'sine', 0.15);
      playTone(frequency * 2, index * step, 0.12, 'triangle', 0.05);
    });
  }

  function setMuted(value) {
    muted = Boolean(value);
    return muted;
  }

  function toggleMuted() {
    muted = !muted;
    return muted;
  }

  function isMuted() {
    return muted;
  }

  return Object.freeze({
    playMatch,
    playMisFile,
    playLastItem,
    setMuted,
    toggleMuted,
    isMuted
  });
}
