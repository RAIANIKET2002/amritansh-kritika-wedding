import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PhotoAsset } from '../../config/mediaConfig';
import { useLanguage } from '../../context/LanguageContext';

interface PhotoSlotProps {
  asset: PhotoAsset;
  className?: string;
  caption?: string;
  priority?: boolean;
  frameStyle?: 'editorial' | 'arch';
  tone?: 'light' | 'dark';
  useBlurredBackdrop?: boolean;
  onImageClick?: (asset: PhotoAsset) => void;
}

const ASPECT_CLASS: Record<PhotoAsset['aspectRatio'], string> = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
};

/**
 * Royal editorial photograph slot with optional Mughal arch silhouette and
 * graceful parchment placeholder when photos are not yet supplied.
 */
export const PhotoSlot: React.FC<PhotoSlotProps> = ({
  asset,
  className = '',
  caption,
  priority = false,
  frameStyle = 'editorial',
  tone = 'light',
  useBlurredBackdrop = false,
  onImageClick,
}) => {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const isArch = frameStyle === 'arch';
  const isDark = tone === 'dark';

  return (
    <figure className={`group relative ${className}`}>
      <div
        className={`relative w-full overflow-hidden p-2 sm:p-2.5 shadow-[0_18px_42px_-16px_rgba(24,18,14,0.3)] ${
          isDark
            ? 'border border-[#D4B477]/65 bg-[#EFE2CC]/15'
            : 'border border-[#A77B42]/65 bg-[#EFE2CC]/75'
        } ${isArch ? 'rounded-t-[999px]' : ''} ${ASPECT_CLASS[asset.aspectRatio]}`}
      >
        {/* Inner antique hairline frame */}
        <div
          className={`relative w-full h-full overflow-hidden border ${
            isDark ? 'border-[#D4B477]/50 bg-[#F7F0E4]' : 'border-[#D4B477]/80 bg-[#F7F0E4]'
          } ${isArch ? 'rounded-t-[999px]' : ''}`}
        >
          {!hasError ? (
            <div
              className={`relative w-full h-full ${onImageClick ? 'cursor-zoom-in' : ''}`}
              onClick={() => {
                if (onImageClick) onImageClick(asset);
              }}
            >
              {useBlurredBackdrop && (
                <>
                  <img
                    src={asset.src}
                    alt=""
                    aria-hidden="true"
                    loading={priority ? 'eager' : 'lazy'}
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-60 pointer-events-none select-none"
                  />
                  <div
                    className="absolute inset-0 bg-[#231815]/20 pointer-events-none"
                    aria-hidden="true"
                  />
                </>
              )}
              <motion.img
                src={asset.src}
                alt={asset.alt}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                onLoad={() => setIsLoaded(true)}
                onError={() => setHasError(true)}
                className={`relative z-10 w-full h-full ${
                  useBlurredBackdrop ? 'object-contain' : 'object-cover'
                } transition-transform duration-700 ease-out ${
                  prefersReducedMotion ? '' : 'group-hover:scale-[1.03]'
                } ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                style={{ objectPosition: asset.objectPosition ?? 'center top' }}
              />
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-b from-[#FCF8F1] via-[#F7F0E4] to-[#EFE2CC]">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                className="w-10 h-10 mb-2.5 text-[#A77B42]/80"
                aria-hidden="true"
              >
                <circle cx="32" cy="32" r="26" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                <path
                  d="M32 16 C37 24, 44 28, 44 36 C44 43, 38 48, 32 48 C26 48, 20 43, 20 36 C20 28, 27 24, 32 16 Z"
                  fill="#D9A9A0"
                  fillOpacity="0.45"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <circle cx="32" cy="35" r="2.2" fill="currentColor" />
              </svg>
              <p
                className={`text-sm sm:text-base font-medium text-[#493226] ${
                  language === 'hi' ? 'font-devanagari' : 'font-display tracking-wide'
                }`}
              >
                {t(asset.placeholderLabel)}
              </p>
              <p className="mt-1.5 text-[10px] sm:text-[11px] font-mono text-[#6B5244]/80 break-all max-w-[90%]">
                {asset.placeholderHint}
              </p>
            </div>
          )}

          {!isArch && (
            <>
              <span className="pointer-events-none absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-[#A77B42]/70" />
              <span className="pointer-events-none absolute top-1.5 right-1.5 w-3 h-3 border-t border-r border-[#A77B42]/70" />
              <span className="pointer-events-none absolute bottom-1.5 left-1.5 w-3 h-3 border-b border-l border-[#A77B42]/70" />
              <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-[#A77B42]/70" />
            </>
          )}
        </div>
      </div>

      {caption && (
        <figcaption
          className={`mt-2.5 text-center text-xs sm:text-sm ${
            isDark ? 'text-[#EFE2CC]' : 'text-[#6B5244]'
          } ${language === 'hi' ? 'font-devanagari' : 'tracking-wide'}`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
