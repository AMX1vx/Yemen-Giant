import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { 
  Search, 
  X, 
  ArrowRight, 
  Sparkles, 
  Gem, 
  FileText, 
  Settings, 
  ArrowUpRight,
  TrendingUp,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchItem {
  id: string;
  type: 'page' | 'product' | 'specimen';
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  targetUrl: string;
  categoryEn: string;
  categoryAr: string;
  extraMeta?: string;
}

const INDEXED_DATABASE: SearchItem[] = [
  // Site Pages
  {
    id: 'page-home',
    type: 'page',
    titleEn: 'Home Page & B2B Mining Hub',
    titleAr: 'الصفحة الرئيسية ومركز التعدين الاستراتيجي',
    descEn: 'Introduction to Yemen Giant Stone Co. Sourcing, geological reserves, B2B metrics, and certified quarry clearance details.',
    descAr: 'المقدمة التعريفية لشركة اليمن جاينت ستون، مخزوناتنا الجيولوجية، مؤشرات التبادل التجاري، وبيانات التخليص الرسمي لموانئ التصدير.',
    targetUrl: '/',
    categoryEn: 'Navigation',
    categoryAr: 'التنقل'
  },
  {
    id: 'page-about',
    type: 'page',
    titleEn: 'About Us & Sovereign Mining Heritage',
    titleAr: 'من نحن - الإرث السيادي لتعدين الأحجار الكريمة والكتل الصخرية',
    descEn: 'Learn more about our core capabilities, geological survey logistics, strict ISO quality validation, and corporate philosophy.',
    descAr: 'تعرف على إمكانياتنا الجيولوجية ومرافق الفحص الفنية، والتزامنا بضمان المنشأ والجودة الدولية وفق المعايير العالمية.',
    targetUrl: '/about',
    categoryEn: 'Navigation',
    categoryAr: 'التنقل'
  },
  {
    id: 'page-services',
    type: 'page',
    titleEn: 'Exploration Logistics & Architectural Services',
    titleAr: 'الخدمات اللوجستية والفحص والمسح الجيولوجي التخصصي',
    descEn: 'Spectroscopic validation audits, deep-mountain excavation support, customs clearances, and safe maritime shipping protocols.',
    descAr: 'خدمات الفحص المخبري الطيفي، ترخيص ونقل وقطع عينات جبل حفاش والبيضاء، تسيير الصادرات للمنافذ البحرية العالمية.',
    targetUrl: '/services',
    categoryEn: 'Navigation',
    categoryAr: 'التنقل'
  },
  {
    id: 'page-products',
    type: 'page',
    titleEn: 'B2B Material Registry & Raw Ores Catalog',
    titleAr: 'سجل المواد الخام والصادرات المعدنية والرخام',
    descEn: 'Explore our catalog of unheated AAA+ Agates, High-Purity Copper, Manganese Ores, and Monolithic Architectural Marble block units.',
    descAr: 'تصفح قائمتنا الشاملة من العقيق الطبيعي غير المعالج، خام النحاس والمنغنيز النقي، وكتل الرخام الكبرى فائقة الصلابة.',
    targetUrl: '/products',
    categoryEn: 'Navigation',
    categoryAr: 'التنقل'
  },
  {
    id: 'page-projects',
    type: 'page',
    titleEn: 'Prestige Case Studies & Luxury Applications',
    titleAr: 'دراسات الحالة للمشاريع المعمارية والقصور الرئاسية',
    descEn: 'Browse completed supply contracts in Zurich, Riyadh, London, Qatar, and Dubai showcasing precious stones on real luxury locations.',
    descAr: 'استعرض عقود التوريد التاريخية المنفذة في سويسرا، لندن، الرياض، دبي والدوحة لإبراز الأحجار الكريمة والرخام في البناء.',
    targetUrl: '/projects',
    categoryEn: 'Navigation',
    categoryAr: 'التنقل'
  },
  {
    id: 'page-contact',
    type: 'page',
    titleEn: 'Contact Us & Sample Allocation Requests',
    titleAr: 'اتصل بنا وقسم فرز العينات والمبيعات الدولية',
    descEn: 'Direct physical coordinates of regional facilities and certified chat channels with shipping clearance authorities.',
    descAr: 'احداثيات مقرات التخزين والمكاتب الإدارية الرسمية وقنوات المراسلة الآمنة مع فريق تسيير الصادرات الجيولوجية.',
    targetUrl: '/contact',
    categoryEn: 'Navigation',
    categoryAr: 'التنقل'
  },

  // Products
  {
    id: 'prod-agate',
    type: 'product',
    titleEn: 'Premium Royal Yemeni Agate (Aqeeq)',
    titleAr: 'العقيق اليماني الملكي الفاخر (شجري، مصور، كبدي)',
    descEn: 'Rare collector-grade single cabochons including Cherry Red (كبدي), Striped Onyx (مصور), and Moss Agate (شجري).',
    descAr: 'الفص اليمني الكبدي الملوكي، الشجري المتقاطع عالي الدقة، والمصور الأصلي المكتشف في مناجم آنس وحظران.',
    targetUrl: '/products',
    categoryEn: 'Products',
    categoryAr: 'المنتجات والبلورات',
    extraMeta: 'AAA+ grade, cabochons, gems, jewelry'
  },
  {
    id: 'prod-ores',
    type: 'product',
    titleEn: 'High-Purity Copper & Manganese Ores',
    titleAr: 'خامات النحاس والمنغنيز الصناعية المركزة',
    descEn: 'Raw concentrate rocks with 20% to 35% pure copper weight ratio ready for smelting and industrial purification.',
    descAr: 'خامات ترابية وثقيلة مركّزة في أكياس ضخمة للشحن الفوري لدعم الصناعات الثقيلة ومسابك الصهر الدولية.',
    targetUrl: '/products',
    categoryEn: 'Products',
    categoryAr: 'المنتجات والبلورات',
    extraMeta: 'ores, copper, manganese, mining reserves, industrial'
  },
  {
    id: 'prod-marble',
    type: 'product',
    titleEn: 'Architectural Marble Blocks & Granite',
    titleAr: 'كتل الرخام الكبرى والجرانيت وأحجار البناء الخارجي الفاخرة',
    descEn: 'Solid mountain monolith sections shaped for exterior facades, premium paving steps, and load-bearing pillars.',
    descAr: 'بلوكات صخرية ضخمة مستخرجة بأحدث المعدات لقص الكسوات الخارجية وصناعة الأسطح والأعمدة المعمارية الحصينة.',
    targetUrl: '/products',
    categoryEn: 'Products',
    categoryAr: 'المنتجات والبلورات',
    extraMeta: 'slabs, block, granite, travertine, marble, architectural stone'
  },
  {
    id: 'prod-quartz',
    type: 'product',
    titleEn: 'Quartz Crystals & Translucent Obsidian Ores',
    titleAr: 'بلورات الكوارتز النقية والسيليكا وحجر الأوبسيديان الزجاجي',
    descEn: '99.8% Pure Silica Specimen suited for technical quartz glass, semiconductors and luxury light-diffusing countertops.',
    descAr: 'بلورات نقية متبلورة وعروق السيليكا اللامعة المخصصة لمصانع طحن الزجاج الفريد وصناعة الأسلحة والتحف المصقولة.',
    targetUrl: '/products',
    categoryEn: 'Products',
    categoryAr: 'المنتجات والبلورات',
    extraMeta: 'silica, crystal, quartz, obsidian, glass substrate'
  },

  // Gallery Specimen case studies
  {
    id: 'specimen-obsidian',
    type: 'specimen',
    titleEn: 'The Obsidian Lounge - Backlit Golden Onyx',
    titleAr: 'ردهة الأوبسيديان - جدار الأونيكس الذهبي اليمني الشفاف',
    descEn: 'Translucent book-matched Yemeni golden onyx panels incorporating warm LED backlighting, completed in Zurich.',
    descAr: 'ألواح أونيكس يمني ذهبي مع خلفية إضاءة إل إي دي خافتة لإظهار تفاصيل التكوين الطبيعي، سويسرا.',
    targetUrl: '/projects',
    categoryEn: 'Luxury Case Study',
    categoryAr: 'المشاريع الفاخرة',
    extraMeta: 'Zurich, Switzerland, backlight, led, onyx, gold translucent'
  },
  {
    id: 'specimen-sovereign',
    type: 'specimen',
    titleEn: 'The Sovereign Lobby - Polished Alabaster Flooring',
    titleAr: 'البهو السيادي - أرضيات الألاباستر الأبيض اليمني الفاخر',
    descEn: 'Grand lobby entryways using immaculate white alabaster contrasted with dark marble frames, installed in Riyadh.',
    descAr: 'مدخل قصر إداري يدمج الألاباستر اليمني شديد البياض مع إطارات بازلت داكنة، الرياض.',
    targetUrl: '/projects',
    categoryEn: 'Luxury Case Study',
    categoryAr: 'المشاريع الفاخرة',
    extraMeta: 'Riyadh, Saudi Arabia, alabaster, white marble flooring'
  },
  {
    id: 'specimen-imperial',
    type: 'specimen',
    titleEn: 'Imperial Penthouse Suite - Royal Golden-Veined Marble',
    titleAr: 'جناح الإمبراطور السكني - كسوة وتلبيس الرخام الذهبي العروق',
    descEn: 'Floor-to-ceiling high-density marble tile work providing deep prestige reflections, built in London, UK.',
    descAr: 'حمامات فخمة وصالات مكسوة بالكامل برخام عروق الذهب ذي اللمعان المستمر الفاتن، لندن.',
    targetUrl: '/projects',
    categoryEn: 'Luxury Case Study',
    categoryAr: 'المشاريع الفاخرة',
    extraMeta: 'London, UK, penthouse, gold gold-veined marble'
  },
  {
    id: 'specimen-columns',
    type: 'specimen',
    titleEn: 'Royal Pavilion Entrance - Travertine Columns',
    titleAr: 'مدخل الجناح الملكي - أعمدة الترافرتين العملاقة المقاومة للمناخ',
    descEn: 'Monolithic climate-fade-resistant beige columns sourced from thermal deep mountain zones, deployed in Qatar.',
    descAr: 'أعمدة ضخمة تدعم واجهة رئيسية مصنعة من الترافرتين البيج عالي الكثافة لمقاومة الحرارة الشديدة، الدوحة.',
    targetUrl: '/projects',
    categoryEn: 'Luxury Case Study',
    categoryAr: 'المشاريع الفاخرة',
    extraMeta: 'Doha, Qatar, beige travertine columns, weathering proof'
  },
  {
    id: 'specimen-table',
    type: 'specimen',
    titleEn: 'Private Executive Chamber - Inlaid Agate Table',
    titleAr: 'طاولة مجلس إدارة الرئاسة الخاصة - مطعمة بالعقيق الكبدي اليمني الكروي',
    descEn: 'A high-contrast luxury 12-seat boardroom table containing hand-selected premium red and liver agate casted in optical resin, Dubai.',
    descAr: 'طاولة اجتماعات راقية تتسع لاثني عشر مقعداً مطعمة بفصوص العقيق الكبدي الطبيعي المصقول بدبى.',
    targetUrl: '/projects',
    categoryEn: 'Luxury Case Study',
    categoryAr: 'المشاريع الفاخرة',
    extraMeta: 'Dubai, UAE, board table, red agate, liver aqeeq, resin'
  }
];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const { isRtl } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto focus input on pop layout load
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Filtering Logic
  const filteredResults = INDEXED_DATABASE.filter((item) => {
    if (!query) return false;
    const cleanQuery = query.toLowerCase().trim();
    
    const titleMatch = (item.titleEn + ' ' + item.titleAr).toLowerCase().includes(cleanQuery);
    const descMatch = (item.descEn + ' ' + item.descAr).toLowerCase().includes(cleanQuery);
    const categoryMatch = (item.categoryEn + ' ' + item.categoryAr).toLowerCase().includes(cleanQuery);
    const extraMatch = item.extraMeta ? item.extraMeta.toLowerCase().includes(cleanQuery) : false;

    return titleMatch || descMatch || categoryMatch || extraMatch;
  });

  const handleItemClick = (targetUrl: string) => {
    onClose();
    navigate(targetUrl);
    // Smooth scroll page to top on click redirect
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const trendingQueries = [
    { labelEn: 'Onyx', labelAr: 'أونيكس', term: 'onyx' },
    { labelEn: 'Royal Agate', labelAr: 'عقيق ملكي', term: 'agate' },
    { labelEn: 'Copper Ore', labelAr: 'خام النحاس', term: 'copper' },
    { labelEn: 'Alabaster', labelAr: 'ألاباستر', term: 'alabaster' },
    { labelEn: 'Services', labelAr: 'الخدمات لشركاء', term: 'services' },
    { labelEn: 'Projects', labelAr: 'المشاريع المنفذة', term: 'projects' }
  ];

  // Utility to highlight mapped keyword matches
  const highlightMatch = (text: string, search: string) => {
    if (!search) return text;
    const parts = text.split(new RegExp(`(${search})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === search.toLowerCase() ? (
            <mark key={i} className="bg-brand-gold/30 text-brand-gold font-bold px-0.5 rounded">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment>
          {/* Backdrop screen */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[99999] cursor-pointer"
            id="search-overlay"
          />

          {/* Search modal frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-[10%] md:top-[15%] max-w-2xl mx-auto bg-white dark:bg-[#070b15] border border-gray-150 dark:border-white/[0.08] rounded-xl shadow-2xl z-[100000] overflow-hidden"
            id="search-modal-box"
          >
            {/* SEARCH CONTAINER HEADER */}
            <div className={`flex items-center gap-3 p-4 border-b border-gray-150 dark:border-white/[0.08] ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              <Search className="w-5 h-5 text-brand-blue dark:text-brand-gold shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isRtl ? 'ابحث عن عقيق، خام النحاس، رخام فخم، مواقع، أو دراسات حالة كبرى...' : 'Search for agate, onyx, marble blocks, copper, or case study...'}
                className={`w-full bg-transparent text-sm text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                id="search-modal-input"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 rounded bg-slate-100 dark:bg-slate-900 text-slate-400 hover:text-slate-200 transition-colors"
                  aria-label="Clear Search Input"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <span className="text-[10px] font-mono border border-gray-200 dark:border-white/[0.08] px-2 py-1 rounded text-slate-400 shrink-0 select-none hidden sm:inline">
                ESC
              </span>
            </div>

            {/* RESULTS AND RECOMMENDATIONS PANEL */}
            <div className="p-5 max-h-[420px] overflow-y-auto" id="search-modal-results">
              
              <AnimatePresence mode="wait">
                {query.trim().length === 0 ? (
                  /* TRENDING PRESETS PANEL */
                  <motion.div
                    key="trending-queries"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className={`flex items-center gap-2 text-xs font-mono font-bold text-slate-400 dark:text-slate-500 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <TrendingUp className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{isRtl ? 'عمليات البحث السيادية الشائعة' : 'PRESTIGE POPULAR EXPORT QUERIES'}</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {trendingQueries.map((item, id) => (
                        <button
                          key={id}
                          onClick={() => setQuery(item.term)}
                          className="px-3.5 py-1.5 bg-gray-50 dark:bg-white/[0.02] hover:bg-brand-gold/10 hover:text-brand-gold border border-gray-200 dark:border-white/[0.06] hover:border-brand-gold/20 text-xs font-medium rounded transition-all flex items-center gap-1 cursor-pointer text-slate-600 dark:text-slate-350"
                        >
                          <span>{isRtl ? item.labelAr : item.labelEn}</span>
                          <ArrowUpRight className="w-3 h-3 opacity-60" />
                        </button>
                      ))}
                    </div>

                    {/* Proportional Hint */}
                    <div className="pt-2 border-t border-gray-200/50 dark:border-white/[0.04] flex items-center gap-2 text-[10px] font-mono text-slate-400 leading-normal">
                      <Sparkles className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span>
                        {isRtl 
                          ? 'استخدم هذا المحرك المدمج للعثور فوراً على شهادات التحليل المخبري وشركاء التوريد.'
                          : 'Our index yields instant cryptographic matches across mining routes and corporate services.'}
                      </span>
                    </div>
                  </motion.div>
                ) : filteredResults.length > 0 ? (
                  /* RESULTS OUTPUT */
                  <motion.div
                    key="results-found"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-2.5"
                  >
                    <div className={`flex items-center justify-between text-[11px] font-mono text-slate-400 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <span>{isRtl ? 'المطابقات المعثور عليها في السجل الجيولوجي' : 'MATCHES RETRIEVED'}</span>
                      <span className="text-brand-gold font-bold">{filteredResults.length} {isRtl ? 'نتائج' : 'Results'}</span>
                    </div>

                    <div className="space-y-2.5">
                      {filteredResults.map((item) => (
                        <div
                          key={item.id}
                          id={`search-result-item-${item.id}`}
                          onClick={() => handleItemClick(item.targetUrl)}
                          className={`group p-3.5 rounded bg-slate-50 hover:bg-brand-blue/5 dark:bg-white/[0.01] dark:hover:bg-white/[0.03] border border-gray-200/60 dark:border-white/[0.04] hover:border-brand-gold/20 flex gap-4 cursor-pointer transition-all duration-200 ${isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}
                        >
                          {/* Left icon wrapper */}
                          <div className="w-9 h-9 flex items-center justify-center rounded bg-slate-100 dark:bg-slate-900 text-brand-blue dark:text-brand-gold group-hover:bg-brand-gold group-hover:text-slate-900 transition-colors shrink-0">
                            {item.type === 'page' && <FileText className="w-4 h-4" />}
                            {item.type === 'product' && <Gem className="w-4 h-4" />}
                            {item.type === 'specimen' && <MapPin className="w-4 h-4" />}
                          </div>

                          {/* Detail info */}
                          <div className="flex-1 min-w-0">
                            <div className={`flex items-center gap-2 mb-0.5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                              <span className="text-xs uppercase font-mono tracking-wider font-bold text-slate-400 dark:text-slate-500">
                                {isRtl ? item.categoryAr : item.categoryEn}
                              </span>
                              <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                              <span className="text-[10px] text-brand-gold font-mono uppercase bg-brand-gold/10 px-1.5 py-0.2 rounded font-semibold">
                                {item.type}
                              </span>
                            </div>

                            <h4 className="text-sm font-semibold text-slate-800 dark:text-white group-hover:text-brand-gold transition-colors truncate">
                              {isRtl ? highlightMatch(item.titleAr, query) : highlightMatch(item.titleEn, query)}
                            </h4>

                            <p className="text-xs text-slate-400 dark:text-slate-400 line-clamp-1 mt-0.5 font-light">
                              {isRtl ? highlightMatch(item.descAr, query) : highlightMatch(item.descEn, query)}
                            </p>
                          </div>

                          {/* Right arrow */}
                          <div className="self-center flex shrink-0 justify-center items-center w-7 h-7 text-slate-400 group-hover:text-brand-gold transition-colors">
                            <ArrowRight className={`w-4 h-4 transform group-hover:translate-x-1 transition-transform ${isRtl ? 'rotate-180' : ''}`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  /* NO RESULTS COMPONENT */
                  <motion.div
                    key="no-results"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center text-slate-400 dark:text-slate-500 space-y-3"
                  >
                    <Settings className="w-10 h-10 mx-auto animate-spin-slow text-brand-gold/40" />
                    <p className="text-sm font-mono tracking-wide">
                      {isRtl ? 'لم نجد أية مطابقة في السجلات الحالية.' : 'No Geological Record Matches Found.'}
                    </p>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto font-light leading-relaxed">
                      {isRtl 
                        ? 'تأكد من كتابة الكلمة بشكل صحيح، أو جرب مصطلحات أوسع لتغطية الترافرتين أو العقيق اليماني.'
                        : 'Double-check spellings or request bespoke sample specifications directly via Contact section.'}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* MODAL FOOTER HELP INFO */}
            <div className={`px-5 py-3.5 bg-gray-50 dark:bg-[#030611] border-t border-gray-150 dark:border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-slate-400 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              <span className="hidden sm:inline-flex items-center gap-1">
                <span>{isRtl ? 'انقر على' : 'Use'}</span>
                <kbd className="px-1.5 py-0.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-white/[0.1] rounded text-[9.5px]">⏎</kbd>
                <span>{isRtl ? 'للتنقل الفوري' : 'to select'}</span>
              </span>
              <span>
                {isRtl ? 'تفريغ السجل متاح دائماً' : 'Secured B2B Search Cleared'}
              </span>
            </div>
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
