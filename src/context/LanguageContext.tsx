import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations, TranslationKeys } from '../data/translations';

interface LanguageContextProps {
  language: Language;
  t: TranslationKeys;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  isRtl: boolean;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Try to read from localStorage or default to English
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('ygs_lang');
    return (saved === 'ar' || saved === 'en') ? saved : 'en';
  });

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('ygs_dark') === 'true';
  });

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  useEffect(() => {
    // Persist language settings
    localStorage.setItem('ygs_lang', language);
    
    // Manage dynamic HTML attributes for RTL/LTR
    const html = document.documentElement;
    html.lang = language;
    if (language === 'ar') {
      html.dir = 'rtl';
    } else {
      html.dir = 'ltr';
    }
  }, [language]);

  useEffect(() => {
    // Persist Dark Mode setting
    localStorage.setItem('ygs_dark', darkMode.toString());
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [darkMode]);

  const t = translations[language];
  const isRtl = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage, setLanguage, isRtl, darkMode, toggleDarkMode }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextProps => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
