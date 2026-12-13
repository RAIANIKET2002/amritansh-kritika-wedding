import React from 'react';
import { motion } from 'framer-motion';

interface OrnamentalBorderProps {
  className?: string;
  animate?: boolean;
}

/**
 * Symmetrical Mughal/Rajasthani archival double border with delicate corner lotus flourishes.
 */
export const OrnamentalBorder: React.FC<OrnamentalBorderProps> = ({
  className = '',
  animate = false,
}) => {
  const CornerFlourish = ({ flipX = false, flipY = false }: { flipX?: boolean; flipY?: boolean }) => {
    const transform = `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`;
    return (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        className="w-12 h-12 sm:w-16 sm:h-16 pointer-events-none"
        style={{ transform }}
        aria-hidden="true"
      >
        <motion.path
          d="M4 72 L4 14 Q4 4 14 4 L72 4"
          stroke="#9A8061"
          strokeWidth="1.5"
          initial={animate ? { pathLength: 0, opacity: 0 } : undefined}
          animate={animate ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M11 66 L11 19 Q11 11 19 11 L66 11"
          stroke="#C8B99C"
          strokeWidth="1"
          initial={animate ? { pathLength: 0, opacity: 0 } : undefined}
          animate={animate ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Corner floral motif */}
        <path
          d="M18 18 C22 14, 30 16, 30 22 C24 22, 22 26, 18 18 Z"
          fill="#D9C9C0"
          stroke="#9A8061"
          strokeWidth="0.9"
        />
        <path
          d="M18 18 C14 22, 16 30, 22 30 C22 24, 26 22, 18 18 Z"
          fill="#A7A58B"
          fillOpacity="0.45"
          stroke="#9A8061"
          strokeWidth="0.9"
        />
        <circle cx="18" cy="18" r="2.2" fill="#9A8061" />
      </svg>
    );
  };

  return (
    <div className={`pointer-events-none absolute inset-3 sm:inset-5 ${className}`} aria-hidden="true">
      {/* Outer hairline */}
      <div className="absolute inset-0 border border-[#9A8061]/35" />
      {/* Inner hairline */}
      <div className="absolute inset-2 border border-[#C8B99C]/50" />

      {/* Four symmetrical corners */}
      <div className="absolute -top-1 -left-1">
        <CornerFlourish />
      </div>
      <div className="absolute -top-1 -right-1">
        <CornerFlourish flipX />
      </div>
      <div className="absolute -bottom-1 -left-1">
        <CornerFlourish flipY />
      </div>
      <div className="absolute -bottom-1 -right-1">
        <CornerFlourish flipX flipY />
      </div>
    </div>
  );
};
