export type SoundEffectType =
  | 'click'
  | 'primary'
  | 'nav'
  | 'success'
  | 'warning'
  | 'error'
  | 'shield'
  | 'tick'
  | 'toggle';

const SOUND_MUTE_KEY = 'lab_maya_sfx_muted_v1';

class SciFiSoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private lastTickTime = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.muted = window.localStorage.getItem(SOUND_MUTE_KEY) === 'true';
      } catch {
        this.muted = false;
      }
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(SOUND_MUTE_KEY, String(mute));
      } catch {
        // Ignore storage restrictions
      }
    }
    if (!mute) {
      this.play('toggle');
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Autoplay policy guard
      });
    }
    return this.ctx;
  }

  private tone(
    ctx: AudioContext,
    startFreq: number,
    endFreq: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine',
    delay = 0
  ): void {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public play(effect: SoundEffectType): void {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    switch (effect) {
      case 'click':
        this.tone(ctx, 740, 1120, 0.065, 0.055, 'triangle');
        this.tone(ctx, 1480, 960, 0.04, 0.02, 'sine', 0.01);
        break;
      case 'toggle':
        this.tone(ctx, 560, 920, 0.07, 0.05, 'sine');
        break;
      case 'nav':
        this.tone(ctx, 360, 760, 0.09, 0.045, 'triangle');
        this.tone(ctx, 760, 1180, 0.11, 0.035, 'sine', 0.04);
        break;
      case 'primary':
        this.tone(ctx, 440, 880, 0.11, 0.065, 'triangle');
        this.tone(ctx, 660, 1320, 0.14, 0.05, 'sine', 0.035);
        this.tone(ctx, 1046, 1568, 0.12, 0.025, 'sine', 0.06);
        break;
      case 'success':
        this.tone(ctx, 523.25, 523.25, 0.12, 0.055, 'triangle', 0);
        this.tone(ctx, 659.25, 659.25, 0.12, 0.055, 'triangle', 0.07);
        this.tone(ctx, 1046.5, 1046.5, 0.22, 0.055, 'sine', 0.14);
        break;
      case 'shield':
        this.tone(ctx, 392, 587.33, 0.15, 0.06, 'sine', 0);
        this.tone(ctx, 587.33, 783.99, 0.18, 0.055, 'triangle', 0.08);
        this.tone(ctx, 1174.66, 1174.66, 0.26, 0.04, 'sine', 0.16);
        break;
      case 'warning':
        this.tone(ctx, 310, 220, 0.14, 0.06, 'sawtooth', 0);
        this.tone(ctx, 260, 190, 0.16, 0.05, 'triangle', 0.12);
        break;
      case 'error':
        this.tone(ctx, 260, 130, 0.18, 0.065, 'sawtooth', 0);
        this.tone(ctx, 200, 100, 0.22, 0.06, 'sawtooth', 0.13);
        break;
      case 'tick': {
        const nowMs = performance.now();
        if (nowMs - this.lastTickTime < 110) return;
        this.lastTickTime = nowMs;
        const pitch = 920 + Math.random() * 680;
        this.tone(ctx, pitch, pitch * 0.78, 0.032, 0.022, 'square');
        break;
      }
    }
  }
}

export const soundEngine = new SciFiSoundEngine();
