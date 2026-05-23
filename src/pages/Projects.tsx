import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Eye } from 'lucide-react';
import { motion } from 'motion/react';
import Gallery from '../components/Gallery';

export default function Projects() {
  const { t, isRtl } = useLanguage();

  const projectList = [
    {
      titleEn: "European Architectural Façade Alignment",
      titleAr: "توريد واجهات معمارية كبرى لأوروبا",
      year: "2025",
      locationEn: "Geneva, Switzerland",
      locationAr: "جنيف، سويسرا",
      typeEn: "Premium Beige Travertine",
      typeAr: "الترافرتين البيج الفاخر"
    },
    {
      titleEn: "Gulf Administrative Monolith Supply",
      titleAr: "توريد الرخام الأبيض لمجمع حكومي خليجي",
      year: "2024",
      locationEn: "Riyadh, Saudi Arabia",
      locationAr: "الرياض، المملكة العربية السعودية",
      typeEn: "White Alabaster Quarry Stock",
      typeAr: "الألاباستر الأبيض النقي"
    },
    {
      titleEn: "Gemstone Exhibition Vault Integration",
      titleAr: "مجموعة العقيق النادر للمتاحف والصالات الدولية",
      year: "2024",
      locationEn: "Tokyo, Japan",
      locationAr: "طوكيو، اليابان",
      typeEn: "Agate Cabochons (AAA Grade)",
      typeAr: "فص العقيق المصور والكبدي النادر"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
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
      
      {/* Scroll-Activated Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="text-brand-gold font-mono text-xs uppercase tracking-widest block mb-2 font-bold">
          {isRtl ? 'سجل الإنجاز والاعتماد الدولي' : 'B2B PRESTIGIOUS TRACK RECORD'}
        </span>
        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-brand-blue dark:text-white mb-4">
          {isRtl ? 'سجل مشاريعنا الجيولوجية والمعمارية' : 'Prestigious Project Portfolios'}
        </h1>
        <div className="w-16 h-1 bg-brand-gold mx-auto mb-6 rounded" />
        <p className="text-gray-600 dark:text-slate-300 font-light leading-relaxed">
          {isRtl 
            ? 'عملنا بتوريد كتل الرخام المصقول لعدة وجهات معمارية عالمية، إلى جانب توريد عينات جيولوجية نادرة المضمون للمتاحف والمصاهر الدولية.' 
            : 'Explore historic supply partnerships where our mineral and gemstone resources have fulfilled strict aesthetic and industrial demands worldwide.'}
        </p>

        {/* Scroll Down Animated Indicator */}
        <div 
          className="flex flex-col items-center gap-1 cursor-pointer mt-8 transition-opacity duration-300 hover:opacity-80 select-none"
          onClick={() => {
            const nextSec = document.querySelector('.space-y-6');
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

      {/* List items staggered on viewport scrolling */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        className="space-y-6 mb-16"
      >
        {projectList.map((proj, index) => (
          <motion.div 
            key={index} 
            variants={itemVariants}
            className={`p-8 bg-white dark:bg-white/[0.03] border border-gray-150 dark:border-white/[0.08] rounded flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:shadow-md transition-all duration-350 ${isRtl ? 'text-right' : 'text-left'}`}
          >
            <div className="space-y-1">
              <span className="text-xs text-brand-gold font-mono font-bold tracking-wider block">
                {proj.year} — {isRtl ? proj.locationAr : proj.locationEn}
              </span>
              <h3 className="text-2xl font-serif font-bold text-brand-blue dark:text-white">
                {isRtl ? proj.titleAr : proj.titleEn}
              </h3>
              <p className="text-gray-400 dark:text-slate-400 text-xs">
                {isRtl ? `نوع التوريد: ${proj.typeAr}` : `Supply Type: ${proj.typeEn}`}
              </p>
            </div>
            
            <div className="flex-shrink-0 w-full md:w-auto">
              <span className="inline-flex items-center justify-center gap-1.5 text-xs font-bold px-5 py-3 bg-brand-blue dark:bg-brand-gold text-white dark:text-slate-900 rounded hover:bg-slate-800 dark:hover:bg-brand-gold-hover transition-colors cursor-pointer w-full md:w-auto">
                <Eye className="w-4 h-4 text-brand-gold dark:text-slate-900 animate-pulse" />
                <span>{isRtl ? 'عرض تفاصيل المشروع' : 'View Case Study'}</span>
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Lightbox-enabled architectural image gallery */}
      <Gallery />
    </div>
  );
}
