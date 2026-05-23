import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ChevronRight, ChevronLeft, Home, Compass } from 'lucide-react';
import { motion } from 'motion/react';

export default function Breadcrumbs() {
  const { language, isRtl } = useLanguage();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const categoryParam = queryParams.get('category') || queryParams.get('filter') || '';
  
  // Don't show breadcrumbs on the home page for a clean, distraction-free landing
  if (location.pathname === '/' || location.pathname === '') {
    return null;
  }

  // Multi-lingual translation registers for core routes
  const routeLabels: Record<string, { en: string; ar: string }> = {
    about: { en: 'About ESG Group', ar: 'من نحن والمطابقة الجيولوجية' },
    services: { en: 'Sovereign Logistics & Assay', ar: 'خدمات الفحص والمنصة اللوجستية' },
    products: { en: 'Wholesale Mineral Registry', ar: 'سجل الخامات والمنتجات السيادية' },
    projects: { en: 'Quarry Portfolios & Assets', ar: 'حقيبة المشاريع والمقالع الجبلية' },
    contact: { en: 'B2B Sourcing Channels', ar: 'قنوات الاكتتاب وعقود التصدير' },
  };

  // Category mapping registry for deep catalog items
  const categoryLabels: Record<string, { en: string; ar: string }> = {
    gemstone: { en: 'Precious Onyx & Gems', ar: 'عروق العقيق والجمشت والأونيكس' },
    marble: { en: 'Luxury Monumental Marble', ar: 'الرخام الفاخر والألاباستر الصرحي' },
    travertine: { en: 'Structural Travertine', ar: 'الترافرتين البركاني والحجر الصلد' },
  };

  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <div className="w-full bg-[#fafbfd]/80 dark:bg-[#030611]/60 border-b border-gray-150/40 dark:border-white/[0.04] backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <nav 
          aria-label="Breadcrumb" 
          className={`flex items-center text-xs font-mono select-none ${isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}
        >
          {/* Breadcrumb Trail Wrapper */}
          <div className={`flex flex-wrap items-center gap-1.5 sm:gap-2.5 text-slate-500 dark:text-slate-400 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
            
            {/* Home Portal Link */}
            <Link 
              to="/" 
              className="inline-flex items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-brand-blue dark:hover:text-brand-gold transition-colors duration-150 uppercase font-bold tracking-wider"
              title={isRtl ? 'الرئيسية' : 'Home'}
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden sm:inline-block">{isRtl ? 'الرئيسية' : 'Portal'}</span>
            </Link>

            {/* Path Segments */}
            {pathnames.map((value, index) => {
              const to = `/${pathnames.slice(0, index + 1).join('/')}`;
              const isLast = index === pathnames.length - 1 && !categoryParam;
              const cleanValue = value.toLowerCase();
              const label = routeLabels[cleanValue] 
                ? (language === 'en' ? routeLabels[cleanValue].en : routeLabels[cleanValue].ar)
                : value;

              return (
                <div key={to} className={`flex items-center gap-1.5 sm:gap-2.5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  {isRtl ? (
                    <ChevronLeft className="w-3 h-3 text-slate-300 dark:text-white/[0.1] shrink-0" />
                  ) : (
                    <ChevronRight className="w-3 h-3 text-slate-300 dark:text-white/[0.1] shrink-0" />
                  )}
                  
                  {isLast ? (
                    <span className="font-semibold text-brand-blue dark:text-brand-gold tracking-wide max-w-[150px] sm:max-w-none truncate">
                      {label}
                    </span>
                  ) : (
                    <Link 
                      to={to} 
                      className="hover:text-brand-blue dark:hover:text-brand-gold transition-colors duration-150 max-w-[120px] sm:max-w-none truncate"
                    >
                      {label}
                    </Link>
                  )}
                </div>
              );
            })}

            {/* Deep level Virtual Breadcrumb Category Support */}
            {categoryParam && categoryLabels[categoryParam.toLowerCase()] && (
              <div className={`flex items-center gap-1.5 sm:gap-2.5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                {isRtl ? (
                  <ChevronLeft className="w-3 h-3 text-slate-300 dark:text-white/[0.1] shrink-0" />
                ) : (
                  <ChevronRight className="w-3 h-3 text-slate-300 dark:text-white/[0.1] shrink-0" />
                )}
                <span className="font-semibold text-brand-blue dark:text-brand-gold tracking-wide flex items-center gap-1">
                  <Compass className="w-3 h-3 shrink-0" />
                  <span>
                    {language === 'en' 
                      ? categoryLabels[categoryParam.toLowerCase()].en 
                      : categoryLabels[categoryParam.toLowerCase()].ar}
                  </span>
                </span>
              </div>
            )}

          </div>
        </nav>
      </div>
    </div>
  );
}
