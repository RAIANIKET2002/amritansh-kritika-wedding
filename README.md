# The Royal Wedding Chronicle — Amritansh & Kritika

A bespoke, royal Indian wedding invitation website crafted for **Ayushman Amritansh Rai** and **Ayushmati Kumari Kritika Rai** (31 January 2027, Azamgarh, Uttar Pradesh, India).

## Tech Stack

- **React 19** + **TypeScript** (strict mode)
- **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion** (GPU-friendly animations with `prefers-reduced-motion` support)
- **Lucide React** (minimal UI icons)
- **HTML5 Audio API** (invisible, section-aware background music engine with 2-second crossfades)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

### 3. Type Check & Lint

```bash
npm run typecheck
npm run lint
```

### 4. Build for Production

```bash
npm run build
```

The production-ready static bundle is output to `dist/`. You can deploy `dist/` to Vercel, Netlify, Cloudflare Pages, or any static host.

## Project Structure

```text
public/
  assets/
    audio/                  # Place the 7 generated .mp3 tracks here (see AUDIO-GUIDE.md)
    photos/                 # Place couple, family & ceremony .webp photos here (see PHOTO-GUIDE.md)
src/
  audio/
    audioConfig.ts          # Audio track paths & section mapping
    AudioManager.ts         # Crossfade engine, preload & graceful missing-file handling
    useWeddingAudio.ts      # Scroll-aware section detection with hysteresis
  components/
    artwork/                # Royal SVG illustrations (Ganesha, palace, elephants, florals, ceremonies)
    common/                 # PhotoSlot, OrnamentalDivider, ScrollProgress
    layout/                 # Responsive Navbar (EN/HI switch, discreet mute button)
    sections/               # All 9 sections in exact ceremonial order
  config/
    weddingData.ts          # Centralised bilingual (EN/HI) wedding content
    mediaConfig.ts          # Centralised photograph paths & aspect ratios
    navigationConfig.ts     # Navigation links & chapter IDs
  context/
    LanguageContext.tsx     # English / Hindi switcher preserving scroll position
  styles/
    tokens.css              # Design tokens (Antique Ivory, Heritage Brown, Antique Gold, etc.)
```

## Additional Guides

- [PHOTO-GUIDE.md](./PHOTO-GUIDE.md) — How to add and replace photographs
- [AUDIO-GUIDE.md](./AUDIO-GUIDE.md) — How to add the 7 background music tracks
- [CONTENT-CONFIGURATION.md](./CONTENT-CONFIGURATION.md) — How to edit names, dates, venue, and Hindi/English text
