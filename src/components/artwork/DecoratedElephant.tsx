import React from 'react';

interface DecoratedElephantProps {
  facing?: 'left' | 'right';
  className?: string;
}

/**
 * Traditional Indian miniature-style decorated royal elephant with ornate howdah,
 * embroidered caparison (jhul), bells, and raised auspicious trunk.
 */
export const DecoratedElephant: React.FC<DecoratedElephantProps> = ({
  facing = 'right',
  className = 'w-44 h-44',
}) => {
  return (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: facing === 'left' ? 'scaleX(-1)' : undefined }}
      aria-label="Decorated Royal Elephant with Howdah"
      role="img"
    >
      {/* Ground lotus pedestal shadow */}
      <ellipse cx="105" cy="182" rx="68" ry="6" fill="#C8B99C" fillOpacity="0.35" />

      {/* Back legs */}
      <path
        d="M58 132 L54 176 L68 176 L72 136"
        fill="#D9C9C0"
        stroke="#46352C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M118 134 L115 176 L129 176 L133 136"
        fill="#D9C9C0"
        stroke="#46352C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Elephant Body */}
      <path
        d="M44 128 C38 100, 56 78, 92 78 C124 78, 148 84, 158 100 C166 112, 164 134, 152 138 L146 176 L132 176 L134 138 L78 138 L74 176 L60 176 L62 136 C50 135, 45 132, 44 128 Z"
        fill="#EDE5D4"
        stroke="#46352C"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Tail */}
      <path d="M44 114 Q32 128 36 144" stroke="#46352C" strokeWidth="1.4" strokeLinecap="round" />

      {/* Raised Auspicious Trunk */}
      <path
        d="M158 102 C176 98, 192 84, 194 66 C195 54, 187 48, 182 54 C178 59, 183 65, 186 62"
        stroke="#46352C"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M158 102 C176 98, 192 84, 194 66 C195 54, 187 48, 182 54 C178 59, 183 65, 186 62"
        stroke="#EDE5D4"
        strokeWidth="3.8"
        strokeLinecap="round"
      />

      {/* Ivory Tusk */}
      <path
        d="M154 115 Q168 118 174 109"
        stroke="#9A8061"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Ornate Headpiece & Ear */}
      <path
        d="M126 94 C116 90, 112 108, 122 118 C132 124, 140 112, 134 98 Z"
        fill="#D9C9C0"
        stroke="#9A8061"
        strokeWidth="1.3"
      />
      <path
        d="M138 82 Q150 76 156 88 Q146 92 138 82 Z"
        fill="#C8B99C"
        stroke="#9A8061"
        strokeWidth="1.2"
      />
      <circle cx="148" cy="95" r="2" fill="#46352C" />

      {/* Decorative Caparison (Jhul / Royal Saddle Cloth) */}
      <path
        d="M60 88 C82 82, 112 82, 132 88 L136 128 C110 136, 82 136, 56 128 Z"
        fill="#D9C9C0"
        stroke="#9A8061"
        strokeWidth="1.5"
      />
      <path
        d="M64 94 C84 89, 108 89, 128 94 L130 122 C108 128, 84 128, 62 122 Z"
        fill="#F5F0E5"
        fillOpacity="0.65"
        stroke="#9A8061"
        strokeWidth="1"
        strokeDasharray="3 2"
      />
      {/* Ornamental Lotus in Caparison */}
      <circle cx="96" cy="108" r="8" fill="#C8B99C" fillOpacity="0.45" stroke="#9A8061" strokeWidth="1" />
      <circle cx="96" cy="108" r="3" fill="#9A8061" />

      {/* Hanging Gold Bells along Jhul */}
      {[64, 77, 90, 103, 116, 129].map((bx) => (
        <circle key={bx} cx={bx} cy="131" r="2.2" fill="#9A8061" />
      ))}

      {/* Royal Howdah (Canopy Seat) */}
      <rect
        x="72"
        y="52"
        width="48"
        height="28"
        rx="3"
        fill="#FAF7F1"
        stroke="#9A8061"
        strokeWidth="1.5"
      />
      {/* Howdah Pillars */}
      <line x1="76" y1="30" x2="76" y2="52" stroke="#9A8061" strokeWidth="1.8" />
      <line x1="116" y1="30" x2="116" y2="52" stroke="#9A8061" strokeWidth="1.8" />
      {/* Howdah Dome */}
      <path
        d="M68 32 C74 16, 86 12, 96 10 C106 12, 118 16, 124 32 Z"
        fill="#C8B99C"
        fillOpacity="0.55"
        stroke="#9A8061"
        strokeWidth="1.5"
      />
      {/* Kalash Finial on Howdah */}
      <line x1="96" y1="3" x2="96" y2="10" stroke="#9A8061" strokeWidth="1.4" />
      <circle cx="96" cy="4" r="2.2" fill="#9A8061" />

      {/* Ankle Ornaments */}
      <line x1="60" y1="168" x2="74" y2="168" stroke="#9A8061" strokeWidth="2" />
      <line x1="132" y1="168" x2="146" y2="168" stroke="#9A8061" strokeWidth="2" />
    </svg>
  );
};
