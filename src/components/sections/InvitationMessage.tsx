import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DATA } from '../../config/weddingData';
import { useLanguage } from '../../context/LanguageContext';
import { OrnamentalDivider } from '../common/OrnamentalDivider';
import { OrnamentalBorder } from '../artwork/OrnamentalBorder';

export const InvitationMessage: React.FC = () => {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const paragraphs = WEDDING_DATA.invitationLetter.paragraphs[language];

  return (
    <section
      id="invitation"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-midnight-royal overflow-hidden"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.85 }}
        className="relative max-w-3xl mx-auto parchment-letter border-2 border-[#D4B477]/80 p-8 sm:p-14 md:p-16 text-center"
      >
        <OrnamentalBorder />

        <div className="relative z-10 py-2">
          <p className="font-devanagari text-base sm:text-lg text-[#A77B42] font-medium">
            {WEDDING_DATA.sanskrit.nirvighnamShloka}
          </p>

          <OrnamentalDivider className="my-4" />

          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-semibold text-[#493226] ${
              language === 'hi' ? 'font-devanagari' : 'font-display'
            }`}
          >
            {t(WEDDING_DATA.invitationLetter.heading)}
          </h2>

          <div
            className={`mt-7 space-y-5 text-base sm:text-lg leading-relaxed text-[#493226] ${
              language === 'hi' ? 'font-devanagari' : 'font-display'
            }`}
          >
            <p className="italic text-[#713B43] font-medium">
              {t(WEDDING_DATA.invitationLetter.salutation)}
            </p>

            {paragraphs.map((para, idx) => (
              <p key={idx} className="leading-[1.82]">
                {para}
              </p>
            ))}
          </div>

          <OrnamentalDivider className="mt-8" />
        </div>
      </motion.div>
    </section>
  );
};
