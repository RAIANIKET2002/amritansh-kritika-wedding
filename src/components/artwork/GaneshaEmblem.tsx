import React from 'react';
import { motion } from 'framer-motion';

interface GaneshaEmblemProps {
  className?: string;
  animateDraw?: boolean;
}

/**
 * Refined traditional Lord Ganesha emblem in antique gold and heritage brown linework.
 */
export const GaneshaEmblem: React.FC<GaneshaEmblemProps> = ({
  className = 'w-20 h-20',
  animateDraw = false,
}) => {
  const pathProps = animateDraw
    ? {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
        transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] as const },
      }
    : {};

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Lord Ganesha Sacred Emblem"
      role="img"
    >
      {/* Outer Ornamental Halo */}
      <motion.circle
        cx="60"
        cy="60"
        r="54"
        stroke="#9A8061"
        strokeWidth="1"
        strokeDasharray="3 3"
        {...pathProps}
      />
      <motion.circle
        cx="60"
        cy="60"
        r="49"
        stroke="#C8B99C"
        strokeWidth="0.9"
        {...pathProps}
      />

      {/* Crown (Mukut) */}
      <motion.path
        d="M46 34 C48 24, 54 18, 60 15 C66 18, 72 24, 74 34 Z"
        stroke="#9A8061"
        strokeWidth="1.6"
        fill="rgba(200, 185, 156, 0.2)"
        strokeLinejoin="round"
        {...pathProps}
      />
      <motion.path
        d="M52 27 L60 22 L68 27"
        stroke="#9A8061"
        strokeWidth="1.3"
        strokeLinecap="round"
        {...pathProps}
      />
      <circle cx="60" cy="13" r="2.2" fill="#9A8061" />

      {/* Ears */}
      <motion.path
        d="M43 40 C30 36, 24 46, 28 57 C31 64, 38 66, 44 62"
        stroke="#9A8061"
        strokeWidth="1.6"
        fill="rgba(217, 201, 192, 0.25)"
        strokeLinecap="round"
        {...pathProps}
      />
      <motion.path
        d="M77 40 C90 36, 96 46, 92 57 C89 64, 82 66, 76 62"
        stroke="#9A8061"
        strokeWidth="1.6"
        fill="rgba(217, 201, 192, 0.25)"
        strokeLinecap="round"
        {...pathProps}
      />

      {/* Forehead & Tilak */}
      <motion.path
        d="M44 37 C44 33, 76 33, 76 37 C78 48, 74 60, 66 64"
        stroke="#46352C"
        strokeWidth="1.5"
        strokeLinecap="round"
        {...pathProps}
      />
      <motion.path
        d="M44 37 C42 48, 46 58, 53 63"
        stroke="#46352C"
        strokeWidth="1.5"
        strokeLinecap="round"
        {...pathProps}
      />
      {/* Sacred Tilak */}
      <path d="M56 38 Q60 44 64 38" stroke="#9A8061" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="60" cy="40" r="1.4" fill="#9A8061" />

      {/* Eyes */}
      <path d="M49 47 Q52.5 45 56 47" stroke="#46352C" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M64 47 Q67.5 45 71 47" stroke="#46352C" strokeWidth="1.4" strokeLinecap="round" />

      {/* Curved Trunk (leftward auspicious curve) */}
      <motion.path
        d="M57 52 C57 62, 56 72, 50 78 C45 83, 39 81, 39 76 C39 72, 43 71, 45 73"
        stroke="#46352C"
        strokeWidth="1.8"
        strokeLinecap="round"
        {...pathProps}
      />
      <motion.path
        d="M64 52 C64 64, 62 76, 54 83 C47 89, 36 86, 35 78"
        stroke="#9A8061"
        strokeWidth="1.5"
        strokeLinecap="round"
        {...pathProps}
      />

      {/* Lotus Base */}
      <motion.path
        d="M36 93 Q48 87 60 93 Q72 87 84 93"
        stroke="#9A8061"
        strokeWidth="1.4"
        strokeLinecap="round"
        {...pathProps}
      />
      <motion.path
        d="M42 97 Q60 103 78 97"
        stroke="#C8B99C"
        strokeWidth="1.3"
        strokeLinecap="round"
        {...pathProps}
      />
    </svg>
  );
};
