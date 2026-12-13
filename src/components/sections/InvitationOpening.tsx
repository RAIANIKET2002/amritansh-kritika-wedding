import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DATA } from '../../config/weddingData';
import { useLanguage } from '../../context/LanguageContext';
import { GaneshaEmblem } from '../artwork/GaneshaEmblem';
import { OrnamentalBorder } from '../artwork/OrnamentalBorder';
import { HangingFloralBranch } from '../artwork/HangingFloralBranch';
import { FloatingPetals } from '../artwork/FloatingPetals';

interface InvitationOpeningProps {
  onOpen: () => void;
}

export const InvitationOpening: React.FC<InvitationOpeningProps> = ({ onOpen }) => {
  const { language, toggleLanguage, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(
      () => {
        onOpen();
      },
      prefersReducedMotion ? 220 : 1100
    );
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-royal-emerald px-4 py-8 overflow-hidden"
      initial={{ opacity: 1 }}
      animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, delay: isOpening && !prefersReducedMotion ? 0.55 : 0 }}
    >
      <OrnamentalBorder animate={!prefersReducedMotion} />
      <FloatingPetals count={5} />

      <HangingFloralBranch
        side="left"
        className="absolute top-0 left-0 w-32 sm:w-44 md:w-52 opacity-85"
      />
      <HangingFloralBranch
        side="right"
        className="absolute top-0 right-0 w-32 sm:w-44 md:w-52 opacity-85"
      />

      {/* Language toggle */}
      <div className="absolute top-6 right-6 sm:top-8 sm:right-8 z-20">
        <button
          type="button"
          onClick={toggleLanguage}
          className="px-3 py-1 text-xs font-medium border border-[#D4B477]/65 bg-[#183D32]/85 text-[#F7F0E4] hover:bg-[#244B3C] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B477]"
        >
          {language === 'en' ? 'हिन्दी' : 'English'}
        </button>
      </div>

      {/* Central Royal Composition */}
      <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="p-2.5 rounded-full bg-[#F7F0E4]/95 border border-[#D4B477] shadow-[0_0_30px_rgba(212,180,119,0.28)]"
        >
          <GaneshaEmblem className="w-16 h-16 sm:w-20 sm:h-20 mx-auto" animateDraw={!prefersReducedMotion} />
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-3 font-devanagari text-xs sm:text-sm tracking-wider text-[#D4B477]"
        >
          {WEDDING_DATA.sanskrit.ganeshaInvocation}
        </motion.p>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className={`mt-1.5 text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#EFE2CC]/85 ${
            language === 'hi' ? 'font-devanagari tracking-normal text-sm' : ''
          }`}
        >
          {t(WEDDING_DATA.opening.subtitle)}
        </motion.p>

        {/* Royal Ivory & Champagne Gold Envelope */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.6 }}
          className="relative mt-6 w-full max-w-[340px] sm:max-w-[380px]"
        >
          <div className="relative parchment-letter border border-[#D4B477]/80 pt-10 pb-9 px-6">
            <motion.div
              className="absolute inset-x-0 top-0 h-20 origin-top border-b border-[#A77B42]/40 bg-gradient-to-b from-[#EFE2CC] to-[#F7F0E4]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              }}
              animate={
                isOpening && !prefersReducedMotion
                  ? { rotateX: 165, opacity: 0.25 }
                  : { rotateX: 0, opacity: 1 }
              }
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            />

            <motion.div
              className="relative z-10 mx-auto -mt-2 mb-5 w-14 h-14 rounded-full wax-seal-shimmer flex items-center justify-center border border-[#F7F0E4]/65"
              animate={
                isOpening && !prefersReducedMotion
                  ? { scale: 0.85, opacity: 0, y: -12 }
                  : { scale: [1, 1.03, 1] }
              }
              transition={
                isOpening
                  ? { duration: 0.4 }
                  : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              <span className="font-display text-sm font-semibold tracking-wider text-[#F7F0E4]">
                {WEDDING_DATA.monogram}
              </span>
            </motion.div>

            <h1
              className={`text-2xl sm:text-3xl font-semibold text-[#493226] ${
                language === 'hi' ? 'font-devanagari' : 'font-display'
              }`}
            >
              {t(WEDDING_DATA.opening.coupleLine)}
            </h1>

            <p
              className={`mt-2.5 text-sm sm:text-base text-[#6B5244] ${
                language === 'hi' ? 'font-devanagari' : 'font-display italic'
              }`}
            >
              {t(WEDDING_DATA.opening.cordiallyInvited)}
            </p>

            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#A77B42] font-medium">
              {t(WEDDING_DATA.hero.date)}
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleOpen}
                disabled={isOpening}
                className={`group relative inline-flex items-center justify-center px-7 py-3 bg-[#183D32] text-[#F7F0E4] border border-[#D4B477] text-xs sm:text-sm uppercase tracking-[0.22em] hover:bg-[#244B3C] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B477] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F0E4] ${
                  language === 'hi' ? 'font-devanagari tracking-normal text-sm' : ''
                }`}
              >
                <span>{t(WEDDING_DATA.opening.openButton)}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
