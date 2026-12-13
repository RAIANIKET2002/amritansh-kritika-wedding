import { useEffect, useState } from 'react';
import { audioManager } from './AudioManager';
import { AudioZoneKey, SECTION_AUDIO_MAP } from './audioConfig';

/**
 * Tracks the active section using viewport-center hysteresis so small scroll
 * jitters or section boundaries never cause rapid audio switching.
 */
export function useWeddingAudio(isInvitationOpened: boolean) {
  const [isMuted, setIsMuted] = useState<boolean>(() => audioManager.isMuted());

  useEffect(() => {
    return audioManager.subscribe(() => {
      setIsMuted(audioManager.isMuted());
    });
  }, []);

  useEffect(() => {
    if (!isInvitationOpened) return;

    let debounceTimer: number | null = null;
    let lastZone: AudioZoneKey = 'invitation';

    const evaluateActiveZone = () => {
      const viewportCenter = window.innerHeight * 0.45;
      let matchedZone: AudioZoneKey | null = null;
      let closestDistance = Infinity;

      for (const entry of SECTION_AUDIO_MAP) {
        const el = document.getElementById(entry.sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();

        if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
          matchedZone = entry.zone;
          break;
        }

        const distance = Math.min(
          Math.abs(rect.top - viewportCenter),
          Math.abs(rect.bottom - viewportCenter)
        );
        if (distance < closestDistance) {
          closestDistance = distance;
          matchedZone = entry.zone;
        }
      }

      if (matchedZone && matchedZone !== lastZone) {
        lastZone = matchedZone;
        if (debounceTimer !== null) {
          window.clearTimeout(debounceTimer);
        }
        debounceTimer = window.setTimeout(() => {
          void audioManager.transitionToZone(matchedZone as AudioZoneKey);
        }, 320);
      }
    };

    const handleScroll = () => {
      window.requestAnimationFrame(evaluateActiveZone);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    evaluateActiveZone();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (debounceTimer !== null) {
        window.clearTimeout(debounceTimer);
      }
    };
  }, [isInvitationOpened]);

  return {
    isMuted,
    toggleMute: () => audioManager.toggleMute(),
    unlockAndStart: () => audioManager.unlockAndStart(),
  };
}
