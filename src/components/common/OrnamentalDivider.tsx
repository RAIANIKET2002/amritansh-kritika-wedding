import React from 'react';

interface OrnamentalDividerProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({
  className = '',
  variant = 'light',
}) => {
  const isDark = variant === 'dark';
  const lineGradientLeft = isDark
    ? 'from-transparent to-[#D4B477]/75'
    : 'from-transparent to-[#A77B42]/70';
  const lineGradientRight = isDark
    ? 'from-transparent to-[#D4B477]/75'
    : 'from-transparent to-[#A77B42]/70';
  const accentColor = isDark ? '#D4B477' : '#A77B42';
  const petalFill = isDark ? '#E8D2C9' : '#D9A9A0';

  return (
    <div className={`flex items-center justify-center gap-3 py-2 ${className}`} aria-hidden="true">
      <div className={`h-px w-14 sm:w-24 bg-gradient-to-r ${lineGradientLeft}`} />
      <svg viewBox="0 0 40 20" fill="none" className="w-9 h-4">
        <path
          d="M20 2 C23 6, 29 8, 36 10 C29 12, 23 14, 20 18 C17 14, 11 12, 4 10 C11 8, 17 6, 20 2 Z"
          fill={petalFill}
          fillOpacity="0.6"
          stroke={accentColor}
          strokeWidth="1.1"
        />
        <circle cx="20" cy="10" r="2.2" fill={accentColor} />
      </svg>
      <div className={`h-px w-14 sm:w-24 bg-gradient-to-l ${lineGradientRight}`} />
    </div>
  );
};
