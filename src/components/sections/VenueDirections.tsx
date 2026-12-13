import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { WEDDING_DATA } from '../../config/weddingData';
import { useLanguage } from '../../context/LanguageContext';
import { OrnamentalDivider } from '../common/OrnamentalDivider';
import { RoyalPalaceArch } from '../artwork/RoyalPalaceArch';

export const VenueDirections: React.FC = () => {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const fullText = `${t(WEDDING_DATA.venue.venueName)}, ${t(WEDDING_DATA.venue.address)}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id="venue"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-[#EFE2CC] border-b border-[#A77B42]/40 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <h2
            className={`text-3xl sm:text-5xl font-semibold text-[#493226] ${
              language === 'hi' ? 'font-devanagari' : 'font-display'
            }`}
          >
            {t(WEDDING_DATA.venue.sectionTitle)}
          </h2>
          <OrnamentalDivider className="my-3" />
          <p
            className={`text-sm sm:text-base text-[#6B5244] ${
              language === 'hi' ? 'font-devanagari' : ''
            }`}
          >
            {t(WEDDING_DATA.venue.sectionSubtitle)}
          </p>
        </div>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.75 }}
          className="relative mt-12 parchment-letter border border-[#A77B42]/65 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="pointer-events-none absolute inset-2.5 border border-[#D4B477]/55" />

          <div className="relative z-10 lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#A77B42] font-semibold">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{t(WEDDING_DATA.hero.date)}</span>
            </div>

            <h3
              className={`text-3xl sm:text-4xl font-semibold text-[#493226] ${
                language === 'hi' ? 'font-devanagari' : 'font-display'
              }`}
            >
              {t(WEDDING_DATA.venue.venueName)}
            </h3>

            <p
              className={`text-base sm:text-lg text-[#493226]/90 leading-relaxed ${
                language === 'hi' ? 'font-devanagari' : ''
              }`}
            >
              {t(WEDDING_DATA.venue.address)}
            </p>

            {/* Map, Directions & Copy Actions */}
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={WEDDING_DATA.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-2.5 bg-[#183D32] text-[#F7F0E4] border border-[#D4B477] text-xs sm:text-sm uppercase tracking-[0.14em] hover:bg-[#244B3C] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A77B42] ${
                  language === 'hi' ? 'font-devanagari tracking-normal' : ''
                }`}
              >
                <span>{t(WEDDING_DATA.venue.buttons.viewOnMaps)}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={WEDDING_DATA.venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-2.5 bg-[#F7F0E4] text-[#493226] border border-[#A77B42] text-xs sm:text-sm uppercase tracking-[0.14em] hover:bg-[#EFE2CC] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A77B42] ${
                  language === 'hi' ? 'font-devanagari tracking-normal' : ''
                }`}
              >
                <Navigation className="w-3.5 h-3.5 text-[#A77B42]" />
                <span>{t(WEDDING_DATA.venue.buttons.getDirections)}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className={`inline-flex items-center gap-2 px-4 py-2.5 bg-transparent text-[#6B5244] border border-[#A77B42]/50 text-xs sm:text-sm uppercase tracking-[0.14em] hover:bg-[#EFE2CC]/70 hover:text-[#493226] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A77B42] ${
                  language === 'hi' ? 'font-devanagari tracking-normal' : ''
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#183D32]" />
                    <span>{t(WEDDING_DATA.venue.buttons.copied)}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#A77B42]" />
                    <span>{t(WEDDING_DATA.venue.buttons.copyAddress)}</span>
                  </>
                )}
              </button>
            </div>

            <p
              className={`pt-3 border-t border-[#A77B42]/35 text-xs sm:text-sm text-[#6B5244] leading-relaxed ${
                language === 'hi' ? 'font-devanagari' : ''
              }`}
            >
              {t(WEDDING_DATA.venue.tilakNote)}
            </p>
          </div>

          {/* Interactive Embedded Google Map */}
          <div className="relative z-10 lg:col-span-6">
            <div className="relative w-full border border-[#A77B42]/70 bg-[#F7F0E4] p-2 shadow-[0_16px_38px_-14px_rgba(48,35,31,0.22)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#D4B477]/80 bg-[#EFE2CC]">
                <iframe
                  title="Shagun Samrat Wedding Hall — Google Map"
                  src={WEDDING_DATA.venue.embedMapUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="mt-2 text-center text-[11px] tracking-wider text-[#6B5244]">
                {t(WEDDING_DATA.venue.venueName)} • {WEDDING_DATA.venue.coordinates.lat}° N,{' '}
                {WEDDING_DATA.venue.coordinates.lng}° E
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 opacity-55">
          <RoyalPalaceArch className="w-full max-w-lg mx-auto h-auto" illuminated={false} />
        </div>
      </div>
    </section>
  );
};
