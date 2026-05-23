import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Truck, Compass, Hammer, Landmark as Quarry } from 'lucide-react';
import { motion } from 'motion/react';

export default function Services() {
  const { t, isRtl } = useLanguage();

  const serviceList = [
    {
      icon: <Truck className="w-8 h-8 text-brand-gold" />,
      titleEn: "Secure International Logistics",
      titleAr: "الشحن الدولي واللوجستيات الآمنة",
      descEn: "Bespoke shipping coordinates for mineral bulk and precious gemstones directly from our terminals in Hodeidah and Aden.",
      descAr: "شحن بحري وبري فائق الأمان لكامل الحمولات الثقيلة والأكياس من الموانئ اليمنية السيادية المباشرة."
    },
    {
      icon: <Compass className="w-8 h-8 text-brand-gold" />,
      titleEn: "Geological Testing & Certification",
      titleAr: "الفحوص الجيولوجية وإصدار الشهادات",
      descEn: "Providing mineral feasibility studies, chemical analysis, and certified quality standard papers for raw basaltic materials.",
      descAr: "تقييم العينات في مختبرات مجهزة وتحليل درجة نقاوة المعادن والفلز الخام مع أختام توثيق معتمدة."
    },
    {
      icon: <Hammer className="w-8 h-8 text-brand-gold" />,
      titleEn: "Custom Gemstone Lapidary & Slicing",
      titleAr: "صقل وقص وتجذيب الأحجار الكريمة بمستوى فخم",
      descEn: "Employing veteran master cutters trained in ancient Yemeni and modern Swiss techniques to maximize brilliance of Agates and Quartz.",
      descAr: "فريق من الجواهرجيين لتلميع عينات العقيق اليماني (الكبوش) والخرز الطبيعي بحسب الأبعاد الهندسية الدقيقة لبيوت المجوهرات العالمية."
    },
    {
      icon: <Quarry className="w-8 h-8 text-brand-gold" />,
      titleEn: "Bulk Quarry Allocation & Sourcing Agreements",
      titleAr: "عقود التوريد وحق الاستخراج من المحاجر",
      descEn: "Assisting international partners in securing dynamic concession claims and large architectural marble monolithic blocks.",
      descAr: "تأمين تراخيص التنمية وتخصيص كتل الرخام العملاق وحجر البناء الفاره من الجبال اليمنية المشهورة بصلابتها."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" as const } 
    }
  };

  return (
    <div className="bg-transparent text-slate-800 dark:text-gray-150 py-16 px-6 pt-32 max-w-7xl mx-auto min-h-[85vh] transition-colors duration-300">
      
      {/* Scroll-Activated Headings */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="text-brand-gold font-mono text-xs uppercase tracking-widest block mb-2 font-bold">
          {isRtl ? 'بوابة الأعمال الثنائية المباشرة' : 'EXQUISITE CORPORATE OPERATIONS'}
        </span>
        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-brand-blue dark:text-white mb-4">
          {isRtl ? 'خدماتنا الاستراتيجية الدولية' : 'Sovereign B2B Services'}
        </h1>
        <div className="w-16 h-1 bg-brand-gold mx-auto mb-6 rounded" />
        <p className="text-gray-600 dark:text-slate-300 font-light leading-relaxed">
          {isRtl 
            ? 'نقدم لشركائنا من مجهزي المعادن العالميين حلول استخراج لوجستية وأوراق فحص سيادية ميسرة تبدأ من جبل حفاش والبيضاء وتصل لمقرك بأقصى ثبات.' 
            : 'We provision standard-compliant exploration logistics, certified geological audits, and pristine bulk commodity exporting for global quartz, copper, and majestic onyx buyers.'}
        </p>

        {/* Scroll Down Animated Indicator */}
        <div 
          className="flex flex-col items-center gap-1 cursor-pointer mt-8 transition-opacity duration-300 hover:opacity-80 select-none"
          onClick={() => {
            const nextSec = document.querySelector('.grid');
            if (nextSec) {
              nextSec.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }}
        >
          <span className="text-[9px] font-mono tracking-widest text-slate-400 dark:text-slate-500 uppercase font-bold">Scroll Down</span>
          <motion.div 
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-1.5 h-5 rounded-full bg-brand-gold/60 dark:bg-brand-gold/40 flex justify-center p-0.5"
          >
            <div className="w-0.5 h-1 rounded-full bg-brand-gold" />
          </motion.div>
        </div>
      </motion.div>

      {/* Services Grid with Staggered Viewport Entrance */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
      >
        {serviceList.map((service, index) => (
          <motion.div 
            key={index} 
            variants={itemVariants}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className={`p-8 bg-white dark:bg-white/[0.03] border border-gray-150 dark:border-white/[0.08] rounded flex flex-col md:flex-row gap-6 hover:shadow-lg transition-all duration-300 ${isRtl ? 'text-right' : 'text-left'}`}
          >
            <div className="flex-shrink-0">
              <div className="p-3 bg-brand-blue/5 dark:bg-slate-900 rounded border border-brand-blue/10 dark:border-white/[0.08] inline-block">
                {service.icon}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-serif font-semibold text-brand-blue dark:text-white mb-2">
                {isRtl ? service.titleAr : service.titleEn}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed font-light">
                {isRtl ? service.descAr : service.descEn}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
