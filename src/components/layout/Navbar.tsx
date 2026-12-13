import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../../config/navigationConfig';
import { WEDDING_DATA } from '../../config/weddingData';
import { useLanguage } from '../../context/LanguageContext';

interface NavbarProps {
  isMuted: boolean;
  onToggleMute: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isMuted, onToggleMute }) => {
  const { language, toggleLanguage, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const focalY = window.innerHeight * 0.35;
      for (let i = NAVIGATION_ITEMS.length - 1; i >= 0; i--) {
        const item = NAVIGATION_ITEMS[i];
        const el = document.getElementById(item.sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focalY) {
          setActiveSection(item.sectionId);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F0E4]/95 backdrop-blur-md border-b border-[#A77B42]/35 shadow-sm'
          : 'bg-gradient-to-b from-[#F7F0E4]/92 to-transparent'
      }`}
    >
      <nav
        className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between"
        aria-label="Primary Navigation"
      >
        {/* Monogram */}
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className="font-display text-xl sm:text-2xl font-semibold tracking-wider text-[#46352C] hover:text-[#9A8061] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8061]"
          aria-label="Amritansh and Kritika Home"
        >
          {WEDDING_DATA.monogram}
        </button>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-6">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.sectionId)}
                  className={`relative py-1 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8061] ${
                    language === 'hi' ? 'font-devanagari tracking-normal text-sm' : ''
                  } ${
                    isActive
                      ? 'text-[#46352C] font-medium'
                      : 'text-[#6B574C] hover:text-[#46352C]'
                  }`}
                >
                  {t(item.label)}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9A8061]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Language Switch + Discreet Mute Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLanguage}
            className="px-2.5 py-1 text-xs font-medium border border-[#9A8061]/50 text-[#46352C] hover:bg-[#EDE5D4] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8061]"
            aria-label={language === 'en' ? 'Switch language to Hindi' : 'Switch language to English'}
          >
            {language === 'en' ? 'हिन्दी' : 'ENG'}
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="p-2 border border-[#9A8061]/40 text-[#46352C] hover:bg-[#EDE5D4] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8061]"
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 border border-[#9A8061]/40 text-[#46352C] hover:bg-[#EDE5D4] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8061]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#F5F0E5]/98 border-b border-[#9A8061]/30 overflow-hidden"
          >
            <ul className="px-6 py-4 flex flex-col gap-3">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.sectionId)}
                      className={`w-full text-left py-2 border-b border-[#C8B99C]/30 text-sm ${
                        language === 'hi'
                          ? 'font-devanagari'
                          : 'uppercase tracking-[0.14em]'
                      } ${
                        isActive ? 'text-[#9A8061] font-semibold' : 'text-[#46352C]'
                      }`}
                    >
                      {t(item.label)}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
