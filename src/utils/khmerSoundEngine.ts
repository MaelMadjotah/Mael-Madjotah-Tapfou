import type { MusicTrack } from '../data/museumData';

/**
 * Synthesizes meditative Cambodian Pinpeat / Mohori pentatonic textures
 * (Roneat Ek bamboo xylophone, Kong Vong bronze gongs, Chhing cymbals)
 * using the browser Web Audio API, allowing instantaneous, smooth volume ducking
 * whenever the French museum narration is playing.
 */
export class KhmerSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private isPlaying = false;
  private currentTrack: MusicTrack | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public start(track: MusicTrack, initialVolume: number) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.stopSchedulerOnly();
    this.currentTrack = track;
    this.isPlaying = true;
    this.step = 0;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(Math.max(0.001, initialVolume * 0.45), now + 0.6);

    const beatMs = Math.round((60 / track.synthProfile.tempoBpm) * 1000);
    this.triggerStep();
    this.timerId = window.setInterval(() => {
      if (this.isPlaying) {
        this.triggerStep();
      }
    }, beatMs);
  }

  public setVolume(volume: number, rampSeconds = 0.6) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const target = Math.max(0.0001, volume * 0.45);
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(target, now + rampSeconds);
  }

  public stop() {
    this.isPlaying = false;
    this.stopSchedulerOnly();
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  private stopSchedulerOnly() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private triggerStep() {
    if (!this.ctx || !this.masterGain || !this.currentTrack) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const { rootHz, pattern, timbre } = this.currentTrack.synthProfile;

    // 7-tone Cambodian-inspired scale approximation in cents/ratios
    const khmerRatios = [1, 1.11, 1.24, 1.38, 1.5, 1.66, 1.84, 2.0, 2.22, 2.48];
    const degree = pattern[this.step % pattern.length];
    const ratio = khmerRatios[degree % khmerRatios.length];
    const freq = rootHz * ratio;

    // Primary melodic instrument (Roneat / Kong / Tro)
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    if (timbre === 'bright-xylophone') {
      osc.type = 'triangle';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1900, now);
    } else if (timbre === 'warm-gong') {
      osc.type = 'sine';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, now);
    } else if (timbre === 'chamber-string') {
      osc.type = 'sawtooth';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(950, now);
    } else {
      osc.type = 'triangle';
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq * 1.5, now);
      filter.Q.value = 1.8;
    }

    osc.frequency.setValueAtTime(freq, now);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(timbre === 'chamber-string' ? 0.14 : 0.22, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.001, now + 1.35);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 1.45);

    // Subtle deep bronze Kong drone on step 0 and step 4
    if (this.step % 4 === 0) {
      const gong = ctx.createOscillator();
      const gongEnv = ctx.createGain();
      gong.type = 'sine';
      gong.frequency.setValueAtTime(rootHz * 0.5, now);
      gongEnv.gain.setValueAtTime(0.001, now);
      gongEnv.gain.linearRampToValueAtTime(0.18, now + 0.08);
      gongEnv.gain.exponentialRampToValueAtTime(0.001, now + 2.8);
      gong.connect(gongEnv);
      gongEnv.connect(this.masterGain);
      gong.start(now);
      gong.stop(now + 2.9);
    }

    this.step += 1;
  }
}
