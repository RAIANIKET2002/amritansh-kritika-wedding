import React, { createContext, useContext, useState } from 'react';
import { BilingualText, Language } from '../config/weddingData';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (text: BilingualText) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  const switchWithScrollPreservation = (nextLang: Language) => {
    const scrollY = window.scrollY;
    setLanguageState(nextLang);
    // Preserve exact vertical scroll position across typography/line-height shifts
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior });
    });
  };

  const toggleLanguage = () => {
    switchWithScrollPreservation(language === 'en' ? 'hi' : 'en');
  };

  const t = (text: BilingualText) => text[language];

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: switchWithScrollPreservation,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
