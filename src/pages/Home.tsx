import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  ArrowRight, 
  ArrowLeft, 
  Shield, 
  Globe, 
  Award, 
  Check, 
  Layers, 
  Send, 
  ClipboardCheck, 
  Gem 
} from 'lucide-react';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const { t, isRtl } = useLanguage();
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Elegant background parallax effect using GSAP context for safe component teardown
    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>('.parallax-bg');
      targets.forEach((bg) => {
        const speed = bg.getAttribute('data-speed') ? parseFloat(bg.getAttribute('data-speed')!) : 0.15;
        gsap.to(bg, {
          y: -120 * speed,
          ease: "none",
          scrollTrigger: {
            trigger: bg,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // B2B Active Selection State Manager
  const [selectedRock, setSelectedRock] = useState<'opal' | 'aventurine' | 'malachite' | 'pumice'>('opal');
  const [inquiryVolume, setInquiryVolume] = useState<'sample' | 'lcl' | 'fcl' | 'contract'>('lcl');
  const [destinationMarket, setDestinationMarket] = useState('Europe');
  const [copied, setCopied] = useState(false);

  // Specifications model matching the attached images of Yemeni minerals
  const rocksData = {
    opal: {
      id: "opal",
      nameEn: "Yemeni Precious Fire Opals (Cabochon & Raw)",
      nameAr: "الأوبال الناري وعقيق الأوبال متعدد الأقسام",
      tagEn: "Iridescent Silica Micro-Spheroids",
      tagAr: "خلايا السليكا المجهرية القزحية",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800",
      descriptionEn: "Directly matching the premium flashing multi-toned cabochons. Exhibits breathtaking colors inside and a 99.8% structural integrity factor.",
      descriptionAr: "شحنات مطابقة تماماً للقطع المصقولة بيضاوية اللون وعالية البريق الفوسفوري من العقيق الناري النادر المستخرج من تجاويف صخور البازلت بمنطقة ذمار.",
      hardness: "6.0 - 6.5 on Mohs Scale",
      composition: "Hydrated Amorphous Silica Matrix (SiO2·nH2O)",
      density: "2.15 g/cm³ Refractive High Density",
      locationEn: "Dhamar Volcanic Bed deposits, Yemen",
      locationAr: "مكامن ذمار وحقول البازلت البركانية، اليمن",
      assayCertificate: "Sovereign Geological Association #OPA-2026-99"
    },
    aventurine: {
      id: "aventurine",
      nameEn: "Yemeni Green Aventurine & Jadeite Blocks",
      nameAr: "اليشم الأخضر والأفينتورين البركاني الخام",
      tagEn: "Chromium-Fuchsite Fused Quartzite",
      tagAr: "الكوارتزيت الطبيعي الملتحم بالكروم",
      image: "https://images.unsplash.com/photo-1626847037657-fd3622613ce3?auto=format&fit=crop&q=80&w=800",
      descriptionEn: "Glistening pale-green blocks matching the attached raw specimens. Displaying beautiful waxy luster and exceptional carving density.",
      descriptionAr: "كتل حجرية مسطحة ملساء وحبيبات بلورية خضراء متناسقة شديدة الكثافة، مستخدمة بكثرة في مجالات الزينة الفائقة وتشييد التحف المعمارية الخالدة.",
      hardness: "6.5 - 7.0 on Mohs Scale",
      composition: "Silicon Dioxide with Fuchsite Mica Inclusions",
      density: "2.65 g/cm³ Structural Compressive Uniform",
      locationEn: "Saba' (Marib) and Abyan Basins, Yemen",
      locationAr: "حوض سبأ (مأرب) وسلاسل جبال أبين التكتونية، اليمن",
      assayCertificate: "Federal Specimen Lab Verification #JAD-2026-X8"
    },
    malachite: {
      id: "malachite",
      nameEn: "Yemeni Green Malachite & Chalcocite Copper Ore",
      nameAr: "خام النحاس المالاكيت الأخضر العتيق",
      tagEn: "Basic Copper Carbonate Crystalline",
      tagAr: "كربونات النحاس القاعدية الليفية",
      image: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&q=80&w=800",
      descriptionEn: "Highly concentrated green copper ore matrices directly inspired by the rich turquoise/green attached raw rocks.",
      descriptionAr: "خام نحاسي ليفي فائق الصبغة بلون أخضر زمردي خلاب، مستخرج من مكامن الصخور الرسوبية والمتحولة الكبرى في محافظة حضرموت.",
      hardness: "3.5 - 4.0 on Mohs Scale (Concentrate Grade)",
      composition: "Cu2CO3(OH)2 with over 55% elemental Cu extractability",
      density: "3.90 g/cm³ Heavy Metal Complex",
      locationEn: "Hadhramaut Valley and Nihm Ore Formations, Yemen",
      locationAr: "وادي حضرموت وسلاسل جبال نهم المحاطة بالخيوط المعدنية، اليمن",
      assayCertificate: "BS EN Standard Compliance Certified #COP-YEM-77"
    },
    pumice: {
      id: "pumice",
      nameEn: "White Active Volcanic Pumice & Zeolite Rocks",
      nameAr: "حجر الخفاف البركاني والزيوليت النقي",
      tagEn: "Highly Vesicular Pyrochemical Matrix",
      tagAr: "الزجاج البركاني المسامي مفرغ الخلايا",
      image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=800",
      descriptionEn: "Porous light grey/white stones representing raw active volcanic foam beds, perfect for international filtration, abrasive, and heat barrier applications.",
      descriptionAr: "عينات بيضاء وبيضاء رمادية مسامية خفيفة الوزن للغاية غنية بالفجوات الهوائية وتعد الأفضل دولياً للاستخدامات الصناعية والحرارية الدقيقة ومصافي المياه.",
      hardness: "5.5 - 6.0 (Abrasive Friction Metric)",
      composition: "Amorphous Alumino-Silicates with micro-matrix porosity",
      density: "0.25 - 0.90 g/cm³ Floating Super-Light",
      locationEn: "Harra of Arhab and Shu'b Volcanic Fields, Yemen",
      locationAr: "حقول أرحب وحرة الشعب البركانية الفتية، اليمن",
      assayCertificate: "ASTM Quality Control Seal #PUM-YEM-202"
    }
  };

  const handleWhatsAppRedirect = () => {
    const activeRock = rocksData[selectedRock];
    const rockName = isRtl ? activeRock.nameAr : activeRock.nameEn;
    const volText = {
      sample: "Sample Specimen Box (علبة عينة ملموسة لاختبار المواصفات)",
      lcl: "LCL Cargo - Less than Container Load (شحن بحري حمولة جزئية)",
      fcl: "FCL Cargo - Full Container Load (شحن بحري حاوية كاملة)",
      contract: "Annual Long-term Wholesale Contract (عقد توريد سنوي منتظم)"
    }[inquiryVolume];

    const messageText = `Hello Yemen Giant Stone Export B2B Procurement Office,
I am looking at this verified product specimen:
- Material Category: ${rockName}
- Target Shipment Volume: ${volText}
- Destination Market Hub: ${destinationMarket}
Please share with us the chemical assay sheets (SGS), the export licensing manifest, and quote CIF prices.`;

    const encodedText = encodeURIComponent(messageText);
    window.open(`https://wa.me/967770000000?text=${encodedText}`, '_blank', 'noreferrer');
  };

  const currentRock = rocksData[selectedRock];

  // Motion animation presets
  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, ease: "easeOut" as const } 
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: "easeOut" as const } 
    }
  };

  return (
    <div id="home-page" ref={pageRef} className="snap-y snap-proximity relative bg-[#FAF9F6] text-slate-800 dark:bg-[#030611] dark:text-gray-150 transition-colors duration-300 min-h-screen pt-20 overflow-y-auto overflow-x-hidden">
      
      {/* --- SECTION 1: EXEC HERO (WITH SCROLL MOTION) --- */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.8 }}
        className="snap-section relative overflow-hidden py-16 md:py-24 px-6 border-b border-gray-200/50 dark:border-white/[0.05]"
      >
        <div className="absolute inset-0 bg-radial-gradient from-amber-500/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-brand-gold/10 dark:bg-brand-gold/5 rounded-full blur-3xl pointer-events-none parallax-bg" data-speed="0.25" />
        <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-slate-200/50 dark:bg-slate-900/20 rounded-full blur-3xl pointer-events-none parallax-bg" data-speed="0.12" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content Text */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-brand-gold/15 dark:bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-[11px] uppercase tracking-widest font-semibold">
              <Award className="w-4 h-4 text-brand-gold" />
              <span>{t.heroTagline}</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              {isRtl ? (
                <span className="font-arabic block leading-snug">{t.heroTitle}</span>
              ) : (
                <span>{t.heroTitle}</span>
              )}
            </h1>

            <p className="text-slate-600 dark:text-slate-300 text-base md:text-lg font-light leading-relaxed max-w-2xl">
              {t.heroSubTitle}
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5 font-semibold">
                <Shield className="w-4 h-4 text-brand-gold animate-pulse" />
                SGS / ISO Assayed
              </span>
              <span className="text-slate-300 dark:text-white/10">|</span>
              <span className="flex items-center gap-1.5 font-semibold">
                <Globe className="w-4 h-4 text-brand-gold" />
                Dual Sea Port Transit (Aden & Mukalla)
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 max-w-xl">
              <button
                onClick={handleWhatsAppRedirect}
                className="flex-1 px-8 py-4 bg-brand-gold hover:bg-brand-gold-hover text-brand-blue dark:text-slate-900 font-bold rounded shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm uppercase tracking-wide cursor-pointer"
              >
                <span>{t.heroCTA}</span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
              
              <a
                href="#specimen-catalog"
                className="flex-1 px-8 py-4 bg-white dark:bg-white/[0.04] text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-white/[0.07] justify-center transition-all duration-200 text-sm font-semibold rounded border border-gray-200 dark:border-white/[0.12] flex items-center gap-1.5"
              >
                <span>{isRtl ? 'عرض كشف العينات المرفقة' : 'Inspect Sourced Specimen'}</span>
              </a>
            </div>
          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="bg-white dark:bg-[#070b15] p-4 rounded-lg border border-gray-200/70 dark:border-white/[0.08] shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/10 rounded-full blur-xl pointer-events-none" />
              
              <div className="relative aspect-[4/3] max-w-sm mx-auto rounded overflow-hidden shadow">
                <img 
                  src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800"
                  alt="Yemeni Genuine Agate Opals"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="mt-4 flex justify-between items-center text-xs font-mono">
                <div>
                  <span className="text-slate-400 block uppercase text-[9px]">Outbound Cargo Code</span>
                  <span className="text-slate-800 dark:text-brand-gold font-bold">YEM-OPI-2026</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 block uppercase text-[9px]">Yemen Port Authority</span>
                  <span className="text-slate-800 dark:text-slate-200 font-bold font-arabic">وزارة النفط والمعادن</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/[0.04] text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                {isRtl 
                  ? 'نموذج مصور حقيقي مطابق للأوبال الفاخر والعقيق المكتشف بأعالي مرتفعات ذمار بدون معالجة حرارية.' 
                  : 'Genuine photographic representation matching the fire opal deposits sourced directly from Dhamar volcanic bed fissures.'}
              </div>
            </div>
          </div>

        </div>

        {/* Scroll Down Animated Indicator */}
        <div 
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer z-10 transition-opacity duration-300 hover:opacity-80 select-none hidden md:flex"
          onClick={() => {
            const nextSec = document.getElementById('specimen-catalog');
            if (nextSec) {
              nextSec.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        >
          <span className="text-[9px] font-mono tracking-widest text-slate-400 dark:text-slate-500 uppercase font-bold">Scroll Down</span>
          <motion.div 
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-1.5 h-6 rounded-full bg-brand-gold/60 dark:bg-brand-gold/40 flex justify-center p-0.5"
          >
            <div className="w-0.5 h-1.5 rounded-full bg-brand-gold" />
          </motion.div>
        </div>
      </motion.section>

      {/* --- SECTION 2: B2B METRICS STRIP (WITH VIEWPORT SCROLL STAGGER) --- */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={containerVariants}
        className="snap-section py-12 bg-white dark:bg-[#060914] border-b border-gray-200/50 dark:border-white/[0.04] transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <motion.div variants={itemVariants} className={`space-y-2 p-2 ${isRtl ? 'text-right border-r-0 lg:border-l' : 'text-left lg:border-r'} border-gray-150 dark:border-white/[0.06]`}>
            <div className="text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white">99.8%</div>
            <div className="text-[10px] font-mono text-brand-gold uppercase tracking-wider font-bold">Assayed Silica Matrix</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Prismatic structural quartz and precious Agates of sovereign standard purity.</p>
          </motion.div>

          <motion.div variants={itemVariants} className={`space-y-2 p-2 ${isRtl ? 'text-right border-r-0 lg:border-l' : 'text-left lg:border-r'} border-gray-150 dark:border-white/[0.06]`}>
            <div className="text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white">ISO & ASTM</div>
            <div className="text-[10px] font-mono text-brand-gold uppercase tracking-wider font-bold">Guaranteed Compliance</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Under constant assay and certification logs with Federal mineral bureaus.</p>
          </motion.div>

          <motion.div variants={itemVariants} className={`space-y-2 p-2 ${isRtl ? 'text-right border-r-0 lg:border-l' : 'text-left lg:border-r'} border-gray-150 dark:border-white/[0.06]`}>
            <div className="text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white">FOB & CIF</div>
            <div className="text-[10px] font-mono text-brand-gold uppercase tracking-wider font-bold">Secure Customs Clearing</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Licensed export channels with direct access to shipping manifests.</p>
          </motion.div>

          <motion.div variants={itemVariants} className={`space-y-2 p-4 ${isRtl ? 'text-right' : 'text-left'}`}>
            <div className="text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white">Direct Channel</div>
            <div className="text-[10px] font-mono text-brand-gold uppercase tracking-wider font-bold">Sovereign B2B Mining</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Bypassing third-party brokers, direct from the volcanic reserves of Yemen.</p>
          </motion.div>

        </div>
      </motion.section>

      {/* --- SECTION 3: SPECIMEN CATALOGUE (WITH STAGGERED INTRO ON SCROLL) --- */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={containerVariants}
        id="specimen-catalog" 
        className="snap-section py-20 px-6 max-w-7xl mx-auto"
      >
        <motion.div variants={itemVariants} className="text-center mb-16 max-w-3xl mx-auto space-y-3">
          <span className="text-brand-gold font-mono text-xs uppercase tracking-widest block font-bold">
            {isRtl ? 'بوابة التحقق ونظرة عامة على المكنون' : 'VERIFIED ROCK CATEGORIES & ATTACHED SPECIMENS'}
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-950 dark:text-white">
            {isRtl ? 'سجل عينات الصخور النفيسة والخامات الصناعية المرفقة' : 'The Sourced Specimen & Rare Ore Register'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-light text-sm md:text-base leading-relaxed">
            {isRtl 
              ? 'نهدي شركاء التعدين ورجال الأعمال كشفاً فحصياً موثقاً لمجموعة الأحجار المرفقة لمطابقة متطلبات تصنيع المجوهرات، أو الشحنات الإنشائية الثقيلة.' 
              : 'Detailed analysis of the genuine, highly aesthetic rocks presented in our workspace. Every block can be custom ordered with direct export assays.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(rocksData).map(([key, item]) => {
            const isSelected = selectedRock === key;
            return (
              <motion.div 
                key={key}
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                onClick={() => setSelectedRock(key as any)}
                className={`group bg-white dark:bg-white/[0.03] rounded-lg border p-5 cursor-pointer hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${
                  isSelected 
                    ? 'border-brand-gold ring-1 ring-brand-gold' 
                    : 'border-gray-200 dark:border-white/[0.08] hover:border-brand-gold/40'
                }`}
              >
                <div>
                  <div className="aspect-[16/10] max-h-36 w-full rounded overflow-hidden mb-4 relative shadow-inner">
                    <img 
                      src={item.image} 
                      alt={item.nameEn}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 right-2 bg-slate-900/80 text-white font-mono text-[9px] px-2 py-0.5 rounded tracking-wide">
                      {item.hardness.split(' ')[0]} Mohs
                    </div>
                  </div>

                  <h3 className="font-serif font-semibold text-lg text-slate-900 dark:text-white mb-2 group-hover:text-brand-gold transition-colors">
                    {isRtl ? item.nameAr : item.nameEn}
                  </h3>
                  
                  <p className="text-xs text-slate-400 dark:text-slate-400 font-mono mb-3 uppercase tracking-wider">
                    {isRtl ? item.tagAr : item.tagEn}
                  </p>

                  <p className="text-slate-500 dark:text-slate-300 text-xs leading-relaxed font-light mb-4 line-clamp-3">
                    {isRtl ? item.descriptionAr : item.descriptionEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-white/[0.04] flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-400">Specimen Focus</span>
                  <span className="text-brand-gold font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                    {isRtl ? 'افحص التحليل ←' : 'View Assay →'}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* --- SECTION 4: PROCUREMENT SPECIAL PANEL (ON SCROLL INTRO) --- */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={sectionVariants}
        className="snap-section py-20 px-6 bg-white dark:bg-[#060914] border-t border-b border-gray-200/50 dark:border-white/[0.04] transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-12 max-w-3xl mx-auto space-y-2">
            <span className="text-brand-gold font-mono text-xs uppercase tracking-widest font-bold block">
              {isRtl ? 'محاكاة وإعداد طلبات التوريد المعتمدة' : 'B2B ASSAY INTEGRATOR'}
            </span>
            <h2 className="text-3xl font-serif font-bold text-slate-950 dark:text-white">
              {isRtl ? 'استعراض ورقة التحليل الكيميائي لعينات الصخور المرفقة' : 'Custom Assay & Specs Delivery Module'}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-light">
              {isRtl 
                ? 'حدد أي عينة من الصخور المرفقة واستكشف المعايير قبل إرسال الفحص مباشرة إلى مكتب التصدير.' 
                : 'Configure desired shipment volume and target customs trade zone to compile a draft dispatch manifest.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4">
            
            {/* Action Configuration Panel */}
            <div className="lg:col-span-12 xl:col-span-5 bg-slate-50 dark:bg-white/[0.02] rounded-lg border border-gray-200/80 dark:border-white/[0.08] p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-brand-gold uppercase block font-mono">
                    {isRtl ? '١. حدد عينة الصخور المطلوبة' : '1. Target Sourced Category'}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(rocksData).map(([key, item]) => (
                      <button
                        key={key}
                        onClick={() => setSelectedRock(key as any)}
                        className={`px-3 py-2.5 text-xs font-semibold rounded text-center border transition-all cursor-pointer ${
                          selectedRock === key 
                            ? 'border-brand-gold bg-brand-gold/15 text-brand-blue dark:text-brand-gold' 
                            : 'border-gray-200 dark:border-white/[0.08] bg-white dark:bg-transparent hover:bg-slate-100 dark:hover:bg-white/[0.03] text-slate-600 dark:text-gray-300'
                        }`}
                      >
                        {isRtl ? item.nameAr.split(' ')[0] : item.nameEn.split(' ')[1] || item.nameEn}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-brand-gold uppercase block font-mono">
                    {isRtl ? '٢. حجم ومقدار شحنة الحمولة' : '2. Cargo Bulk Threshold'}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'sample', labelEn: 'Specimen sample', labelAr: 'علبة عينة اختبار' },
                      { id: 'lcl', labelEn: 'LCL Cargo (Ocean)', labelAr: 'حمولة بحرية جزئية' },
                      { id: 'fcl', labelEn: 'FCL Cargo (Container)', labelAr: 'شحن حاوية كاملة' },
                      { id: 'contract', labelEn: 'Annual Agreement', labelAr: 'اتفاقية توريد دورية' }
                    ].map((btn) => (
                      <button
                        key={btn.id}
                        onClick={() => setInquiryVolume(btn.id as any)}
                        className={`p-2.5 rounded text-center border transition-all cursor-pointer text-xs font-medium ${
                          inquiryVolume === btn.id 
                            ? 'border-slate-800 dark:border-brand-gold bg-slate-800 dark:bg-brand-gold/15 text-white dark:text-brand-gold' 
                            : 'border-gray-200 dark:border-white/[0.08] bg-white dark:bg-transparent hover:bg-slate-100 dark:hover:bg-white/[0.03] text-slate-500 dark:text-gray-400'
                        }`}
                      >
                        {isRtl ? btn.labelAr : btn.labelEn}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-brand-gold uppercase block font-mono">
                    {isRtl ? '٣. مرافئ وسفن الوصول الجمركية' : '3. Designated Customs Port'}
                  </span>
                  <select 
                    value={destinationMarket} 
                    onChange={(e) => setDestinationMarket(e.target.value)}
                    className="w-full px-3 py-3 text-xs bg-white dark:bg-[#030611] border border-gray-200 dark:border-white/[0.12] rounded text-slate-700 dark:text-slate-300 font-semibold focus:ring-1 focus:ring-brand-gold outline-none"
                  >
                    <option value="Europe Ports">Rotterdam / Antwerp Port (European Customs)</option>
                    <option value="Asia Pacific Ports">Singapore / Yokohama Terminal (Asia-Pacific)</option>
                    <option value="North American Terminals">Houston / New York Harbor (North America)</option>
                    <option value="GCC Duty Terminals">Jebel Ali Port / Jeddah Harbor (Gulf Region)</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleWhatsAppRedirect}
                className="w-full py-4 bg-brand-blue dark:bg-brand-gold hover:bg-slate-800 dark:hover:bg-brand-gold-hover text-white dark:text-slate-900 font-bold rounded shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm uppercase cursor-pointer"
              >
                <Send className="w-4 h-4 text-brand-gold dark:text-slate-900" />
                <span>{isRtl ? 'توليد وإرسال الاستفسار المباشر' : 'Submit Target Specs to B2B desk'}</span>
              </button>
            </div>

            {/* Assay Realtime Terminal Mock */}
            <div className="lg:col-span-12 xl:col-span-7 bg-slate-900 text-white rounded-lg border border-slate-800 p-6 md:p-8 flex flex-col justify-between shadow-xl relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none" />
              
              <div>
                <div className="flex justify-between items-center border-b border-white/[0.08] pb-4 mb-6">
                  <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>SPECTROSCOPY ASSAY VERIFIED</span>
                  </div>
                  <span className="text-[10px] font-mono text-brand-gold border border-brand-gold/30 px-2 py-0.5 rounded">
                    {t.registeredOffice.split('/')[0]}
                  </span>
                </div>

                <div className={`space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Specimen Sourced Name</span>
                    <p className="text-xl font-serif font-bold text-white mt-0.5">
                      {isRtl ? currentRock.nameAr : currentRock.nameEn}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-white/[0.05]">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase block">Mohs Relative Hardness</span>
                      <span className="text-sm font-semibold text-white mt-0.5 block">{currentRock.hardness}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase block">Physical Density Metric</span>
                      <span className="text-sm font-semibold text-brand-gold mt-0.5 block">{currentRock.density}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-white/[0.05]">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase block">Geochemical Composition</span>
                      <span className="text-sm font-semibold text-slate-200 mt-0.5 block font-mono">{currentRock.composition}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase block">Assay Certificate Code</span>
                      <span className="text-sm font-semibold text-brand-gold mt-0.5 block font-mono">{currentRock.assayCertificate}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-white/[0.05]">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase block">Mining Province Basin</span>
                      <span className="text-sm font-semibold text-slate-200 mt-0.5 block">{isRtl ? currentRock.locationAr : currentRock.locationEn}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase block">Freight Transit Terminals</span>
                      <span className="text-sm font-semibold text-slate-200 mt-0.5 block">Port of Aden (YEA) & Mukalla</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[11px] text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <ClipboardCheck className="w-4 h-4 text-brand-gold" />
                  <span>SGS INDEPENDENT SPECTRAL VERIFY COMPLIANT</span>
                </div>
                
                <button 
                  onClick={() => {
                    const blockText = `Material: ${isRtl ? currentRock.nameAr : currentRock.nameEn}\nHardness: ${currentRock.hardness}\nDensity: ${currentRock.density}\nComposition: ${currentRock.composition}\nGeological Origin: ${currentRock.locationEn}\nCert Code: ${currentRock.assayCertificate}`;
                    navigator.clipboard.writeText(blockText);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all text-[10px] font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Layers className="w-3.5 h-3.5" />}
                  {copied ? (isRtl ? 'تم نسخ المعايير!' : 'Assay Copied!') : (isRtl ? 'نسخ ورقة الخصائص الكيميائية' : 'Copy specs to Clipboard')}
                </button>
              </div>
            </div>

          </div>
        </div>
      </motion.section>

      {/* --- SECTION 5: GOVERNANCE PANEL (ON SCROLL INTRO) --- */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={sectionVariants}
        className="snap-section py-20 px-6 max-w-7xl mx-auto border-t border-gray-200/50 dark:border-white/[0.04] transition-colors duration-300"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className={`${isRtl ? 'text-right' : 'text-left'} space-y-6`}>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#ded2bc]/30 text-slate-800 dark:text-brand-gold text-[10px] font-mono uppercase tracking-widest font-bold">
              <Shield className="w-3.5 h-3.5 text-brand-gold" />
              <span>Federal Mineral Quality Sourcing</span>
            </div>
            
            <h2 className="text-3xl font-serif font-bold text-slate-950 dark:text-white leading-tight">
              {isRtl ? 'التوريد الجيولوجي المعتمد تحت مظلة وزارة النفط والمعادن' : 'Assayed Origin Sourcing via State Frameworks'}
            </h2>
            
            <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base font-light leading-relaxed">
              {isRtl 
                ? 'تخضع كافة شحناتنا لإجراءات وزارة النفط والمعادن والشركة الجيولوجية اليمنية المعتمدة، مما يؤمن إخراج مقتنياتنا وصادراتنا من كتل وحبيبات برخص جمركية دولية وشهادات تسجيل منشأ متكاملة.' 
                : 'All outbound gemstone specimens and raw mining aggregates pass through rigid state inspection matrices. Our direct coordinate frameworks permit continuous export tracking logs for international brokerages and corporate construction developers.'}
            </p>

            <div className="pt-4 border-t border-slate-200/50 dark:border-white/[0.05] grid grid-cols-2 gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5 font-semibold">
                <Check className="text-brand-gold w-4 h-4 flex-shrink-0" />
                <span>Dual Ports cleared (Aden)</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold">
                <Check className="text-brand-gold w-4 h-4 flex-shrink-0" />
                <span>No microscopic fracture matrices</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-white/[0.02] border border-gray-200/80 dark:border-white/[0.08] p-8 rounded-lg space-y-6">
            <span className="text-[11px] font-mono text-brand-gold uppercase tracking-widest block font-bold">Export Compliance Standards</span>
            
            <div className="space-y-4 font-sans text-sm text-slate-600 dark:text-slate-300">
              <div className="flex justify-between border-b border-gray-200/60 dark:border-white/[0.03] pb-2">
                <span className="font-semibold text-slate-900 dark:text-white">Assay Standard:</span>
                <span className="font-mono text-xs">SGS Quality Certificate</span>
              </div>
              <div className="flex justify-between border-b border-gray-200/60 dark:border-white/[0.03] pb-2">
                <span className="font-semibold text-slate-900 dark:text-white">Moisture Criteria:</span>
                <span className="font-mono text-xs">&lt; 0.12% Atmospheric Dry</span>
              </div>
              <div className="flex justify-between border-b border-gray-200/60 dark:border-white/[0.03] pb-2">
                <span className="font-semibold text-slate-900 dark:text-white">Shipping Incoterms:</span>
                <span className="font-mono text-xs">FOB Port of Aden / CIF Custom</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="font-semibold text-slate-900 dark:text-white">Licensing Clearance:</span>
                <span className="text-emerald-650 dark:text-emerald-400 font-bold font-mono text-xs">Approved Sovereign Hub</span>
              </div>
            </div>

            <div className="pt-2">
              <button 
                onClick={handleWhatsAppRedirect}
                className="w-full py-3.5 bg-brand-gold hover:bg-brand-gold-hover text-brand-blue dark:text-slate-900 font-bold rounded text-xs uppercase tracking-wider transition-all cursor-pointer text-center block"
              >
                {isRtl ? 'طلب عينات مخصصة للتحقق المصنعي' : 'Initiate B2B Dispatch manifest'}
              </button>
            </div>
          </div>

        </div>
      </motion.section>

    </div>
  );
}
