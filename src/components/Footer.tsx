import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Mail, Phone, MapPin, ShieldCheck, Globe, FileText, CheckCircle } from 'lucide-react';

export default function Footer() {
  const { t, isRtl } = useLanguage();

  return (
    <footer className="bg-slate-100 dark:bg-[#060914] text-slate-800 dark:text-white pt-16 pb-12 border-t border-brand-gold/40 dark:border-brand-gold/20 relative overflow-hidden transition-colors duration-300">
      {/* Visual Ambient Blur */}
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-gray-200 dark:border-white/[0.08] pb-12 mb-8">
        {/* Brand Information Column */}
        <div className="md:col-span-5 space-y-4">
          <div className={`flex items-center gap-2.5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className="flex items-center justify-center w-8 h-8 bg-brand-blue dark:bg-slate-900 text-brand-gold rounded border border-brand-gold/45">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2L2 9l10 13 10-13L12 2zm0 3.25l6.54 4.58L12 19.34l-6.54-9.51L12 5.25z"/>
              </svg>
            </div>
            <span className="font-serif font-bold text-base text-brand-blue dark:text-brand-gold tracking-wide uppercase font-arabic">
              {t.companyNameShort}
            </span>
          </div>
          <p className="text-slate-600 dark:text-gray-400 text-xs leading-relaxed font-light font-arabic">
            {t.companySlogan}
          </p>
          <div className="flex items-center gap-2 text-slate-500 dark:text-gray-500 text-[10px] font-mono select-all">
            <FileText className="w-3.5 h-3.5 text-brand-gold" />
            <span>{t.registeredOffice}</span>
          </div>
        </div>

        {/* Credentials and Security indicators */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="text-xs uppercase tracking-widest text-brand-blue dark:text-brand-gold font-bold mb-4 font-serif">
            {isRtl ? 'مستويات الثقة والاعتماد' : 'Corporate Governance Compliance'}
          </h4>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-gray-400 font-lightClasses">
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <span>{isRtl ? 'عضوية اتحاد المصدرين اليمنيين المعتمدين' : 'Certified Yemen Exporters Union'}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <span>{isRtl ? 'فحص ومطابقة كيميائية معتمدة لجميع السبائك' : 'Spectrometric Chemical Verification Labs'}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <span>{isRtl ? 'شحن فدرالي وبحري متوافق مع قوانين الجمارك' : 'Customs Compliant International Freighting'}</span>
            </li>
          </ul>
        </div>

        {/* Contact Links */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs uppercase tracking-widest text-brand-blue dark:text-brand-gold font-bold mb-4 font-serif">
            {isRtl ? 'تفاصيل قنوات الاستيراد' : 'Wholesale Export Desk'}
          </h4>
          <div className="space-y-2.5 text-xs text-slate-600 dark:text-gray-400">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
              <span>{t.address}</span>
            </p>
            <p className="flex items-center gap-2 hover:text-brand-blue dark:hover:text-white transition-colors">
              <Mail className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <a href={`mailto:${t.email}`}>{t.email}</a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <a href={`tel:${t.phone}`}>{t.phone}</a>
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 dark:text-gray-500 text-[10px] uppercase tracking-wider font-mono">
        <p>{t.rightsReserved}</p>
        <p>Phase 1 Foundation • WebGL Prepared</p>
      </div>
    </footer>
  );
}
