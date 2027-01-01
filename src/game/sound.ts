import type { SoundMode } from './types';

/**
 * Lightweight procedural retro Web Audio synthesizer for Cozy Strip Diner.
 * Includes 3-step volume (Normal / Quiet / Muted) and busy-hour throttling
 * so long workday taskbar sessions stay relaxing and non-fatiguing.
 */
class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  private mode: SoundMode = 'normal';
  private jukeboxNoteIndex: number = 0;
  private lastPlayedAt: Map<string, number> = new Map();

  public setMode(mode: SoundMode): void {
    this.mode = mode;
  }

  public getMode(): SoundMode {
    return this.mode;
  }

  public setMuted(muted: boolean): void {
    this.mode = muted ? 'muted' : 'normal';
  }

  public isMuted(): boolean {
    return this.mode === 'muted';
  }

  private getVolumeScale(): number {
    if (this.mode === 'muted') return 0;
    if (this.mode === 'quiet') return 0.36;
    return 1.0;
  }

  private shouldPlay(key: string, minGapSec: number): boolean {
    const now = typeof performance !== 'undefined' ? performance.now() / 1000 : Date.now() / 1000;
    const prev = this.lastPlayedAt.get(key) ?? -999;
    if (now - prev < minGapSec) return false;
    this.lastPlayedAt.set(key, now);
    return true;
  }

  public unlock(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore autoplay promise rejections until next gesture
      });
    }
  }

  private getReadyContext(): AudioContext | null {
    if (this.mode === 'muted') return null;
    if (!this.ctx || this.ctx.state !== 'running') return null;
    return this.ctx;
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType,
    peakGain: number,
    slideToFreq?: number
  ): void {
    const ctx = this.getReadyContext();
    if (!ctx) return;

    const scaledGain = Math.max(0.0002, peakGain * this.getVolumeScale());
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideToFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(scaledGain, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Cozy diner brass door bell chime when a customer enters (throttled in busy hours) */
  public playDoorBell(): void {
    if (!this.shouldPlay('doorBell', 0.55)) return;
    this.playTone(1318.5, 0, 0.18, 'triangle', 0.045); // E6
    this.playTone(1975.5, 0.015, 0.24, 'sine', 0.025); // B6 harmonic
    this.playTone(1046.5, 0.09, 0.26, 'triangle', 0.04); // C6
  }

  /** Classic retro coin pickup chime when a customer pays */
  public playCoinChime(): void {
    if (!this.shouldPlay('coinChime', 0.34)) return;
    this.playTone(987.77, 0, 0.09, 'square', 0.028); // B5
    this.playTone(1318.51, 0.075, 0.22, 'triangle', 0.06); // E6
    this.playTone(1318.51, 0.075, 0.14, 'square', 0.02); // crisp retro edge
  }

  /** Soft plate clink when waiter serves a dish */
  public playServeTick(): void {
    if (!this.shouldPlay('serveTick', 0.35)) return;
    this.playTone(680, 0, 0.06, 'sine', 0.025, 860);
  }

  /** Soft sizzling pop when chef finishes cooking */
  public playCookDone(): void {
    if (!this.shouldPlay('cookDone', 0.38)) return;
    this.playTone(784, 0, 0.07, 'triangle', 0.03); // G5
    this.playTone(1046.5, 0.06, 0.11, 'triangle', 0.03); // C6
  }

  /** Rising retro triad on upgrade purchase */
  public playUpgradeChime(): void {
    this.playTone(523.25, 0, 0.1, 'triangle', 0.055); // C5
    this.playTone(659.25, 0.07, 0.1, 'triangle', 0.055); // E5
    this.playTone(783.99, 0.14, 0.12, 'triangle', 0.055); // G5
    this.playTone(1046.5, 0.21, 0.22, 'triangle', 0.065); // C6
  }

  /** Warm wooden pop + sparkle when placing a decor item */
  public playDecorPlace(): void {
    this.playTone(320, 0, 0.08, 'sine', 0.05, 520);
    this.playTone(880, 0.07, 0.14, 'triangle', 0.045);
    this.playTone(1174.66, 0.14, 0.2, 'sine', 0.04);
  }

  /** Cheerful short fanfare on diner level-up */
  public playLevelUp(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, i) => {
      this.playTone(freq, i * 0.075, 0.22, 'triangle', 0.055);
    });
  }

  /** Gentle pentatonic melody note when clicking the jukebox */
  public playJukeboxNote(): void {
    const scale = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99];
    const freq = scale[this.jukeboxNoteIndex % scale.length];
    this.jukeboxNoteIndex += 1;
    this.playTone(freq, 0, 0.22, 'triangle', 0.05);
    this.playTone(freq * 1.5, 0.06, 0.18, 'sine', 0.025);
  }

  /** Short retro descending grumble when an impatient rude customer storms out */
  public playAngryLeave(): void {
    if (!this.shouldPlay('angryLeave', 0.45)) return;
    this.playTone(290, 0, 0.13, 'sawtooth', 0.032, 210);
    this.playTone(205, 0.1, 0.19, 'square', 0.028, 128);
  }

  /** Soft reassuring ping when calming a rude customer with a tap */
  public playCalmTick(): void {
    this.playTone(587.33, 0, 0.065, 'sine', 0.03, 740);
  }

  /** Crisp bubbly sparkle when a spill or mess is cleaned */
  public playCleanDone(): void {
    if (!this.shouldPlay('cleanDone', 0.25)) return;
    this.playTone(740, 0, 0.07, 'sine', 0.035, 1180);
    this.playTone(1174.66, 0.055, 0.12, 'triangle', 0.032);
  }

  /** Cozy retro wrench clank when repairing equipment */
  public playRepairClank(): void {
    if (!this.shouldPlay('repairClank', 0.28)) return;
    this.playTone(420, 0, 0.07, 'square', 0.025, 290);
    this.playTone(620, 0.06, 0.11, 'triangle', 0.04, 880);
  }

  /** Bright soft chime when applying a new wallpaper, floor, table design, or uniform */
  public playStyleSwap(): void {
    this.playTone(523.25, 0, 0.08, 'triangle', 0.04);
    this.playTone(783.99, 0.065, 0.14, 'triangle', 0.045);
  }

  /** Soft quick rustle/squeak when a rat or insect sneaks in */
  public playPestSpawn(): void {
    if (!this.shouldPlay('pestSpawn', 0.55)) return;
    this.playTone(920, 0, 0.045, 'sine', 0.018, 1240);
    this.playTone(1080, 0.05, 0.04, 'sine', 0.014, 780);
  }

  /** Crisp retro spray-poof chime when an exterminator or Sonic Repeller clears a pest */
  public playPestZap(): void {
    if (!this.shouldPlay('pestZap', 0.3)) return;
    this.playTone(520, 0, 0.055, 'triangle', 0.032, 340);
    this.playTone(880, 0.05, 0.09, 'triangle', 0.035, 1320);
  }

  /** Sparkling glass clink when serving a bar drink or cocktail */
  public playCocktailServe(): void {
    if (!this.shouldPlay('cocktailServe', 0.34)) return;
    this.playTone(1174.66, 0, 0.08, 'sine', 0.035);
    this.playTone(1567.98, 0.055, 0.14, 'triangle', 0.035);
  }

  /** Warm upbeat lounge synth chord when clicking the sound system or unlocking 2F */
  public playLoungeChord(): void {
    const chord = [440, 554.37, 659.25, 830.61];
    chord.forEach((freq, i) => {
      this.playTone(freq, i * 0.04, 0.24, 'triangle', 0.032);
    });
  }

  /** Confident low thump + crisp security tone when the bouncer calms or escorts a rowdy guest */
  public playBouncerTap(): void {
    if (!this.shouldPlay('bouncerTap', 0.35)) return;
    this.playTone(170, 0, 0.08, 'triangle', 0.055, 115);
    this.playTone(587.33, 0.055, 0.12, 'triangle', 0.035, 783.99);
  }

  /** Subtle bottle clink / spill sound when bar trash lands on Floor 2 */
  public playBarTrashDrop(): void {
    if (!this.shouldPlay('barTrashDrop', 0.5)) return;
    this.playTone(620, 0, 0.05, 'sine', 0.02, 340);
    this.playTone(480, 0.045, 0.06, 'triangle', 0.018, 260);
  }

  /** Very soft, throttled ambient rain murmur when weather is Rainy and mode is Normal */
  public playRainAmbienceTick(): void {
    if (this.mode !== 'normal') return;
    if (!this.shouldPlay('rainTick', 2.4)) return;
    const ctx = this.getReadyContext();
    if (!ctx) return;

    const duration = 2.1;
    const sampleCount = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < sampleCount; i++) {
      const white = Math.random() * 2 - 1;
      // Soft pink-ish filtered whisper
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 2.2;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1250;
    filter.Q.value = 0.7;

    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.012, now + 0.45);
    gain.gain.linearRampToValueAtTime(0.01, now + duration - 0.5);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + duration + 0.05);
  }

  /** Gentle warm wind-chime arpeggio when a Focus / Pomodoro block completes */
  public playFocusCompleteChime(): void {
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((freq, i) => {
      this.playTone(freq, i * 0.11, 0.45, 'sine', 0.045);
      this.playTone(freq * 2, i * 0.11 + 0.02, 0.25, 'triangle', 0.014);
    });
  }

  /** Celebratory star sparkle when a recipe unlocks a new Mastery Star */
  public playMasteryStar(): void {
    this.playTone(880, 0, 0.12, 'triangle', 0.045);
    this.playTone(1108.73, 0.08, 0.14, 'triangle', 0.05);
    this.playTone(1318.51, 0.16, 0.24, 'sine', 0.055);
  }

  /** Soft acoustic guitar chord pluck for the 3F rooftop guitarist */
  public playGuitarStrum(): void {
    if (!this.shouldPlay('guitarStrum', 0.4)) return;
    const chord = [196.0, 246.94, 293.66, 392.0, 493.88];
    chord.forEach((freq, i) => {
      this.playTone(freq, i * 0.03, 0.34, 'triangle', 0.024);
    });
  }
}

export const soundEngine = new RetroSoundEngine();
