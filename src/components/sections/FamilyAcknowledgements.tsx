import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DATA } from '../../config/weddingData';
import { useLanguage } from '../../context/LanguageContext';
import { OrnamentalDivider } from '../common/OrnamentalDivider';

export const FamilyAcknowledgements: React.FC = () => {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="blessings"
      className="py-24 sm:py-32 px-4 sm:px-6 bg-[#244B3C] border-b border-[#D4B477]/35"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className={`text-3xl sm:text-5xl font-semibold text-[#F7F0E4] ${
            language === 'hi' ? 'font-devanagari' : 'font-display'
          }`}
        >
          {t(WEDDING_DATA.acknowledgements.sectionTitle)}
        </h2>
        <OrnamentalDivider className="my-4" variant="dark" />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {WEDDING_DATA.acknowledgements.groups.map((group, idx) => (
            <motion.div
              key={idx}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="relative border border-[#D4B477]/55 bg-[#183D32]/75 p-7 sm:p-9"
            >
              <div className="pointer-events-none absolute inset-2 border border-[#D4B477]/25" />

              <h3
                className={`text-xs uppercase tracking-[0.22em] text-[#D4B477] font-semibold ${
                  language === 'hi' ? 'font-devanagari tracking-normal text-sm' : ''
                }`}
              >
                {t(group.heading)}
              </h3>

              <div className="mt-4 space-y-3.5">
                {group.members.map((member, mIdx) => (
                  <div key={mIdx}>
                    <p
                      className={`text-lg sm:text-xl font-medium text-[#F7F0E4] ${
                        language === 'hi' ? 'font-devanagari' : 'font-display'
                      }`}
                    >
                      {t(member.name)}
                    </p>
                    {'title' in member && member.title && (
                      <p
                        className={`text-xs sm:text-sm text-[#EFE2CC]/80 ${
                          language === 'hi' ? 'font-devanagari' : ''
                        }`}
                      >
                        {t(member.title)}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
