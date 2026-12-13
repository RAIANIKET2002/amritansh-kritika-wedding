import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { WEDDING_DATA } from '../../config/weddingData';
import { useLanguage } from '../../context/LanguageContext';
import { GaneshaEmblem } from '../artwork/GaneshaEmblem';
import { OrnamentalBorder } from '../artwork/OrnamentalBorder';
import { HangingFloralBranch } from '../artwork/HangingFloralBranch';
import { RoyalPalaceArch } from '../artwork/RoyalPalaceArch';
import { DecoratedElephant } from '../artwork/DecoratedElephant';
import { FloatingPetals } from '../artwork/FloatingPetals';
import { OrnamentalDivider } from '../common/OrnamentalDivider';

export const GrandHero: React.FC = () => {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const palaceY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const elephantsY = useTransform(scrollYProgress, [0, 1], [0, 35]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 px-4 sm:px-6 overflow-hidden paper-ivory border-b-4 border-[#A77B42]/45"
    >
      <OrnamentalBorder />
      <FloatingPetals count={7} />

      {/* Hanging Floral Canopy */}
      <HangingFloralBranch
        side="left"
        className="absolute top-12 left-0 w-36 sm:w-52 md:w-64 opacity-90"
      />
      <HangingFloralBranch
        side="right"
        className="absolute top-12 right-0 w-36 sm:w-52 md:w-64 opacity-90"
      />

      {/* Central Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85 }}
        >
          <GaneshaEmblem className="w-16 h-16 sm:w-20 sm:h-20 mx-auto" />
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-2 font-devanagari text-sm sm:text-base text-[#A77B42] tracking-wide font-medium"
        >
          {WEDDING_DATA.sanskrit.ganeshaInvocation}
        </motion.p>

        {/* Expressive Couple Names */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-5 sm:mt-6 flex flex-col items-center"
        >
          <h1
            className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-none gold-shimmer-text ${
              language === 'hi' ? 'font-devanagari py-2' : 'font-display'
            }`}
          >
            {t(WEDDING_DATA.hero.groomShort)}
          </h1>

          <span
            className={`my-2 sm:my-3 text-xl sm:text-2xl text-[#713B43] font-medium ${
              language === 'hi' ? 'font-devanagari' : 'font-display italic tracking-wider'
            }`}
          >
            {language === 'hi' ? WEDDING_DATA.sanskrit.sang : 'weds'}
          </span>

          <h2
            className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-none gold-shimmer-text ${
              language === 'hi' ? 'font-devanagari py-2' : 'font-display'
            }`}
          >
            {t(WEDDING_DATA.hero.brideShort)}
          </h2>
        </motion.div>

        <OrnamentalDivider className="my-4 sm:my-5" />

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35 }}
          className="space-y-1.5"
        >
          <p className="font-devanagari text-lg sm:text-xl text-[#183D32] font-semibold">
            {WEDDING_DATA.sanskrit.shubhVivah}
          </p>
          <p
            className={`text-lg sm:text-2xl text-[#493226] tracking-[0.14em] uppercase ${
              language === 'hi' ? 'font-devanagari tracking-normal' : 'font-display font-semibold'
            }`}
          >
            {t(WEDDING_DATA.hero.date)}
          </p>
          <p
            className={`text-xs sm:text-sm uppercase tracking-[0.22em] text-[#6B5244] ${
              language === 'hi' ? 'font-devanagari tracking-normal text-sm' : ''
            }`}
          >
            {t(WEDDING_DATA.hero.location)}
          </p>
        </motion.div>
      </div>

      {/* Illuminated Royal Palace, Royal Garden Foreground & Two Decorated Elephants */}
      <div className="relative z-10 w-full max-w-5xl mx-auto mt-6 sm:mt-8">
        <motion.div style={prefersReducedMotion ? undefined : { y: palaceY }}>
          <RoyalPalaceArch className="w-full max-w-4xl mx-auto h-auto" illuminated showGarden />
        </motion.div>

        <motion.div
          style={prefersReducedMotion ? undefined : { y: elephantsY }}
          className="-mt-16 sm:-mt-24 md:-mt-28 flex items-end justify-between px-2 sm:px-10 md:px-16"
        >
          <DecoratedElephant
            facing="right"
            className="w-28 h-24 sm:w-40 sm:h-36 md:w-48 md:h-44 drop-shadow-[0_10px_18px_rgba(48,35,31,0.16)]"
          />
          <DecoratedElephant
            facing="left"
            className="w-28 h-24 sm:w-40 sm:h-36 md:w-48 md:h-44 drop-shadow-[0_10px_18px_rgba(48,35,31,0.16)]"
          />
        </motion.div>
      </div>
    </section>
  );
};
