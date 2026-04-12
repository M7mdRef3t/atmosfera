/**
 * Atmosfera SDK — Soundscape Service
 * Ambient audio engine with crossfade transitions.
 */

import type { EmotionalState, SoundscapeConfig } from "./types";

const DEFAULT_TRACKS: Record<EmotionalState, string> = {
  crisis: "/audio/crisis.mp3",
  struggling: "/audio/struggling.mp3",
  stable: "/audio/stable.mp3",
  thriving: "/audio/thriving.mp3",
  flow: "/audio/flow.mp3",
};

class AtmosferaSoundscape {
  private audio: HTMLAudioElement | null = null;
  private currentUrl: string | null = null;
  private tracks: Record<EmotionalState, string> = DEFAULT_TRACKS;

  configure(config: Partial<SoundscapeConfig>): void {
    if (config.tracks) {
      this.tracks = { ...this.tracks, ...config.tracks };
    }
  }

  sync(state: EmotionalState, volume: number, enabled: boolean): void {
    if (typeof window === "undefined") return;

    if (!enabled || volume === 0) {
      this.audio?.pause();
      return;
    }

    const targetUrl = this.tracks[state];
    if (this.currentUrl === targetUrl) {
      if (this.audio) this.audio.volume = Math.max(0, Math.min(1, volume));
      return;
    }

    if (this.audio) this.fadeOut(this.audio);

    this.audio = new Audio(targetUrl);
    this.audio.loop = true;
    this.audio.volume = 0;
    this.currentUrl = targetUrl;

    this.audio.play().catch(() => {
      console.warn("[Atmosfera Soundscape] Autoplay blocked — user interaction required.");
    });

    this.fadeIn(this.audio, volume);
  }

  stop(): void {
    if (this.audio) {
      this.fadeOut(this.audio);
      this.audio = null;
      this.currentUrl = null;
    }
  }

  private fadeOut(audio: HTMLAudioElement): void {
    let vol = audio.volume;
    const interval = setInterval(() => {
      vol = Math.max(0, vol - 0.05);
      audio.volume = vol;
      if (vol <= 0) { clearInterval(interval); audio.pause(); }
    }, 50);
  }

  private fadeIn(audio: HTMLAudioElement, target: number): void {
    let vol = 0;
    const interval = setInterval(() => {
      vol = Math.min(target, vol + 0.05);
      audio.volume = vol;
      if (vol >= target) clearInterval(interval);
    }, 50);
  }
}

export const soundscape = new AtmosferaSoundscape();
