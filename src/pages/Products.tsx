import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ChevronLeft, ChevronRight, Gem } from 'lucide-react';
import { motion } from 'motion/react';

export default function Products() {
  const { t, isRtl } = useLanguage();

  const productCategories = [
    {
      nameEn: "Premium Royal Yemeni Agate (Aqeeq)",
      nameAr: "العقيق اليماني الملكي الفاخر",
      grade: "Grade AAA+ Unheated",
      descEn: "Rare collector-grade single cabochons including Cherry Red (كبدي), Striped Onyx (مصور), and Moss Agate (شجري). Check status directly.",
      descAr: "فص العقيق الكبدي الملوكي، والشجري الفريد، والمصور الغامض؛ أحجار طبيعية نادرة مرغوبة للغاية.",
      color: "bg-amber-50/80 dark:bg-amber-950/10"
    },
    {
      nameEn: "High-Purity Copper & Manganese Ores",
      nameAr: "خامات النحاس والمنغنيز المركزة",
      grade: "Cu Purity 20% - 35% Raw",
      descEn: "Heavy concentrate ores ready for smelting, sourced under expert geological survey from tested mining sites.",
      descAr: "خامات مركّزة في أكياس ضخمة جاهزة للشحن من الموانئ لشركات صهر المعادن والشركاء الصناعيين.",
      color: "bg-orange-50/80 dark:bg-orange-950/10"
    },
    {
      nameEn: "Architectural Marble Blocks & Granite",
      nameAr: "كتل الرخام الكبرى وأحجار البناء الفاخرة",
      grade: "Commercial Monolith",
      descEn: "Solid geometric blocks in high demand for luxury villas, public institutions, and high-performance tiling slabs.",
      descAr: "رخام يمني فخم بمقاومة استثنائية وظروف جمالية مذهلة للاستخدام الداخلي والخارجي للمشاريع الكونية الكبرى.",
      color: "bg-slate-50/90 dark:bg-slate-900/20"
    },
    {
      nameEn: "Quartz Varieties & Obsidian Ores",
      nameAr: "بلورات الكوارتز النقية والأوبسيديان",
      grade: "99.8% Pure Silica Specimen",
      descEn: "Exceptional pure crystalline matrix blocks for high-tech semiconductor glass substrates and architectural crafts.",
      descAr: "عروق بلورية صلبة مستخرجة بشكل ناصع لدعم متطلبات التقنية الدقيقة والصناعات الفاخرة.",
      color: "bg-blue-50/40 dark:bg-blue-950/10"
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
    hidden: { opacity: 0, y: 35 },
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
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="text-brand-gold font-mono text-xs uppercase tracking-widest block mb-2 font-bold">
          {isRtl ? 'تصنيف الصادرات والمواد الخام' : 'CORPORATE SPECIMEN REGISTER'}
        </span>
        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-brand-blue dark:text-white mb-4">
          {isRtl ? 'سجل المنتجات الفاخرة لتصدير الجرانيت والمعادن والجمشت والياقوت' : 'Exquisite B2B Material Registry'}
        </h1>
        <div className="w-16 h-1 bg-brand-gold mx-auto mb-6 rounded" />
        <p className="text-gray-600 dark:text-slate-300 font-light leading-relaxed">
          {isRtl 
            ? 'نصنف منتجاتنا الجيولوجية إلى ثلاث فئات سيادية: الأحجار الكريمة النادرة للمجموعات والمجوهرات، المعادن والفلز الخام الصناعية، وحجر البناء المعماري.' 
            : 'Explore our categorised natural minerals. All commodities undergo professional spectroscopic validation with accredited certificates of origin.'}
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

      {/* Grid of B2B Mineral Products with Viewport Entrance Animation */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
      >
        {productCategories.map((prod, index) => (
          <motion.div 
            key={index} 
            variants={itemVariants}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className={`relative p-8 rounded border border-gray-150 dark:border-white/[0.08] flex flex-col justify-between overflow-hidden hover:border-brand-gold/50 transition-all duration-300 shadow-sm hover:shadow-md ${prod.color} ${isRtl ? 'text-right' : 'text-left'}`}
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="text-xs px-2.5 py-1 bg-brand-blue/5 dark:bg-white/[0.05] text-brand-blue dark:text-slate-200 rounded border border-brand-blue/10 dark:border-white/[0.08] font-mono font-medium uppercase tracking-wider">
                  {prod.grade}
                </span>
                <Gem className="w-6 h-6 text-brand-gold animate-pulse" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-brand-blue dark:text-white mb-3">
                {isRtl ? prod.nameAr : prod.nameEn}
              </h3>
              <p className="text-gray-600 dark:text-slate-350 text-sm leading-relaxed mb-6 font-light">
                {isRtl ? prod.descAr : prod.descEn}
              </p>
            </div>
            
            <div className="pt-6 border-t border-gray-200/60 dark:border-white/[0.08] flex items-center justify-between text-xs font-semibold text-brand-blue/80 dark:text-slate-200">
              <span className="text-brand-gold">{isRtl ? 'طلب عينة وتفاصيل التحليل' : 'Request Certified Sample'}</span>
              <div className="flex items-center gap-1">
                <span>{isRtl ? 'تواصل معنا' : 'Enquire'}</span>
                {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
