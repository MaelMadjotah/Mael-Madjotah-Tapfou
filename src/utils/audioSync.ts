import type { MuseumArtwork } from '../data/museumData';

export interface DuckingState {
  baseMusicVolume: number; // 0..1
  isMuted: boolean;
  isNarrationSpeaking: boolean;
  duckRatio?: number;
}

export function computeEffectiveMusicVolume(state: DuckingState): number {
  if (state.isMuted) {
    return 0;
  }
  const clampedBase = Math.max(0, Math.min(1, state.baseMusicVolume));
  const ratio = state.duckRatio ?? 0.22;
  return state.isNarrationSpeaking ? Number((clampedBase * ratio).toFixed(4)) : clampedBase;
}

export function buildYouTubeEmbedUrl(
  videoId: string,
  startSeconds?: number,
  autoplay = false,
): string {
  if (!/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
    throw new Error(`Invalid YouTube video ID: ${videoId}`);
  }
  const params = new URLSearchParams({
    enablejsapi: '1',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
    autoplay: autoplay ? '1' : '0',
  });
  if (startSeconds && startSeconds > 0) {
    params.set('start', String(Math.floor(startSeconds)));
  }
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

export function getNextArtwork(
  artworks: MuseumArtwork[],
  currentId: string,
  direction: 1 | -1 = 1,
): MuseumArtwork {
  if (artworks.length === 0) {
    throw new Error('Artworks list cannot be empty');
  }
  const idx = artworks.findIndex((a) => a.id === currentId);
  if (idx === -1) {
    return artworks[0];
  }
  const nextIndex = (idx + direction + artworks.length) % artworks.length;
  return artworks[nextIndex];
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function validateContactPayload(payload: ContactPayload): {
  valid: boolean;
  errors: Partial<Record<keyof ContactPayload, string>>;
} {
  const errors: Partial<Record<keyof ContactPayload, string>> = {};
  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = 'Veuillez indiquer votre nom complet.';
  }
  if (!payload.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) {
    errors.email = 'Veuillez saisir une adresse courriel valide.';
  }
  if (!payload.message.trim() || payload.message.trim().length < 10) {
    errors.message = 'Votre message doit comporter au moins 10 caractères.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
