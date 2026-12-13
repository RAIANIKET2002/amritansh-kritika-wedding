import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GaneshaEmblem } from './GaneshaEmblem';
import { DecoratedElephant } from './DecoratedElephant';

interface CeremonyArtworkProps {
  ceremonyId: 'tilak' | 'barat' | 'dwarPuja' | 'jaimal' | 'saatPhere' | 'vidai';
  className?: string;
}

/**
 * Ceremony-specific royal Indian artwork for each of the 6 wedding chapters.
 */
export const CeremonyArtwork: React.FC<CeremonyArtworkProps> = ({
  ceremonyId,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  switch (ceremonyId) {
    case 'tilak':
      return (
        <div className={`flex items-center justify-center gap-4 ${className}`}>
          <GaneshaEmblem className="w-20 h-20 sm:w-24 sm:h-24" />
          {/* Tilak Thali & Kalash */}
          <svg viewBox="0 0 120 100" fill="none" className="w-24 h-20 sm:w-28 sm:h-24" aria-hidden="true">
            <ellipse cx="60" cy="70" rx="48" ry="16" fill="#EDE5D4" stroke="#9A8061" strokeWidth="1.5" />
            <ellipse cx="60" cy="69" rx="38" ry="11" stroke="#C8B99C" strokeWidth="1" strokeDasharray="3 2" />
            {/* Kumkum & Akshat bowls */}
            <circle cx="42" cy="66" r="8" fill="#D9C9C0" stroke="#9A8061" strokeWidth="1.2" />
            <circle cx="42" cy="65" r="4" fill="#9A8061" />
            <circle cx="78" cy="66" r="8" fill="#FAF7F1" stroke="#9A8061" strokeWidth="1.2" />
            {/* Sacred Kalash */}
            <path d="M52 58 C48 48, 52 38, 60 38 C68 38, 72 48, 68 58 Z" fill="#C8B99C" stroke="#9A8061" strokeWidth="1.3" />
            <path d="M54 38 L66 38" stroke="#46352C" strokeWidth="1.4" />
            <path d="M52 36 Q60 25 68 36" stroke="#A7A58B" strokeWidth="2" fill="none" />
          </svg>
        </div>
      );

    case 'barat':
      return (
        <div className={`flex items-center justify-center gap-3 ${className}`}>
          <DecoratedElephant facing="right" className="w-28 h-24 sm:w-36 sm:h-32" />
          {/* Dhol & Nagada + Royal Chhatra */}
          <svg viewBox="0 0 120 110" fill="none" className="w-24 h-22 sm:w-28 sm:h-24" aria-hidden="true">
            {/* Royal Chhatra (Umbrella) */}
            <line x1="60" y1="22" x2="60" y2="95" stroke="#9A8061" strokeWidth="1.8" />
            <path d="M22 36 C34 18, 86 18, 98 36 Z" fill="#D9C9C0" stroke="#9A8061" strokeWidth="1.4" />
            <path d="M26 36 L26 42 M42 36 L42 42 M60 36 L60 42 M78 36 L78 42 M94 36 L94 42" stroke="#9A8061" strokeWidth="1.2" />
            {/* Dhol */}
            <rect x="34" y="62" width="52" height="24" rx="5" fill="#EDE5D4" stroke="#46352C" strokeWidth="1.4" />
            <path d="M40 62 L48 86 L56 62 L64 86 L72 62 L80 86" stroke="#9A8061" strokeWidth="1.2" />
          </svg>
        </div>
      );

    case 'dwarPuja':
      return (
        <svg viewBox="0 0 180 110" fill="none" className={`w-40 h-24 sm:w-48 sm:h-28 ${className}`} aria-hidden="true">
          {/* Toran Arch */}
          <path d="M16 95 L16 30 Q90 8 164 30 L164 95" stroke="#9A8061" strokeWidth="1.8" />
          {/* Hanging Toran Garland */}
          <path d="M22 34 Q55 52 90 34 Q125 52 158 34" stroke="#A7A58B" strokeWidth="2.2" />
          {[36, 56, 74, 106, 124, 144].map((x) => (
            <circle key={x} cx={x} cy="43" r="4" fill="#D9C9C0" stroke="#9A8061" strokeWidth="0.9" />
          ))}
          {/* Two Glowing Diyas */}
          {[56, 124].map((dx) => (
            <g key={dx}>
              <path d={`M${dx - 12} 84 Q${dx} 94 ${dx + 12} 84 Z`} fill="#C8B99C" stroke="#9A8061" strokeWidth="1.2" />
              <motion.path
                d={`M${dx} 72 Q${dx - 4} 80 ${dx} 83 Q${dx + 4} 80 ${dx} 72 Z`}
                fill="#B89B74"
                animate={prefersReducedMotion ? undefined : { scaleY: [1, 1.15, 0.95, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: `${dx}px 82px` }}
              />
            </g>
          ))}
        </svg>
      );

    case 'jaimal':
      return (
        <svg viewBox="0 0 180 115" fill="none" className={`w-40 h-24 sm:w-48 sm:h-28 ${className}`} aria-hidden="true">
          {/* Floral Mandap Arch */}
          <path d="M22 104 L22 44 Q90 12 158 44 L158 104" stroke="#9A8061" strokeWidth="1.6" />
          <path d="M32 104 L32 48 Q90 22 148 48 L148 104" stroke="#C8B99C" strokeWidth="1.1" />
          {/* Two Interlocking Varmala Garlands */}
          <circle cx="74" cy="68" r="22" stroke="#D9C9C0" strokeWidth="5" />
          <circle cx="74" cy="68" r="22" stroke="#9A8061" strokeWidth="1" strokeDasharray="4 3" />
          <circle cx="106" cy="68" r="22" stroke="#A7A58B" strokeWidth="4.5" strokeOpacity="0.65" />
          <circle cx="106" cy="68" r="22" stroke="#9A8061" strokeWidth="1" strokeDasharray="4 3" />
        </svg>
      );

    case 'saatPhere':
      return (
        <svg viewBox="0 0 160 115" fill="none" className={`w-36 h-24 sm:w-44 sm:h-28 ${className}`} aria-hidden="true">
          {/* Havan Kund */}
          <polygon points="44,96 116,96 128,78 32,78" fill="#EDE5D4" stroke="#9A8061" strokeWidth="1.5" />
          <polygon points="54,104 106,104 114,96 46,96" fill="#C8B99C" stroke="#9A8061" strokeWidth="1.2" />
          {/* Sacred Agni Flames */}
          <motion.path
            d="M80 28 C64 48, 60 66, 70 78 L90 78 C100 66, 96 48, 80 28 Z"
            fill="#C8B99C"
            fillOpacity="0.65"
            stroke="#9A8061"
            strokeWidth="1.3"
            animate={prefersReducedMotion ? undefined : { scaleY: [1, 1.08, 0.96, 1], scaleX: [1, 0.96, 1.03, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '80px 78px' }}
          />
          <motion.path
            d="M80 42 C72 56, 70 68, 75 78 L85 78 C90 68, 88 56, 80 42 Z"
            fill="#B89B74"
            animate={prefersReducedMotion ? undefined : { scaleY: [1, 1.12, 0.94, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '80px 78px' }}
          />
          {/* Subtle rising embers */}
          {!prefersReducedMotion &&
            [68, 80, 92].map((ex, i) => (
              <motion.circle
                key={ex}
                cx={ex}
                cy="30"
                r="1.8"
                fill="#9A8061"
                animate={{ y: [0, -18], opacity: [0.8, 0] }}
                transition={{ duration: 2.4, delay: i * 0.6, repeat: Infinity, ease: 'easeOut' }}
              />
            ))}
        </svg>
      );

    case 'vidai':
      return (
        <svg viewBox="0 0 180 110" fill="none" className={`w-40 h-24 sm:w-48 sm:h-28 ${className}`} aria-hidden="true">
          {/* Traditional Doli (Palanquin) */}
          <line x1="18" y1="36" x2="162" y2="36" stroke="#9A8061" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M52 36 C60 18, 120 18, 128 36 Z" fill="#D9C9C0" stroke="#9A8061" strokeWidth="1.4" />
          <rect x="56" y="36" width="68" height="44" rx="4" fill="#FAF7F1" stroke="#9A8061" strokeWidth="1.5" />
          {/* Draped Doli Curtains */}
          <path d="M56 36 Q78 58 64 80" stroke="#BFA89C" strokeWidth="1.5" fill="none" />
          <path d="M124 36 Q102 58 116 80" stroke="#BFA89C" strokeWidth="1.5" fill="none" />
          {/* Floral Hangings */}
          {[42, 90, 138].map((fx) => (
            <circle key={fx} cx={fx} cy="40" r="3" fill="#D9C9C0" stroke="#9A8061" strokeWidth="0.9" />
          ))}
        </svg>
      );
  }
};
