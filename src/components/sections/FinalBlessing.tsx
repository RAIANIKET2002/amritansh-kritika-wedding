import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DATA } from '../../config/weddingData';
import { useLanguage } from '../../context/LanguageContext';
import { RoyalPalaceArch } from '../artwork/RoyalPalaceArch';
import { HangingFloralBranch } from '../artwork/HangingFloralBranch';
import { OrnamentalDivider } from '../common/OrnamentalDivider';

export const FinalBlessing: React.FC = () => {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer
      id="final-blessing"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#30231F] to-[#183D32] overflow-hidden text-center"
    >
      <HangingFloralBranch
        side="left"
        className="absolute top-0 left-0 w-32 sm:w-44 opacity-55"
      />
      <HangingFloralBranch
        side="right"
        className="absolute top-0 right-0 w-32 sm:w-44 opacity-55"
      />

      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.9 }}
        className="relative z-10 max-w-3xl mx-auto"
      >
        <p className="font-devanagari text-sm sm:text-base text-[#D4B477]">
          {WEDDING_DATA.sanskrit.ganeshaInvocation}
        </p>

        <h2
          className={`mt-4 text-4xl sm:text-6xl font-semibold champagne-shimmer-text ${
            language === 'hi' ? 'font-devanagari py-2' : 'font-display'
          }`}
        >
          {t(WEDDING_DATA.finalBlessing.coupleNames)}
        </h2>

        <OrnamentalDivider className="my-5" variant="dark" />

        <p
          className={`text-lg sm:text-2xl text-[#F7F0E4] leading-relaxed ${
            language === 'hi' ? 'font-devanagari' : 'font-display italic'
          }`}
        >
          “{t(WEDDING_DATA.finalBlessing.blessing)}”
        </p>

        <p
          className={`mt-6 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#D4B477] ${
            language === 'hi' ? 'font-devanagari tracking-normal' : ''
          }`}
        >
          {t(WEDDING_DATA.finalBlessing.dateLocation)}
        </p>

        <div className="mt-12 opacity-90">
          <RoyalPalaceArch className="w-full max-w-xl mx-auto h-auto" illuminated />
        </div>
      </motion.div>
    </footer>
  );
};
