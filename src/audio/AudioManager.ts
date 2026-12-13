import {
  AUDIO_CROSSFADE_MS,
  AUDIO_PATHS,
  AUDIO_TARGET_VOLUME,
  AudioTrackKey,
  AudioZoneKey,
  TRACK_SEQUENCE,
} from './audioConfig';

const MUTE_STORAGE_KEY = 'ak_wedding_audio_muted';

class WeddingAudioManager {
  private unlocked = false;
  private muted = false;
  private currentZone: AudioZoneKey | null = null;
  private activeTrack: AudioTrackKey | null = null;
  private activeAudio: HTMLAudioElement | null = null;
  private fadingOutAudios: Set<HTMLAudioElement> = new Set();
  private audioCache: Map<AudioTrackKey, HTMLAudioElement> = new Map();
  private missingTracks: Set<AudioTrackKey> = new Set();
  private preloadedTracks: Set<AudioTrackKey> = new Set();
  private transitionRafId: number | null = null;
  private listeners: Set<() => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.muted = window.sessionStorage.getItem(MUTE_STORAGE_KEY) === 'true';
      } catch {
        this.muted = false;
      }
    }
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((fn) => fn());
  }

  public isUnlocked(): boolean {
    return this.unlocked;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public unlockAndStart(): void {
    if (this.unlocked) return;
    this.unlocked = true;
    this.notify();

    if (!this.muted) {
      void this.transitionToZone('invitation');
    } else {
      this.currentZone = 'invitation';
    }
  }

  public setMuted(mute: boolean): void {
    if (this.muted === mute) return;
    this.muted = mute;
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem(MUTE_STORAGE_KEY, String(mute));
      } catch {
        // Ignore storage errors in restricted environments
      }
    }

    if (mute) {
      this.fadeOutAll(600);
    } else if (this.unlocked && this.currentZone && this.currentZone !== 'silence') {
      const target = this.currentZone;
      this.activeTrack = null;
      void this.transitionToZone(target);
    }

    this.notify();
  }

  public toggleMute(): void {
    this.setMuted(!this.muted);
  }

  public async transitionToZone(zone: AudioZoneKey): Promise<void> {
    if (this.currentZone === zone && (zone === 'silence' || this.activeTrack === zone)) {
      return;
    }

    this.currentZone = zone;

    if (!this.unlocked) {
      return;
    }

    if (zone === 'silence') {
      this.activeTrack = null;
      this.fadeOutAll(AUDIO_CROSSFADE_MS);
      return;
    }

    if (this.muted) {
      return;
    }

    if (this.activeTrack === zone && this.activeAudio && !this.activeAudio.paused) {
      this.preloadNextTrack(zone);
      return;
    }

    if (this.missingTracks.has(zone)) {
      this.activeTrack = null;
      this.fadeOutAll(AUDIO_CROSSFADE_MS);
      this.preloadNextTrack(zone);
      return;
    }

    const nextAudio = this.getOrCreateAudio(zone, 'auto');
    if (!nextAudio) {
      return;
    }
    nextAudio.preload = 'auto';

    const previousAudio = this.activeAudio;
    this.activeTrack = zone;
    this.activeAudio = nextAudio;

    try {
      nextAudio.volume = 0;
      if (nextAudio.paused) {
        await nextAudio.play();
      }
    } catch {
      if (this.activeAudio === nextAudio) {
        this.activeTrack = null;
        this.activeAudio = null;
      }
      return;
    }

    this.crossfade(previousAudio, nextAudio, AUDIO_CROSSFADE_MS);
    this.preloadNextTrack(zone);
  }

  private getOrCreateAudio(
    track: AudioTrackKey,
    preloadMode: 'auto' | 'metadata' = 'auto'
  ): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (this.missingTracks.has(track)) return null;

    const existing = this.audioCache.get(track);
    if (existing) return existing;

    const audio = new Audio(AUDIO_PATHS[track]);
    audio.loop = true;
    audio.preload = preloadMode;
    audio.volume = 0;

    audio.addEventListener('error', () => {
      this.missingTracks.add(track);
      if (this.activeAudio === audio) {
        this.activeAudio = null;
        this.activeTrack = null;
      }
      this.audioCache.delete(track);
    });

    this.audioCache.set(track, audio);
    return audio;
  }

  private preloadNextTrack(current: AudioTrackKey): void {
    const idx = TRACK_SEQUENCE.indexOf(current);
    if (idx === -1 || idx + 1 >= TRACK_SEQUENCE.length) return;
    const nextTrack = TRACK_SEQUENCE[idx + 1];
    if (this.preloadedTracks.has(nextTrack) || this.missingTracks.has(nextTrack)) return;

    this.preloadedTracks.add(nextTrack);
    // Preload metadata only for the next relevant track
    this.getOrCreateAudio(nextTrack, 'metadata');
  }

  private crossfade(
    fromAudio: HTMLAudioElement | null,
    toAudio: HTMLAudioElement,
    durationMs: number
  ): void {
    if (this.transitionRafId !== null) {
      cancelAnimationFrame(this.transitionRafId);
      this.transitionRafId = null;
    }

    this.audioCache.forEach((audio) => {
      if (audio !== toAudio && audio !== fromAudio && !audio.paused) {
        this.fadingOutAudios.add(audio);
      }
    });

    if (fromAudio && fromAudio !== toAudio) {
      this.fadingOutAudios.add(fromAudio);
    }

    const startTime = performance.now();
    const initialFromVolumes = new Map<HTMLAudioElement, number>();
    this.fadingOutAudios.forEach((audio) => {
      initialFromVolumes.set(audio, audio.volume);
    });
    const initialToVolume = toAudio.volume;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = -(Math.cos(Math.PI * progress) - 1) / 2;

      toAudio.volume = Math.min(
        AUDIO_TARGET_VOLUME,
        initialToVolume + (AUDIO_TARGET_VOLUME - initialToVolume) * eased
      );

      this.fadingOutAudios.forEach((audio) => {
        const startVol = initialFromVolumes.get(audio) ?? AUDIO_TARGET_VOLUME;
        audio.volume = Math.max(0, startVol * (1 - eased));
      });

      if (progress < 1) {
        this.transitionRafId = requestAnimationFrame(step);
      } else {
        this.fadingOutAudios.forEach((audio) => {
          audio.volume = 0;
          audio.pause();
        });
        this.fadingOutAudios.clear();
        this.transitionRafId = null;
      }
    };

    this.transitionRafId = requestAnimationFrame(step);
  }

  private fadeOutAll(durationMs: number): void {
    if (this.transitionRafId !== null) {
      cancelAnimationFrame(this.transitionRafId);
      this.transitionRafId = null;
    }

    const activeAudios: HTMLAudioElement[] = [];
    this.audioCache.forEach((audio) => {
      if (!audio.paused && audio.volume > 0) {
        activeAudios.push(audio);
      }
    });

    if (activeAudios.length === 0) {
      this.activeAudio = null;
      return;
    }

    const initialVolumes = new Map<HTMLAudioElement, number>();
    activeAudios.forEach((a) => initialVolumes.set(a, a.volume));

    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = -(Math.cos(Math.PI * progress) - 1) / 2;

      activeAudios.forEach((audio) => {
        const startVol = initialVolumes.get(audio) ?? AUDIO_TARGET_VOLUME;
        audio.volume = Math.max(0, startVol * (1 - eased));
      });

      if (progress < 1) {
        this.transitionRafId = requestAnimationFrame(step);
      } else {
        activeAudios.forEach((audio) => {
          audio.volume = 0;
          audio.pause();
        });
        this.activeAudio = null;
        this.transitionRafId = null;
      }
    };

    this.transitionRafId = requestAnimationFrame(step);
  }

  public dispose(): void {
    if (this.transitionRafId !== null) {
      cancelAnimationFrame(this.transitionRafId);
      this.transitionRafId = null;
    }
    this.audioCache.forEach((audio) => {
      audio.pause();
      audio.src = '';
    });
    this.audioCache.clear();
    this.fadingOutAudios.clear();
    this.activeAudio = null;
    this.activeTrack = null;
  }
}

export const audioManager = new WeddingAudioManager();
