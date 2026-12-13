import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface HangingFloralBranchProps {
  side: 'left' | 'right';
  className?: string;
}

/**
 * Delicate hanging floral branches with muted sage greenery and dusty-rose blossoms,
 * inspired by the printed wedding invitation card.
 */
export const HangingFloralBranch: React.FC<HangingFloralBranchProps> = ({
  side,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isRight = side === 'right';

  return (
    <motion.svg
      viewBox="0 0 220 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      style={{
        transform: isRight ? 'scaleX(-1)' : undefined,
        transformOrigin: 'top left',
      }}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              rotate: [0, isRight ? -1.4 : 1.4, 0],
            }
      }
      transition={{
        duration: 7,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      aria-hidden="true"
    >
      {/* Main graceful vine stem */}
      <path
        d="M0 10 C45 20, 75 55, 95 105 C110 142, 128 178, 158 210"
        stroke="#7F7E66"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M42 36 C28 72, 24 115, 34 162"
        stroke="#A7A58B"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M78 74 C112 72, 148 86, 178 112"
        stroke="#A7A58B"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Muted sage leaves */}
      {[
        { cx: 26, cy: 38, rot: -35 },
        { cx: 58, cy: 52, rot: 25 },
        { cx: 30, cy: 96, rot: -65 },
        { cx: 33, cy: 132, rot: 45 },
        { cx: 98, cy: 122, rot: -20 },
        { cx: 125, cy: 162, rot: 30 },
        { cx: 132, cy: 86, rot: 15 },
        { cx: 156, cy: 102, rot: 55 },
      ].map((leaf, i) => (
        <ellipse
          key={i}
          cx={leaf.cx}
          cy={leaf.cy}
          rx="11"
          ry="4.8"
          transform={`rotate(${leaf.rot} ${leaf.cx} ${leaf.cy})`}
          fill="#A7A58B"
          fillOpacity="0.48"
          stroke="#7F7E66"
          strokeWidth="0.8"
        />
      ))}

      {/* Dusty-rose & ivory blossoms */}
      {[
        { cx: 88, cy: 92, r: 12 },
        { cx: 155, cy: 208, r: 11 },
        { cx: 35, cy: 164, r: 10 },
        { cx: 176, cy: 112, r: 9 },
        { cx: 48, cy: 24, r: 10 },
      ].map((flower, idx) => (
        <g key={idx}>
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <ellipse
              key={angle}
              cx={flower.cx + Math.cos((angle * Math.PI) / 180) * (flower.r * 0.55)}
              cy={flower.cy + Math.sin((angle * Math.PI) / 180) * (flower.r * 0.55)}
              rx={flower.r * 0.52}
              ry={flower.r * 0.34}
              transform={`rotate(${angle} ${
                flower.cx + Math.cos((angle * Math.PI) / 180) * (flower.r * 0.55)
              } ${flower.cy + Math.sin((angle * Math.PI) / 180) * (flower.r * 0.55)})`}
              fill="#D9C9C0"
              stroke="#9A8061"
              strokeWidth="0.7"
            />
          ))}
          <circle cx={flower.cx} cy={flower.cy} r={flower.r * 0.25} fill="#9A8061" />
        </g>
      ))}
    </motion.svg>
  );
};
