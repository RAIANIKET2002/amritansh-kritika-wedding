import royalPalaceInvocationUrl from './Royal Palace Invocation.mp3';
import tilakCelebrationUrl from './Tilak Ceremony Celebration.mp3';
import baraatDholMixUrl from './Baraat Bhangra Dhol Mix.mp3';
import dwarPujaWelcomeUrl from './Sacred Dwar Puja Welcome.mp3';
import jaimalSwayamvarUrl from './Divine Swayamvar Jaimal.mp3';
import saatPhereUrl from './Sacred Saat Phere.mp3';
import vidaiSorenessUrl from './Heartfelt Bidai Soreness.mp3';

export type AudioTrackKey =
  | 'invitation'
  | 'tilak'
  | 'barat'
  | 'dwarPuja'
  | 'jaimal'
  | 'saatPhere'
  | 'vidai';

export type AudioZoneKey = AudioTrackKey | 'silence';

export const AUDIO_PATHS: Record<AudioTrackKey, string> = {
  invitation: royalPalaceInvocationUrl,
  tilak: tilakCelebrationUrl,
  barat: baraatDholMixUrl,
  dwarPuja: dwarPujaWelcomeUrl,
  jaimal: jaimalSwayamvarUrl,
  saatPhere: saatPhereUrl,
  vidai: vidaiSorenessUrl,
};

export const TRACK_SEQUENCE: AudioTrackKey[] = [
  'invitation',
  'tilak',
  'barat',
  'dwarPuja',
  'jaimal',
  'saatPhere',
  'vidai',
];

/**
 * Maps DOM section IDs to the corresponding audio zone.
 * Sections after Vidai (Venue, Acknowledgements, Final Blessing) fade out to silence
 * so Vidai is the final soundtrack and fades gracefully to silence.
 */
export const SECTION_AUDIO_MAP: Array<{ sectionId: string; zone: AudioZoneKey }> = [
  { sectionId: 'hero', zone: 'invitation' },
  { sectionId: 'invitation', zone: 'invitation' },
  { sectionId: 'couple', zone: 'invitation' },
  { sectionId: 'ceremony-tilak', zone: 'tilak' },
  { sectionId: 'ceremony-barat', zone: 'barat' },
  { sectionId: 'ceremony-dwar-puja', zone: 'dwarPuja' },
  { sectionId: 'ceremony-jaimal', zone: 'jaimal' },
  { sectionId: 'ceremony-saat-phere', zone: 'saatPhere' },
  { sectionId: 'ceremony-vidai', zone: 'vidai' },
  { sectionId: 'venue', zone: 'silence' },
  { sectionId: 'blessings', zone: 'silence' },
  { sectionId: 'final-blessing', zone: 'silence' },
];

export const AUDIO_CROSSFADE_MS = 2000;
export const AUDIO_TARGET_VOLUME = 0.42;
