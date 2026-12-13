import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface FloatingPetalsProps {
  count?: number;
  className?: string;
}

const PETAL_PRESETS = [
  { left: '8%', delay: 0, duration: 14, size: 10, color: '#D9C9C0' },
  { left: '20%', delay: 2.5, duration: 17, size: 8, color: '#C8B99C' },
  { left: '34%', delay: 5, duration: 15, size: 11, color: '#D9C9C0' },
  { left: '49%', delay: 1.2, duration: 16, size: 9, color: '#EDE5D4' },
  { left: '64%', delay: 4.1, duration: 18, size: 10, color: '#D9C9C0' },
  { left: '78%', delay: 0.8, duration: 15, size: 8, color: '#C8B99C' },
  { left: '91%', delay: 3.4, duration: 16, size: 11, color: '#D9C9C0' },
];

/**
 * Subtle GPU-accelerated floating rose/ivory petals. Disabled automatically under prefers-reduced-motion.
 */
export const FloatingPetals: React.FC<FloatingPetalsProps> = ({
  count = 6,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  const petals = PETAL_PRESETS.slice(0, count);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {petals.map((petal, idx) => (
        <motion.div
          key={idx}
          className="absolute -top-6 rounded-full opacity-55"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.4,
            backgroundColor: petal.color,
            borderRadius: '60% 40% 70% 30% / 50% 60% 40% 50%',
            willChange: 'transform, opacity',
          }}
          initial={{ y: -20, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ['0vh', '95vh'],
            x: [0, idx % 2 === 0 ? 28 : -28, 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.55, 0.45, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
};
