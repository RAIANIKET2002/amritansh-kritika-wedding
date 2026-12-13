# Background Music & Audio Guide (`AUDIO-GUIDE.md`)

The website includes an invisible, section-aware HTML5 audio engine (`src/audio/AudioManager.ts`).  
There is **no visible music player, playlist, or track-name display**.

## 1. Integrated Audio Files (`src/audio/`)

All seven `.mp3` tracks in `src/audio/` are imported directly in `src/audio/audioConfig.ts` and bundled cleanly by Vite:

1. `src/audio/Royal Palace Invocation.mp3`
2. `src/audio/Tilak Ceremony Celebration.mp3`
3. `src/audio/Baraat Bhangra Dhol Mix.mp3`
4. `src/audio/Sacred Dwar Puja Welcome.mp3`
5. `src/audio/Divine Swayamvar Jaimal.mp3`
6. `src/audio/Sacred Saat Phere.mp3`
7. `src/audio/Heartfelt Bidai Soreness.mp3`

## 2. Section-to-Track Mapping

| Section(s) | Active Audio Track |
| :--- | :--- |
| Opening Invitation → Grand Hero → Invitation Letter → Couple → Families | `Royal Palace Invocation.mp3` |
| Ceremony 01 — Tilak (27 January 2027) | `Tilak Ceremony Celebration.mp3` |
| Ceremony 02 — Barat (31 January 2027) | `Baraat Bhangra Dhol Mix.mp3` |
| Ceremony 03 — Dwar Puja (31 January 2027) | `Sacred Dwar Puja Welcome.mp3` |
| Ceremony 04 — Jaimal (31 January 2027) | `Divine Swayamvar Jaimal.mp3` |
| Ceremony 05 — Saat Phere (31 January 2027) | `Sacred Saat Phere.mp3` |
| Ceremony 06 — Vidai (1 February 2027) | `Heartfelt Bidai Soreness.mp3` |
| Venue & Directions → Family Acknowledgements → Final Blessing | *Graceful fade out to silence* |

## 3. How Playback & Crossfades Work

- **Browser Autoplay Compliance:** Audio never starts before user interaction. Clicking **"Open Invitation"** unlocks audio playback and begins `Royal Palace Invocation.mp3`.
- **Smooth Crossfade:** Transitions between tracks use a 2-second (`2000ms`) eased volume crossfade (`AUDIO_CROSSFADE_MS` in `src/audio/audioConfig.ts`). Once complete, the previous track is paused so two tracks never remain audible together.
- **Scroll Hysteresis:** `src/audio/useWeddingAudio.ts` evaluates the viewport center with a `320ms` debounce so minor or rapid scrolling never restarts or flickers tracks.
- **Session Mute Memory:** The discreet speaker icon in the top navigation bar fades out and pauses playback and remembers the visitor's choice in `sessionStorage` for the session.
- **Next-Track Metadata Preloading:** Only metadata (`preload="metadata"`) for the next sequential track is preloaded to conserve bandwidth.
