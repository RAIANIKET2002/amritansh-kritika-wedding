import React from 'react';

interface RoyalPalaceArchProps {
  className?: string;
  illuminated?: boolean;
  showGarden?: boolean;
}

/**
 * Layered traditional Indian royal palace silhouette with domes, chhatris,
 * illuminated Mughal arches, and optional royal garden foreground.
 */
export const RoyalPalaceArch: React.FC<RoyalPalaceArchProps> = ({
  className = '',
  illuminated = true,
  showGarden = false,
}) => {
  return (
    <svg
      viewBox="0 0 900 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="palaceGlow" cx="50%" cy="62%" r="50%">
          <stop offset="0%" stopColor="#D4B477" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#E8D2C9" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#F7F0E4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="archWarmLight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D4B477" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F7F0E4" stopOpacity="0.92" />
        </linearGradient>
      </defs>

      {illuminated && <ellipse cx="450" cy="210" rx="340" ry="130" fill="url(#palaceGlow)" />}

      {/* Distant soft palace wings */}
      <g opacity="0.6">
        <path
          d="M120 295 L120 185 L220 185 L220 295"
          fill="#EFE2CC"
          stroke="#A77B42"
          strokeWidth="1.2"
        />
        <path
          d="M135 185 C148 148, 162 138, 170 132 C178 138, 192 148, 205 185 Z"
          fill="#D9A9A0"
          fillOpacity="0.55"
          stroke="#A77B42"
          strokeWidth="1.1"
        />
        <line x1="170" y1="118" x2="170" y2="132" stroke="#A77B42" strokeWidth="1.2" />

        <path
          d="M680 295 L680 185 L780 185 L780 295"
          fill="#EFE2CC"
          stroke="#A77B42"
          strokeWidth="1.2"
        />
        <path
          d="M695 185 C708 148, 722 138, 730 132 C738 138, 752 148, 765 185 Z"
          fill="#D9A9A0"
          fillOpacity="0.55"
          stroke="#A77B42"
          strokeWidth="1.1"
        />
        <line x1="730" y1="118" x2="730" y2="132" stroke="#A77B42" strokeWidth="1.2" />
      </g>

      {/* Main Central Palace Structure */}
      <path
        d="M235 295 L235 150 L285 150 L285 115 L615 115 L615 150 L665 150 L665 295 Z"
        fill="#F7F0E4"
        fillOpacity="0.88"
        stroke="#A77B42"
        strokeWidth="1.5"
      />

      {/* Central Grand Dome */}
      <path
        d="M376 115 C392 56, 428 36, 450 24 C472 36, 508 56, 524 115 Z"
        fill="#EFE2CC"
        stroke="#A77B42"
        strokeWidth="1.6"
      />
      <path
        d="M404 115 C415 72, 436 52, 450 42 C464 52, 485 72, 496 115"
        stroke="#D4B477"
        strokeWidth="1"
        fill="none"
      />
      <line x1="450" y1="8" x2="450" y2="24" stroke="#A77B42" strokeWidth="1.8" />
      <circle cx="450" cy="8" r="3.2" fill="#D4B477" stroke="#A77B42" strokeWidth="1" />

      {/* Flanking Chhatris (Pavilions) */}
      {[315, 585].map((cx) => (
        <g key={cx}>
          <rect
            x={cx - 26}
            y="88"
            width="52"
            height="27"
            fill="#F7F0E4"
            stroke="#A77B42"
            strokeWidth="1.2"
          />
          <path
            d={`M${cx - 31} 88 C${cx - 22} 62, ${cx - 8} 56, ${cx} 48 C${cx + 8} 56, ${cx + 22} 62, ${cx + 31} 88 Z`}
            fill="#D9A9A0"
            fillOpacity="0.65"
            stroke="#A77B42"
            strokeWidth="1.2"
          />
          <line x1={cx} y1="38" x2={cx} y2="48" stroke="#A77B42" strokeWidth="1.2" />
        </g>
      ))}

      {/* Central Illuminated Cusped Mughal Entrance Arch */}
      <path
        d="M388 295 L388 202 Q388 170 420 158 Q450 138 480 158 Q512 170 512 202 L512 295"
        fill={illuminated ? 'url(#archWarmLight)' : '#F7F0E4'}
        stroke="#A77B42"
        strokeWidth="1.8"
      />
      {/* Glowing Diya / Chandelier inside central entrance */}
      {illuminated && (
        <g>
          <line x1="450" y1="150" x2="450" y2="182" stroke="#A77B42" strokeWidth="1.1" />
          <circle cx="450" cy="186" r="5" fill="#D4B477" />
          <circle cx="450" cy="186" r="11" fill="#D4B477" fillOpacity="0.28" />
        </g>
      )}

      {/* Side Illuminated Arches */}
      <path
        d="M272 295 L272 212 Q272 186 314 174 Q356 186 356 212 L356 295"
        fill={illuminated ? 'url(#archWarmLight)' : '#F7F0E4'}
        stroke="#D4B477"
        strokeWidth="1.4"
      />
      <path
        d="M544 295 L544 212 Q544 186 586 174 Q628 186 628 212 L628 295"
        fill={illuminated ? 'url(#archWarmLight)' : '#F7F0E4'}
        stroke="#D4B477"
        strokeWidth="1.4"
      />

      {/* Royal Garden Foreground (Cypresses, Rose Hedges & Balustrade) */}
      {showGarden && (
        <g>
          {/* Symmetrical Royal Cypresses */}
          {[75, 110, 790, 825].map((tx, i) => (
            <path
              key={i}
              d={`M${tx} 225 C${tx - 12} 252, ${tx - 14} 280, ${tx - 8} 296 L${tx + 8} 296 C${tx + 14} 280, ${tx + 12} 252, ${tx} 225 Z`}
              fill="#244B3C"
              fillOpacity="0.82"
              stroke="#183D32"
              strokeWidth="1"
            />
          ))}
          {/* Low Rose Garden Hedges */}
          <path
            d="M40 296 Q140 278 245 296 M655 296 Q760 278 860 296"
            fill="#244B3C"
            fillOpacity="0.45"
            stroke="#183D32"
            strokeWidth="1"
          />
          {[90, 145, 195, 705, 755, 810].map((rx, idx) => (
            <circle
              key={idx}
              cx={rx}
              cy="288"
              r="3.8"
              fill="#D9A9A0"
              stroke="#713B43"
              strokeWidth="0.7"
            />
          ))}
        </g>
      )}

      {/* Palace Terrace Platform */}
      <line x1="40" y1="296" x2="860" y2="296" stroke="#A77B42" strokeWidth="1.6" />
      <line x1="90" y1="305" x2="810" y2="305" stroke="#D4B477" strokeWidth="1.1" />
    </svg>
  );
};
