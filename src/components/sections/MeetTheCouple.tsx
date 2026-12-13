import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { WEDDING_DATA } from '../../config/weddingData';
import { MEDIA_ASSETS, PhotoAsset } from '../../config/mediaConfig';
import { useLanguage } from '../../context/LanguageContext';
import { PhotoSlot } from '../common/PhotoSlot';
import { OrnamentalDivider } from '../common/OrnamentalDivider';

export const MeetTheCouple: React.FC = () => {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [lightboxAsset, setLightboxAsset] = useState<PhotoAsset | null>(null);

  useEffect(() => {
    if (!lightboxAsset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxAsset(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxAsset]);

  return (
    <section
      id="couple"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#E8D2C9]/65 via-[#F7F0E4] to-[#EFE2CC]/75 border-y border-[#A77B42]/30"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2
            className={`text-3xl sm:text-5xl font-semibold text-[#493226] ${
              language === 'hi' ? 'font-devanagari' : 'font-display'
            }`}
          >
            {t(WEDDING_DATA.couple.sectionTitle)}
          </h2>
          <OrnamentalDivider className="my-3" />
          <p
            className={`text-sm sm:text-base text-[#6B5244] ${
              language === 'hi' ? 'font-devanagari' : ''
            }`}
          >
            {t(WEDDING_DATA.couple.sectionSubtitle)}
          </p>
        </motion.div>

        {/* Two Large Mughal-Arch Portrait Frames with Ornamental Divider */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-8 md:gap-6">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-full max-w-xs sm:max-w-sm">
              <PhotoSlot asset={MEDIA_ASSETS.couple.groomMain} frameStyle="arch" />
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#A77B42] font-semibold">
              {t(WEDDING_DATA.couple.groom.role)}
            </p>
            <h3
              className={`mt-1 text-2xl sm:text-3xl font-semibold text-[#493226] ${
                language === 'hi' ? 'font-devanagari' : 'font-display'
              }`}
            >
              {t(WEDDING_DATA.couple.groom.fullName)}
            </h3>
            <p
              className={`mt-1.5 text-sm text-[#6B5244] ${
                language === 'hi' ? 'font-devanagari' : ''
              }`}
            >
              {t(WEDDING_DATA.couple.groom.lineage)}
            </p>
          </motion.div>

          <div className="flex flex-row md:flex-col items-center justify-center gap-3 py-2">
            <div className="h-px w-12 md:h-20 md:w-px bg-[#A77B42]/55" />
            <span
              className={`text-2xl text-[#713B43] font-medium ${
                language === 'hi' ? 'font-devanagari' : 'font-display italic'
              }`}
            >
              {language === 'hi' ? WEDDING_DATA.sanskrit.sang : 'weds'}
            </span>
            <div className="h-px w-12 md:h-20 md:w-px bg-[#A77B42]/55" />
          </div>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-full max-w-xs sm:max-w-sm">
              <PhotoSlot asset={MEDIA_ASSETS.couple.brideMain} frameStyle="arch" />
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#A77B42] font-semibold">
              {t(WEDDING_DATA.couple.bride.role)}
            </p>
            <h3
              className={`mt-1 text-2xl sm:text-3xl font-semibold text-[#493226] ${
                language === 'hi' ? 'font-devanagari' : 'font-display'
              }`}
            >
              {t(WEDDING_DATA.couple.bride.fullName)}
            </h3>
            <p
              className={`mt-1.5 text-sm text-[#6B5244] ${
                language === 'hi' ? 'font-devanagari' : ''
              }`}
            >
              {t(WEDDING_DATA.couple.bride.lineage)}
            </p>
          </motion.div>
        </div>

        {/* Secondary Portraits + Couple Portrait */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          <PhotoSlot
            asset={MEDIA_ASSETS.couple.groomSecondary}
            caption={t(WEDDING_DATA.couple.groom.fullName)}
            useBlurredBackdrop
            onImageClick={setLightboxAsset}
          />
          <PhotoSlot
            asset={MEDIA_ASSETS.couple.couplePortrait}
            caption={t(WEDDING_DATA.opening.coupleLine)}
            useBlurredBackdrop
            onImageClick={setLightboxAsset}
          />
          <PhotoSlot
            asset={MEDIA_ASSETS.couple.brideSecondary}
            caption={t(WEDDING_DATA.couple.bride.fullName)}
            useBlurredBackdrop
            onImageClick={setLightboxAsset}
          />
        </div>
      </div>

      {/* Royal Heritage Lightbox */}
      <AnimatePresence>
        {lightboxAsset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxAsset(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#18120E]/88 backdrop-blur-sm p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxAsset.alt}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#F7F0E4] border-2 border-[#D4B477] p-3 sm:p-5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxAsset(null)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-[#183D32] text-[#F7F0E4] border border-[#D4B477] flex items-center justify-center hover:bg-[#244B3C] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B477]"
                aria-label="Close photograph lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full max-h-[75vh] overflow-hidden border border-[#A77B42]/45 bg-[#EFE2CC]/40 flex items-center justify-center">
                <img
                  src={lightboxAsset.src}
                  alt={lightboxAsset.alt}
                  className="max-w-full max-h-[75vh] object-contain"
                />
              </div>

              <p
                className={`mt-3 text-center text-base sm:text-lg font-semibold text-[#493226] ${
                  language === 'hi' ? 'font-devanagari' : 'font-display'
                }`}
              >
                {lightboxAsset.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
