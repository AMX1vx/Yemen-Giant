import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Award, Shield, CheckCircle, Compass, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutUs() {
  const { t, isRtl } = useLanguage();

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
      
      {/* Scroll-Activated Main Header Wrapper */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={itemVariants}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="text-brand-gold font-mono text-xs uppercase tracking-widest block mb-2 font-bold">
          {isRtl ? 'إرث جيولوجي تليد' : 'Ancient Heritage & Stewardship'}
        </span>
        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-brand-blue dark:text-white mb-4">
          {isRtl ? 'عن الشركة وتاريخ التأسيس' : 'About Our Corporate Entity'}
        </h1>
        <div className="w-16 h-1 bg-brand-gold mx-auto mb-6 rounded" />
        <p className="text-gray-600 dark:text-slate-300 font-light leading-relaxed">
          {isRtl 
            ? 'تأسست شركة اليمن جاينت ستون لتكون الجسر الموثوق لتصدير المكنونات المعدنية اليمنية البازلتية العتيقة والأحجار النفيسة والرخام الفخم لكبار المشترين الدوليين.' 
            : 'Yemen Giant Stone Co. Ltd. acts as a strategic sovereign and B2B corridor exporting Yemeni ores, structural aggregates, pristine agates, and mineral deposits to international trading centers.'}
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

      {/* Grid Features with Staggered Viewport Scroll Motion */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16"
      >
        {/* Left column / text */}
        <motion.div 
          variants={itemVariants} 
          className={`space-y-6 ${isRtl ? 'order-1 md:order-2 text-right' : 'order-2 md:order-1 text-left'}`}
        >
          <h2 className="text-2xl font-serif font-bold text-brand-blue dark:text-white">
            {isRtl ? 'رسالتنا للمجتمع الدولي للثروات الطبيعية' : 'Sovereign Mining and Export Standards'}
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed">
            {isRtl 
              ? 'إننا نطبق أقصى معايير الموثوقية الصناعية والتحقق الجيولوجي في استخراج أحجار العقيق، والمرو، وخامات النحاس والذهب والزنك، سائلين التنمية والعدالة التنافسية لشركائنا وعمالنا على حد سواء.' 
              : 'Our objective remains the structural supply safety of rich volcanic ores. By adhering to international ecological protocols and utilizing the native expertise of Yemen\'s master prospectors, we secure pristine materials.'}
          </p>
          
          <div className="pt-6 border-t border-gray-150 dark:border-white/[0.08] grid grid-cols-2 gap-4">
            <div>
              <span className="block text-2xl font-bold font-serif text-brand-gold">100%</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">{isRtl ? 'شهادة منشأ معتمد' : 'Certified Origin'}</span>
            </div>
            <div>
              <span className="block text-2xl font-bold font-serif text-brand-gold">B2B</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">{isRtl ? 'قنوات شحن ميسرة' : 'Direct Wholesale Channels'}</span>
            </div>
          </div>
        </motion.div>

        {/* Right column / visual card with scroll entrance of its own */}
        <motion.div 
          variants={itemVariants}
          className={`p-8 bg-brand-blue dark:bg-slate-900 text-white rounded-lg shadow-xl relative overflow-hidden min-h-[300px] flex flex-col justify-between border border-white/[0.05] dark:border-white/[0.08] ${isRtl ? 'order-2 md:order-1' : 'order-1 md:order-2'}`}
        >
          <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-brand-gold/15 dark:bg-brand-gold/5 rounded-full blur-2xl pointer-events-none" />
          <Award className="w-12 h-12 text-brand-gold animate-pulse" />
          <div>
            <span className="block text-xs uppercase tracking-widest text-brand-gold mb-2 font-mono font-bold">Core Pillar</span>
            <p className="font-serif text-lg leading-relaxed text-slate-100">
              {isRtl 
                ? 'ثروات يمنية عريقة مستخرجة بأمان ومصنفة بعناية فائقة لتلائم فلك الرخام الفخم ورغبة المقتنين.' 
                : 'Yemeni natural assets classified with microscopic exactness, ensuring supreme grade standard for structural and precious mineral markets.'}
            </p>
          </div>
        </motion.div>
      </motion.div>

    </div>
  );
}
