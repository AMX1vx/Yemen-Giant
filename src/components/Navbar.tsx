import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, PhoneCall, Sun, Moon, Search, Compass, Shield, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SearchModal from './SearchModal';

export default function Navbar() {
  const { t, language, toggleLanguage, isRtl, darkMode, toggleDarkMode } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const navLinks = [
    { path: '/', label: t.navHome, subEn: 'Portal', subAr: 'الرئيسية' },
    { path: '/about', label: t.navAbout, subEn: 'History & Origin', subAr: 'المطابقة والنشأة' },
    { path: '/services', label: t.navServices, subEn: 'Assay & Customs', subAr: 'خدمات الفحص والمنصة' },
    { path: '/products', label: t.navProducts, subEn: 'Ore Directory', subAr: 'سجل المواد والخامات' },
    { path: '/projects', label: t.navProjects, subEn: 'Active Quarries', subAr: 'مقالع المجموعة ومشروعاتها' },
    { path: '/contact', label: t.navContact, subEn: 'B2B Procurement', subAr: 'قنوات الاكتتاب والتصدير' },
  ];

  const handleWhatsAppRedirect = () => {
    window.open('https://wa.me/967770000000', '_blank', 'noreferrer');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-[#070b15]/90 backdrop-blur-xl border-b border-gray-150/50 dark:border-white/[0.05] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Typographic Golden Accent Logo Brand - Image completely removed from title side */}
          <NavLink 
            to="/" 
            className="flex items-center select-none"
            onClick={() => setMobileOpen(false)}
          >
            <div className={`flex flex-col ${isRtl ? 'text-right items-end' : 'text-left items-start'}`}>
              <span className="font-serif font-extrabold text-base md:text-xl tracking-wider text-brand-blue dark:text-white leading-tight uppercase font-arabic transition-all hover:text-brand-blue/90 dark:hover:text-brand-gold">
                {t.companyNameShort} <span className="text-brand-gold font-sans">.</span>
              </span>
              <span className="text-[9px] font-mono text-brand-gold uppercase tracking-[0.25em] font-extrabold leading-none pt-1">
                {isRtl ? 'تصدير المعادن والخامات' : 'Sovereign Minerals Exporter'}
              </span>
            </div>
          </NavLink>

          {/* Desktop Navigation Links Container */}
          <div className="hidden lg:flex items-center gap-6">
            <ul className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `relative px-1.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 hover:text-brand-gold dark:hover:text-brand-gold ${
                        isActive
                          ? 'text-brand-blue dark:text-brand-gold font-bold'
                          : 'text-slate-500 dark:text-slate-400'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.label}</span>
                        {isActive && (
                          <motion.span 
                            layoutId="navbar-active-dot"
                            className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand-gold rounded-full"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Premium Divider */}
            <div className="h-5 w-px bg-gray-200 dark:bg-white/[0.1]" />

            <div className="flex items-center gap-2">
              {/* Intelligent Search Portal */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded border border-gray-150 dark:border-white/[0.08] hover:bg-gray-50 dark:hover:bg-white/[0.04] text-brand-blue dark:text-brand-gold hover:border-brand-gold/40 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                title={isRtl ? "البحث الفريد السريع (Ctrl+K)" : "Search Specimen Index (Ctrl+K)"}
              >
                <Search className="w-4 h-4 shrink-0" />
                <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-900 border border-gray-150/40 dark:border-white/[0.06] px-1 rounded hidden xl:inline">
                  ⌘K
                </span>
              </button>

              {/* Theme modes switch */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded border border-gray-150 dark:border-white/[0.08] hover:bg-gray-50 dark:hover:bg-white/[0.04] text-brand-blue dark:text-brand-gold hover:border-brand-gold/40 transition-all cursor-pointer flex items-center justify-center"
                aria-label="Toggle ThemeMode"
                title="Toggle Dark/Light Mode"
              >
                {darkMode ? <Sun className="w-4 h-4 text-brand-gold" /> : <Moon className="w-4 h-4 text-brand-blue" />}
              </button>

              {/* Language Switch */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded border border-gray-150 dark:border-white/[0.08] hover:bg-gray-50 dark:hover:bg-white/[0.04] text-[10px] font-mono font-bold text-brand-blue dark:text-slate-200 hover:border-brand-gold/40 transition-all cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 shrink-0 text-brand-gold" />
                <span>{language === 'en' ? 'العربية' : 'EN'}</span>
              </button>

              {/* Custom B2B WhatsApp Call Action */}
              <button
                onClick={handleWhatsAppRedirect}
                className="px-4.5 py-2.5 bg-brand-gold hover:bg-brand-gold/90 text-brand-blue font-bold text-[11px] uppercase tracking-widest rounded border border-brand-gold shadow-sm active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{t.navWhatsApp}</span>
              </button>
            </div>
          </div>

          {/* Handheld/Mobile Hamburger & Action Suite */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded border border-gray-150 dark:border-white/[0.08] text-brand-blue dark:text-brand-gold transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03]"
              aria-label="Search Catalog"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={toggleLanguage}
              className="px-2.5 py-1.5 rounded border border-gray-150 dark:border-white/[0.08] text-[10px] font-mono font-bold text-brand-blue dark:text-brand-gold hover:bg-slate-50 dark:hover:bg-white/[0.03]"
            >
              {language === 'en' ? 'AR' : 'EN'}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              className="p-2 text-brand-blue dark:text-white transition-colors bg-brand-blue/5 dark:bg-white/[0.03] border border-gray-150 dark:border-white/[0.08] rounded hover:text-brand-gold focus:outline-none"
              aria-label="Open Sidebar Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Modern High-Fidelity Slide-out Side Bar Menu with Overlay Scrim */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop Scrim */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
            />

            {/* Beautiful Sliding Sidebar Panel */}
            <motion.div
              initial={{ x: isRtl ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '-100%' : '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className={`fixed top-0 bottom-0 z-50 w-full max-w-[340px] bg-white dark:bg-[#070b15] shadow-2xl lg:hidden flex flex-col justify-between overflow-y-auto border-y-0 border-r-0 border-l border-gray-150 dark:border-white/[0.08] ${
                isRtl ? 'left-0 border-r border-l-0' : 'right-0 border-l'
              }`}
            >
              {/* Sidebar Header Section - Plain Title, No Icons Beside Title */}
              <div className="p-6 border-b border-gray-150 dark:border-white/[0.08] flex items-center justify-between">
                <div className={`flex flex-col ${isRtl ? 'text-right items-end' : 'text-left items-start'}`}>
                  <span className="font-serif font-extrabold text-sm uppercase tracking-wider text-brand-blue dark:text-white leading-none">
                    {t.companyNameShort} <span className="text-brand-gold font-sans">.</span>
                  </span>
                  <span className="text-[8px] font-mono text-brand-gold uppercase tracking-wider font-extrabold pt-1">
                    {isRtl ? 'تصدير المعادن والأحجار' : 'Minerals Sourcing Hub'}
                  </span>
                </div>
                
                {/* Close Button */}
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-full border border-gray-150 dark:border-white/[0.08] text-slate-500 hover:text-brand-blue dark:text-slate-300 dark:hover:text-brand-gold hover:bg-gray-100 dark:hover:bg-white/[0.03] transition-colors focus:outline-none cursor-pointer"
                  aria-label="Close Sidebar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Sidebar Navigation Items */}
              <div className="flex-grow py-6 px-4 space-y-6">
                
                {/* Quick Search portal widget inside drawer */}
                <div className="px-2">
                  <button
                    onClick={() => {
                      setSearchOpen(true);
                      setMobileOpen(false);
                    }}
                    className={`w-full py-2.5 px-3.5 bg-gray-50 dark:bg-slate-950 text-slate-400 hover:text-brand-blue dark:hover:text-brand-gold rounded border border-gray-200 dark:border-white/[0.06] transition-all flex items-center gap-2.5 cursor-pointer ${
                      isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'
                    }`}
                  >
                    <Search className="w-4 h-4 text-brand-blue dark:text-brand-gold shrink-0" />
                    <span className="text-xs font-mono">
                      {isRtl ? 'البحث الجيولوجي السريع...' : 'Quick Specimen Search...'}
                    </span>
                  </button>
                </div>

                {/* Sidebar Main Links with secondary description lines for elegant look */}
                <nav className="space-y-1">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `group flex items-center justify-between p-3.5 rounded transition-all ${
                          isActive
                            ? 'bg-brand-blue/5 dark:bg-brand-gold/[0.03] text-brand-blue dark:text-brand-gold font-bold border-l-4 border-brand-gold pl-2.5'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/[0.02] hover:text-brand-blue dark:hover:text-brand-gold border-l-4 border-transparent pl-3.5'
                        }`
                      }
                    >
                      <div className={`flex flex-col ${isRtl ? 'items-end text-right' : 'items-start text-left'}`}>
                        <span className="text-sm font-semibold tracking-wide">{link.label}</span>
                        <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 font-light pt-0.5 uppercase tracking-wide group-hover:text-brand-gold/70 transition-all">
                          {isRtl ? link.subAr : link.subEn}
                        </span>
                      </div>
                      <Compass className="w-4 h-4 opacity-10 group-hover:opacity-40 transition-all text-brand-blue dark:text-brand-gold shrink-0" />
                    </NavLink>
                  ))}
                </nav>
              </div>

              {/* Sidebar Corporate Footer Area */}
              <div className="p-6 border-t border-gray-150 dark:border-white/[0.08] bg-gray-50/50 dark:bg-slate-950/20 space-y-4">
                
                {/* Mini System Toggles */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      toggleDarkMode();
                    }}
                    className="py-2.5 px-3 bg-white dark:bg-slate-900 border border-gray-200 dark:border-white/[0.06] rounded text-xs font-mono font-semibold text-slate-600 dark:text-slate-350 hover:border-brand-gold/30 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {darkMode ? <Sun className="w-3.5 h-3.5 text-brand-gold" /> : <Moon className="w-3.5 h-3.5 text-brand-blue" />}
                    <span>{darkMode ? (isRtl ? 'نهاري' : 'Light') : (isRtl ? 'ليلي' : 'Dark')}</span>
                  </button>

                  <button
                    onClick={() => {
                      toggleLanguage();
                    }}
                    className="py-2.5 px-3 bg-white dark:bg-slate-900 border border-gray-200 dark:border-white/[0.06] rounded text-xs font-mono font-semibold text-slate-600 dark:text-slate-350 hover:border-brand-gold/30 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Globe className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{language === 'en' ? 'العربية' : 'English'}</span>
                  </button>
                </div>

                {/* Secure Compliance Shield */}
                <div className="flex items-center gap-2 text-[9px] text-slate-400 dark:text-slate-500 uppercase font-mono tracking-widest leading-relaxed">
                  <Shield className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                  <span>Licensed Mining Clearance</span>
                </div>

                {/* Direct Sourcing WhatsApp Button */}
                <button
                  onClick={() => {
                    handleWhatsAppRedirect();
                    setMobileOpen(false);
                  }}
                  className="w-full py-3 bg-brand-gold hover:bg-brand-gold-hover text-brand-blue font-bold rounded-lg text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-95 transition-all"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>{t.navWhatsApp}</span>
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Global B2B Search Portal Overlay */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </nav>
  );
}
