import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { CeremonyItem, WEDDING_DATA } from '../../config/weddingData';
import { MEDIA_ASSETS } from '../../config/mediaConfig';
import { useLanguage } from '../../context/LanguageContext';
import { CeremonyArtwork } from '../artwork/CeremonyArtwork';
import { FloatingPetals } from '../artwork/FloatingPetals';
import { PhotoSlot } from '../common/PhotoSlot';
import { OrnamentalDivider } from '../common/OrnamentalDivider';

interface ChapterTheme {
  sectionBg: string;
  isDark: boolean;
  eyebrowClass: string;
  titleClass: string;
  subtitleClass: string;
  bodyClass: string;
  metaClass: string;
  iconClass: string;
  borderClass: string;
  showPetals?: boolean;
}

const CHAPTER_THEMES: Record<CeremonyItem['id'], ChapterTheme> = {
  tilak: {
    sectionBg: 'bg-gradient-to-b from-[#EFE2CC] via-[#F7F0E4] to-[#EFE2CC]/85',
    isDark: false,
    eyebrowClass: 'text-[#A77B42]',
    titleClass: 'text-[#493226]',
    subtitleClass: 'text-[#713B43]',
    bodyClass: 'text-[#493226]/90',
    metaClass: 'text-[#6B5244]',
    iconClass: 'text-[#A77B42]',
    borderClass: 'border-[#A77B42]/40',
  },
  barat: {
    sectionBg: 'bg-royal-emerald',
    isDark: true,
    eyebrowClass: 'text-[#D4B477]',
    titleClass: 'text-[#F7F0E4]',
    subtitleClass: 'text-[#D4B477]',
    bodyClass: 'text-[#EFE2CC]/90',
    metaClass: 'text-[#EFE2CC]/85',
    iconClass: 'text-[#D4B477]',
    borderClass: 'border-[#D4B477]/40',
  },
  dwarPuja: {
    sectionBg: 'paper-ivory',
    isDark: false,
    eyebrowClass: 'text-[#A77B42]',
    titleClass: 'text-[#493226]',
    subtitleClass: 'text-[#183D32]',
    bodyClass: 'text-[#493226]/90',
    metaClass: 'text-[#6B5244]',
    iconClass: 'text-[#A77B42]',
    borderClass: 'border-[#A77B42]/35',
  },
  jaimal: {
    sectionBg: 'bg-burgundy-royal',
    isDark: true,
    eyebrowClass: 'text-[#D9A9A0]',
    titleClass: 'text-[#F7F0E4]',
    subtitleClass: 'text-[#E8D2C9]',
    bodyClass: 'text-[#F7F0E4]/90',
    metaClass: 'text-[#E8D2C9]/90',
    iconClass: 'text-[#D4B477]',
    borderClass: 'border-[#D9A9A0]/40',
    showPetals: true,
  },
  saatPhere: {
    sectionBg: 'bg-midnight-royal',
    isDark: true,
    eyebrowClass: 'text-[#D4B477]',
    titleClass: 'text-[#F7F0E4]',
    subtitleClass: 'text-[#D4B477]',
    bodyClass: 'text-[#EFE2CC]/90',
    metaClass: 'text-[#EFE2CC]/85',
    iconClass: 'text-[#D4B477]',
    borderClass: 'border-[#D4B477]/45',
  },
  vidai: {
    sectionBg: 'bg-gradient-to-b from-[#E8D2C9]/85 via-[#F7F0E4] to-[#EFE2CC]',
    isDark: false,
    eyebrowClass: 'text-[#713B43]',
    titleClass: 'text-[#493226]',
    subtitleClass: 'text-[#713B43]',
    bodyClass: 'text-[#493226]/90',
    metaClass: 'text-[#6B5244]',
    iconClass: 'text-[#A77B42]',
    borderClass: 'border-[#D9A9A0]/60',
    showPetals: true,
  },
};

export const WeddingCelebrations: React.FC = () => {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeCeremonyId, setActiveCeremonyId] = useState<string>('ceremony-tilak');

  useEffect(() => {
    const onScroll = () => {
      const focalY = window.innerHeight * 0.45;
      for (const c of WEDDING_DATA.celebrations.ceremonies) {
        const el = document.getElementById(c.sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focalY && rect.bottom >= focalY) {
          setActiveCeremonyId(c.sectionId);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToChapter = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="celebrations" className="relative">
      {/* Section Header + Interactive Royal Ceremony Timeline */}
      <div className="py-16 sm:py-20 px-4 sm:px-6 paper-ivory border-b border-[#A77B42]/30 text-center">
        <div className="max-w-4xl mx-auto">
          <h2
            className={`text-3xl sm:text-5xl font-semibold text-[#493226] ${
              language === 'hi' ? 'font-devanagari' : 'font-display'
            }`}
          >
            {t(WEDDING_DATA.celebrations.sectionTitle)}
          </h2>
          <OrnamentalDivider className="my-3" />
          <p
            className={`text-sm sm:text-base text-[#6B5244] max-w-2xl mx-auto ${
              language === 'hi' ? 'font-devanagari' : ''
            }`}
          >
            {t(WEDDING_DATA.celebrations.sectionSubtitle)}
          </p>

          {/* Interactive Ceremony Chapter Timeline */}
          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
            role="navigation"
            aria-label="Ceremony Chapters Timeline"
          >
            {WEDDING_DATA.celebrations.ceremonies.map((c) => {
              const isActive = activeCeremonyId === c.sectionId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => scrollToChapter(c.sectionId)}
                  className={`px-3.5 py-2 text-xs sm:text-sm border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A77B42] ${
                    language === 'hi' ? 'font-devanagari' : 'tracking-wider'
                  } ${
                    isActive
                      ? 'bg-[#183D32] text-[#F7F0E4] border-[#D4B477] shadow-sm'
                      : 'bg-[#F7F0E4] text-[#493226] border-[#A77B42]/45 hover:bg-[#EFE2CC]'
                  }`}
                >
                  <span className="opacity-75 mr-1.5">{c.orderLabel}.</span>
                  <span>{t(c.title)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Six Full-Bleed Distinct Ceremony Chapters */}
      <div>
        {WEDDING_DATA.celebrations.ceremonies.map((ceremony, index) => {
          const theme = CHAPTER_THEMES[ceremony.id];
          const photoAsset = MEDIA_ASSETS.events[ceremony.id];
          const isReversed = index % 2 === 1;

          return (
            <article
              key={ceremony.id}
              id={ceremony.sectionId}
              className={`relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden border-b ${theme.borderClass} ${theme.sectionBg}`}
            >
              {theme.showPetals && <FloatingPetals count={5} />}

              {/* Subtle radial golden illumination */}
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  background: theme.isDark
                    ? 'radial-gradient(circle at 50% 45%, rgba(212,180,119,0.16), transparent 65%)'
                    : 'radial-gradient(circle at 50% 45%, rgba(167,123,66,0.12), transparent 65%)',
                }}
                aria-hidden="true"
              />

              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                {/* Ceremony Narrative & Interactive Artwork */}
                <div className={`lg:col-span-6 space-y-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-display text-xs sm:text-sm tracking-[0.24em] font-semibold uppercase ${theme.eyebrowClass}`}
                    >
                      CHAPTER {ceremony.orderLabel}
                    </span>
                    <span
                      className={`h-px flex-1 ${
                        theme.isDark ? 'bg-[#D4B477]/45' : 'bg-[#A77B42]/45'
                      }`}
                    />
                  </div>

                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                    transition={{ duration: 0.35 }}
                    className={`inline-flex p-3 border ${
                      theme.isDark
                        ? 'bg-[#F7F0E4]/95 border-[#D4B477]/70'
                        : 'bg-[#F7F0E4]/85 border-[#A77B42]/45'
                    }`}
                  >
                    <CeremonyArtwork ceremonyId={ceremony.id} className="justify-start" />
                  </motion.div>

                  <div>
                    <h3
                      className={`text-3xl sm:text-5xl font-semibold ${theme.titleClass} ${
                        language === 'hi' ? 'font-devanagari' : 'font-display'
                      }`}
                    >
                      {t(ceremony.title)}
                    </h3>
                    <p
                      className={`mt-1.5 text-base sm:text-lg italic ${theme.subtitleClass} ${
                        language === 'hi' ? 'font-devanagari not-italic' : 'font-display'
                      }`}
                    >
                      {t(ceremony.subtitle)}
                    </p>
                  </div>

                  {/* Confirmed Date, Time & Venue Metadata */}
                  <div className={`pt-1 space-y-2.5 text-sm sm:text-base ${theme.metaClass}`}>
                    <div className="flex items-start gap-2.5">
                      <Calendar className={`w-4 h-4 mt-1 shrink-0 ${theme.iconClass}`} />
                      <span className={language === 'hi' ? 'font-devanagari' : 'font-medium'}>
                        {t(ceremony.date)}
                      </span>
                    </div>

                    {ceremony.time && (
                      <div className="flex items-start gap-2.5">
                        <Clock className={`w-4 h-4 mt-1 shrink-0 ${theme.iconClass}`} />
                        <div className={language === 'hi' ? 'font-devanagari' : ''}>
                          <p>{t(ceremony.time)}</p>
                          {ceremony.extraTiming && (
                            <p className="opacity-85 mt-0.5">{t(ceremony.extraTiming)}</p>
                          )}
                        </div>
                      </div>
                    )}

                    {ceremony.venue && (
                      <div className="flex items-start gap-2.5">
                        <MapPin className={`w-4 h-4 mt-1 shrink-0 ${theme.iconClass}`} />
                        <span className={`leading-relaxed ${language === 'hi' ? 'font-devanagari' : ''}`}>
                          {t(ceremony.venue)}
                        </span>
                      </div>
                    )}
                  </div>

                  <p
                    className={`pt-1 text-sm sm:text-base leading-relaxed ${theme.bodyClass} ${
                      language === 'hi' ? 'font-devanagari' : ''
                    }`}
                  >
                    {t(ceremony.description)}
                  </p>

                  {ceremony.mantraNote && (
                    <div
                      className={`mt-4 pt-4 border-t ${
                        theme.isDark ? 'border-[#D4B477]/40' : 'border-[#A77B42]/40'
                      }`}
                    >
                      <p className={`font-devanagari text-base sm:text-lg ${theme.eyebrowClass}`}>
                        {ceremony.mantraNote}
                      </p>
                    </div>
                  )}
                </div>

                {/* Ceremony Photograph Frame */}
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <PhotoSlot
                    asset={photoAsset}
                    tone={theme.isDark ? 'dark' : 'light'}
                    useBlurredBackdrop
                  />
                </div>
              </motion.div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
