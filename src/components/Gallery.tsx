import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Mail, 
  Building, 
  Send, 
  CheckCircle,
  Sparkles,
  MapPin,
  Tag,
  Maximize2,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface GalleryItem {
  id: string;
  category: 'marble' | 'gemstone' | 'travertine';
  categoryEn: string;
  categoryAr: string;
  titleEn: string;
  titleAr: string;
  locationEn: string;
  locationAr: string;
  descriptionEn: string;
  descriptionAr: string;
  image: string;
  stoneTypeEn: string;
  stoneTypeAr: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'obsidian-lounge',
    category: 'gemstone',
    categoryEn: 'Onyx & Gems',
    categoryAr: 'العقيق والأونيكس',
    titleEn: 'The Obsidian Lounge - Backlit Golden Onyx',
    titleAr: 'ردهة الأوبسيديان - جدار الأونيكس الذهبي المضاء',
    locationEn: 'Zurich, Switzerland',
    locationAr: 'زيورخ، سويسرا',
    descriptionEn: 'A cinematic lobby background containing book-matched translucent Yemeni golden onyx slabs. Configured with a low-heat LED backlight matrix to display the intricate interior quartz crystalline structure.',
    descriptionAr: 'خلفية ردهة سينمائية تحتوي على ألواح عقيق أونيكس يمني ذهبي شفاف متطابق الأحرف. تم تزويدها بمصفوفة إضاءة خلفية دافئة لإبراز البلورات الكوارتزية المتداخلة بمهابة.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200',
    stoneTypeEn: 'Translucent Golden Onyx',
    stoneTypeAr: 'أونيكس ذهبي يمني شفاف'
  },
  {
    id: 'sovereign-lobby',
    category: 'marble',
    categoryEn: 'Luxury Marble',
    categoryAr: 'الرخام الفاخر',
    titleEn: 'The Sovereign Lobby - Polished Alabaster Floor',
    titleAr: 'البهو السيادي - أرضيات الألاباستر المصقولة',
    locationEn: 'Riyadh, Saudi Arabia',
    locationAr: 'الرياض، المملكة العربية السعودية',
    descriptionEn: 'Grand administrative entryway combining Yemeni pristine white alabaster with black marble borders. Features an advanced mirror polish finishing that reflects the high-vaulted architectural geometry.',
    descriptionAr: 'مدخل إداري فخم يدمج الألاباستر اليمني الأبيض الناصع مع إطارات من الرخام الأسود الداكن. يتميز بتشطيب صقيل عاكس كالمرآة يضاعف بهاء الارتفاعات المعمارية.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    stoneTypeEn: 'Pristine White Alabaster',
    stoneTypeAr: 'ألاباستر يمني أبيض ناصع'
  },
  {
    id: 'imperial-bath',
    category: 'marble',
    categoryEn: 'Luxury Marble',
    categoryAr: 'الرخام الفاخر',
    titleEn: 'Imperial Penthouse Suite - Royal Marble Cladding',
    titleAr: 'جناح الإمبراطور السكني - كسوة الرخام الملكي',
    locationEn: 'London, United Kingdom',
    locationAr: 'لندن، المملكة المتحدة',
    descriptionEn: 'Luxury master bathroom designed completely with floor-to-ceiling bookmatched marble slabs. High water resistance coupled with elegant golden vein aesthetics to yield an absolute cocoon of prestige.',
    descriptionAr: 'حمام رئيسي فاخر مصمم بألواح رقائق الرخام المتقاطعة ممتدة من الأرض إلى السقف. مقاومة مطلقة للمياه ممزوجة بالجمالية العريقة للعروق الذهبية الطبيعية.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200',
    stoneTypeEn: 'Imperial Golden Veined Marble',
    stoneTypeAr: 'الرخام الإمبراطوري ذو عروق الذهب'
  },
  {
    id: 'resort-facade',
    category: 'travertine',
    categoryEn: 'Structural Travertine',
    categoryAr: 'الترافرتين الإنشائي',
    titleEn: 'Royal Pavilion Entrance - Monolithic Columns',
    titleAr: 'مدخل الجناح الملكي - أعمدة الترافرتين العملاقة',
    locationEn: 'Doha, Qatar',
    locationAr: 'الدوحة، قطر',
    descriptionEn: 'Heavy monolithic exterior columns cladded in extreme-density Yemeni beige travertine. Sourced from deep-mountain thermal zones to guarantee structural longevity and climate-fade resilience.',
    descriptionAr: 'أعمدة خارجية ضخمة مكسوة بالترافرتين اليمني البيج عالي الكثافة. مستخرج من شقوق الجبال البركانية الحرارية لضمان الديمومة ومقاومة عوامل التفتت الجوي.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
    stoneTypeEn: 'Empire Beige Travertine',
    stoneTypeAr: 'ترافرتين إمبراطوري بيج عتيق'
  },
  {
    id: 'agate-boardroom',
    category: 'gemstone',
    categoryEn: 'Onyx & Gems',
    categoryAr: 'العقيق والأونيكس',
    titleEn: 'Private Executive Chamber - Inlaid Agate Table',
    titleAr: 'مجلس إدارة الرئاسة الخاصة - طاولة مطعمة بالعقيق الكبدي',
    locationEn: 'Dubai, United Arab Emirates',
    locationAr: 'دبي، الإمارات العربية المتحدة',
    descriptionEn: 'Custom 12-seat board table set with hand-polished AAA-grade deep-red and liver Yemeni agate cabochons. Casted in clear optical resin and edged in solid physical vapor-plated bronze.',
    descriptionAr: 'طاولة اجتماعات فاخرة تتسع لـ ١٢ مقعداً مطعمة يدوياً بفصوص العقيق اليمني الكبدي والأحمر من الدرجة الأولى الممتازة، مصبوبة في الراتينج العاكس مع حواف من البرونز الصلب.',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1200',
    stoneTypeEn: 'Plum-Red Yemeni Agate',
    stoneTypeAr: 'عقيق كبدي وأحمر يمني حر'
  },
  {
    id: 'sanctuary-bath',
    category: 'marble',
    categoryEn: 'Luxury Marble',
    categoryAr: 'الرخام الفاخر',
    titleEn: 'The Sanctuary Spa - Nero Marquina Custom Washbasins',
    titleAr: 'منتجع السانكتشواري - مغاسل مخصصة من الرخام الداكن',
    locationEn: 'Paris, France',
    locationAr: 'باريس، فرنسا',
    descriptionEn: 'Monolithic bespoke marble hand basins carved from ultra-dense volcanic stone reserves. Combines smooth satin textures with highly contrasting fine white calcitic quartz stringers.',
    descriptionAr: 'أحواض يد رخامية متكاملة منحوتة من كتل صخرية لبركان يمني قديم. تجمع بين ملمس الساتان الناعم وتفاصيل العروق الكالسيتية البيضاء عالية التباين.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200',
    stoneTypeEn: 'Volcanic Nero Marble',
    stoneTypeAr: 'رخام أسود بركاني عالي المتانة'
  },
  {
    id: 'volcanic-basalt-facade',
    category: 'travertine',
    categoryEn: 'Structural Travertine & Hardstone',
    categoryAr: 'الترافرتين والحجر الصلد الإنشائي',
    titleEn: 'Heavy Volcanic Basalt Facade - Insulated Slabs',
    titleAr: 'واجهة البازلت البركاني الثقيل - ألواح العزل الصخري المعلقة',
    locationEn: 'Berlin, Germany',
    locationAr: 'برلين، ألمانيا',
    descriptionEn: 'Precision vented structural framing using deep-charcoal volcanic basalt blocks. Sourced from western volcanic thermal plateaus to provide unmatched high thermal insulation and deep sub-zero frost endurance.',
    descriptionAr: 'واجهة جدارية مهواة بدقة هندسية عالية تستخدم كتل البازلت البركاني الداكن، المستخرج من فوهات بركانية خاملة لتقديم عزل حراري فائق ومقاومة للتمدد والصقيع.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200',
    stoneTypeEn: 'Premium Volcanic Charcoal Basalt',
    stoneTypeAr: 'بازلت بركاني مكثف داكن'
  },
  {
    id: 'jade-agate-atrium',
    category: 'gemstone',
    categoryEn: 'Onyx & Gems',
    categoryAr: 'العقيق والأونيكس',
    titleEn: 'The Jade Atrium - Translucent Agate Glazing',
    titleAr: 'البهو اليشمي - كسوة العقيق اليمني الأخضر المشتت للضوء',
    locationEn: 'Tokyo, Japan',
    locationAr: 'طوكيو، اليابان',
    descriptionEn: 'High-contrast light-panning installations made of custom-cut translucent jade-green and moss-striped Yemeni agate tiles. Diffuses solar rays into a natural rich visual artwork.',
    descriptionAr: 'مصفوفة إطارية هندسية مدمجة بألواح رقيقة من العقيق اليماني الأخضر والشجري الشفاف. تشتت أشعة الشمس لتجسيد لوحة بصرية مهيبة في المساحات الداخلية.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
    stoneTypeEn: 'Moss Green Yemeni Agate',
    stoneTypeAr: 'عقيق يمني شجري أخضر فاخر'
  },
  {
    id: 'manganese-logistics-port',
    category: 'travertine',
    categoryEn: 'Structural Travertine & Hardstone',
    categoryAr: 'الترافرتين والحجر الصلد الإنشائي',
    titleEn: 'Industrial Pyrolusite Reserve - Bulk Port Logs',
    titleAr: 'خام البيرولوسيت عالي الكثافة - ساحة الصادرات اللوجستية',
    locationEn: 'Shanghai, China',
    locationAr: 'شانغهاي، الصين',
    descriptionEn: 'Industrial smelting supply of deep-veined high-purity Manganese Ores. Bagged in certified cargo super-sacks at our regional logistic hub prior to shipping clearance from Hodeidah port terminals.',
    descriptionAr: 'شحنات ضخمة مخصصة للتوريدات المعدنية ومسابك صهر المعادن تدعم خامات المنغنيز والبيرولوسيت النقية، معبأة في أكياس نقل متينة بمكتبنا التنسيقي بميناء الحديدة.',
    image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&q=80&w=1200',
    stoneTypeEn: 'Industrial Manganese Ore (30%+ Concentrate)',
    stoneTypeAr: 'خام منغنيز مركز صناعي'
  },
  {
    id: 'vintage-noce-cladding',
    category: 'travertine',
    categoryEn: 'Structural Travertine',
    categoryAr: 'الترافرتين الإنشائي',
    titleEn: 'Sovereign Bank Plaza - Noce Textured Facade',
    titleAr: 'ساحة البنك السيادي - واجهة ترافرتين بني داكن وعتيق',
    locationEn: 'Milan, Italy',
    locationAr: 'ميلانو، إيطاليا',
    descriptionEn: 'Brushed and unfilled open-pore dark brown Travertine block layouts illustrating pristine natural history. Installed with seismic anchorages verifying absolute longevity and wind-drag resistance.',
    descriptionAr: 'كسوة خارجية من الترافرتين الإيطالي والبني الداكن غير المعبأ بمسام مفتوحة تبرز أصالة التكوين البركاني القديم. معزز بدعامات فولاذية لمقاومة الرياح والزلازل.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1200',
    stoneTypeEn: 'Classic Dark Noce Travertine',
    stoneTypeAr: 'ترافرتين نوتشي كلاسيكي بني داكن'
  },
  {
    id: 'sovereign-qamariyah',
    category: 'marble',
    categoryEn: 'Luxury Marble',
    categoryAr: 'الرخام الفاخر',
    titleEn: 'Royal Palace Chamber - Alabaster Qamariyah Translucency',
    titleAr: 'الجناح التاريخي - قمريات الألاباستر اليمني الشفاف العتيق',
    locationEn: 'Sana’a, Yemen',
    locationAr: 'صنعاء، اليمن القديمة',
    descriptionEn: 'Historically accurate thin-sliced geological alabaster panels crafted into iconic arched Qamariyah windows. Channels warm golden ambient sunset glow into internal rooms without requiring glass substrates.',
    descriptionAr: 'لوحات دقيقة ورائعة مقصوصة بسمك غاية في الرقة من ألواح الألاباستر اليمني الأصلي لترميم النوافذ القوسية (القمريات)، تسرب الضوء الخارجي بلمعان ذهبي غامض ممتاز.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200',
    stoneTypeEn: 'Sovereign Honey Alabaster',
    stoneTypeAr: 'ألاباستر عسلي شفاف معتم'
  },
  {
    id: 'carnelian-bullion-vault',
    category: 'gemstone',
    categoryEn: 'Onyx & Gems',
    categoryAr: 'العقيق والأونيكس',
    titleEn: 'Private Sourcing Reserve - Polished Red Carnelian Wall',
    titleAr: 'قاعة المخازن والسبائك الكبرى - تلبيس العقيق الكبدي الملكي المضاء',
    locationEn: 'Abu Dhabi, United Arab Emirates',
    locationAr: 'أبوظبي، الإمارات العربية المتحدة',
    descriptionEn: 'A luxury executive interior vault accented with thousands of hand-sorted and optical resin casted red carnelian (Aqeeq) minerals. Radiates a dazzling crystalline fire when triggered by overhead studio lights.',
    descriptionAr: 'قاعة مخصصة لحفظ المجوهرات ومطعمة بالكامل بآلاف من أحجار العقيق اليماني الكبدي والأحمر المصقول يدوياً والمصبوب في مصفوفة راتينجية تتوهج بحرارة طبيعية خاطفة.',
    image: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&q=80&w=1200',
    stoneTypeEn: 'Premium Grade Carmine Carnelian',
    stoneTypeAr: 'عقيق كبدي نبيذي عالي النقاوة'
  }
];

export default function Gallery() {
  const { isRtl } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<'all' | 'marble' | 'gemstone' | 'travertine'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [zoomOrigin, setZoomOrigin] = useState<string>('50% 50%');
  
  // B2B Pagination State
  const [visibleCount, setVisibleCount] = useState<number>(6);

  // Reset pagination when filter shifts for absolute visual clarity
  useEffect(() => {
    setVisibleCount(6);
  }, [activeFilter]);

  // B2B Inquiry State inside Lightbox
  const [inquiryMode, setInquiryMode] = useState<boolean>(false);
  const [companyName, setCompanyName] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [inquirySaved, setInquirySaved] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Filtered List
  const filteredItems = GALLERY_ITEMS.filter(
    item => activeFilter === 'all' || item.category === activeFilter
  );

  // Display limited subset to keep page speed optimal prior to load more
  const displayedItems = filteredItems.slice(0, visibleCount);

  const containerRef = useRef<HTMLDivElement>(null);

  // High-fidelity scroll parallax depth animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Find all project card components rendered inside our container
      const cards = gsap.utils.toArray<HTMLElement>('.gallery-card-item');
      
      cards.forEach((card) => {
        const wrap = card.querySelector('.gallery-card-img-wrap');
        if (!wrap) return;

        // Perform hardware-accelerated fine-grained y-axis scroll travel
        gsap.fromTo(wrap,
          { y: '-10%' },
          {
            y: '10%',
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true
            }
          }
        );
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [displayedItems]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredItems]);

  const handleOpen = (id: string) => {
    const index = filteredItems.findIndex(item => item.id === id);
    if (index !== -1) {
      setLightboxIndex(index);
      setIsZoomed(false);
      setInquiryMode(false);
      setInquirySaved(false);
      resetInquiryForm();
    }
  };

  const handleClose = () => {
    setLightboxIndex(null);
    setIsZoomed(false);
    setInquiryMode(false);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! + 1) % filteredItems.length);
    setIsZoomed(false);
    setInquiryMode(false);
    setInquirySaved(false);
    resetInquiryForm();
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! - 1 + filteredItems.length) % filteredItems.length);
    setIsZoomed(false);
    setInquiryMode(false);
    setInquirySaved(false);
    resetInquiryForm();
  };

  // Safe image zoom coordinates calculation for professional grain panning
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 105;
    setZoomOrigin(`${x}% ${y}%`);
  };

  // Mobile touch gesture optimization for smooth panning of dense crystalline grain structures
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isZoomed || e.touches.length === 0) return;
    if (e.cancelable) {
      e.preventDefault();
    }
    const touch = e.touches[0];
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((touch.clientX - left) / width) * 100;
    const y = ((touch.clientY - top) / height) * 100;

    const xClamped = Math.max(0, Math.min(100, x));
    const yClamped = Math.max(0, Math.min(100, y));
    setZoomOrigin(`${xClamped}% ${yClamped}%`);
  };

  const resetInquiryForm = () => {
    setCompanyName('');
    setContactEmail('');
    setMessage('');
  };

  const handleInquirySubmit = (e: React.FormEvent, isAr: boolean) => {
    e.preventDefault();
    if (!contactEmail) return;

    setIsSubmitting(true);
    // Simulate high-quality API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setInquirySaved(true);
      // Log for audit purposes as real B2B leads shouldn't silently discard
      console.log('--- EXPORT SPECIFICATION INQUIRY ---', {
        stoneId: filteredItems[lightboxIndex || 0].id,
        stoneName: filteredItems[lightboxIndex || 0].titleEn,
        company: companyName,
        email: contactEmail,
        message: message,
        timestamp: new Date().toISOString()
      });
    }, 1200);
  };

  // Dynamic filter buttons matching executive color palettes
  const filters: { value: 'all' | 'marble' | 'gemstone' | 'travertine'; labelEn: string; labelAr: string }[] = [
    { value: 'all', labelEn: 'All Applications', labelAr: 'كافة التطبيقات والمشاريع' },
    { value: 'marble', labelEn: 'Luxury Marble', labelAr: 'الرخام الفاخر والبلّور' },
    { value: 'gemstone', labelEn: 'Gems & Onyx', labelAr: 'العقيق والأونيكس النبيل' },
    { value: 'travertine', labelEn: 'Travertine', labelAr: 'ترافرتين إنشائي صلب' }
  ];

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div id="architectural-gallery" className="py-20 border-t border-gray-200/50 dark:border-white/[0.04] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Intro Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-brand-gold font-mono text-xs uppercase tracking-widest block font-bold">
            {isRtl ? 'المعرض الفني المجهري والإنشائي' : 'LUXURY B2B SPECIMEN ARCHITECTURE'}
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-blue dark:text-white">
            {isRtl ? 'تطبيقات الرخام والأحجار في العمارة الراقية' : 'Sovereign Material Applications'}
          </h2>
          <p className="text-gray-500 dark:text-slate-400 font-light text-sm max-w-xl mx-auto">
            {isRtl 
              ? 'تأمل روائع الطبيعة اليمنية المنفذة في القصور الفخمة والمقار الإدارية الكبرى حول العالم. انقر لتكبير الأنسجة وفحص التكوين البلوري بدقة متناهية.'
              : 'Witness our authentic volcanic stones and decorative onyx crystals integrated into award-winning luxury projects worldwide. Select any item to inspect its micro-veining structure up close.'}
          </p>
        </div>

        {/* Categories Tab selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none" id="gallery-filters">
          {filters.map((fil) => (
            <button
              key={fil.value}
              id={`filter-${fil.value}`}
              onClick={() => setActiveFilter(fil.value)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-wide transition-all duration-300 border ${
                activeFilter === fil.value
                  ? 'bg-brand-blue dark:bg-brand-gold text-white dark:text-slate-900 border-brand-blue dark:border-brand-gold shadow-md'
                  : 'bg-white dark:bg-white/[0.02] text-gray-500 dark:text-slate-400 border-gray-200 dark:border-white/[0.06] hover:border-gray-300 dark:hover:border-white/[0.12] hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              {isRtl ? fil.labelAr : fil.labelEn}
            </button>
          ))}
        </div>

        {/* Multi-Column Responsive Grid Layout */}
        <motion.div 
          layout
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          id="gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {displayedItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                id={`gallery-card-${item.id}`}
                className="gallery-card-item group relative h-[320px] md:h-[350px] bg-slate-900 overflow-hidden rounded-md border border-gray-200/20 dark:border-white/[0.04] shadow-sm hover:shadow-xl cursor-all-scroll transition-all duration-300"
                onClick={() => handleOpen(item.id)}
              >
                {/* Background image container with scroll-triggered parallax depth panning */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <div className="gallery-card-img-wrap absolute inset-0 w-full h-[120%] -top-[10%]">
                    <img
                      src={item.image}
                      alt={isRtl ? item.titleAr : item.titleEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </div>
                  {/* Subtle dark layout gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300 pointer-events-none" />
                </div>

                {/* Always-visible top status badge */}
                <div className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} z-10`}>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-slate-950/80 backdrop-blur-md border border-white/[0.08] text-[10px] uppercase font-mono tracking-wider text-brand-gold font-bold">
                    <Tag className="w-2.5 h-2.5" />
                    {isRtl ? item.categoryAr : item.categoryEn}
                  </span>
                </div>

                {/* Creative bottom informational card overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end h-1/2 text-white z-10">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono tracking-widest text-slate-300 uppercase mb-1">
                    <MapPin className="w-3 h-3 text-brand-gold" />
                    {isRtl ? item.locationAr : item.locationEn}
                  </span>
                  <h3 className="text-lg md:text-xl font-serif font-bold mb-1 leading-snug text-white group-hover:text-brand-gold transition-colors duration-300">
                    {isRtl ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="text-[11px] text-slate-300 line-clamp-1 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-350">
                    {isRtl ? item.stoneTypeAr : item.stoneTypeEn}
                  </p>
                  
                  {/* Micro interaction indicator */}
                  <span className={`absolute bottom-6 ${isRtl ? 'left-6' : 'right-6'} w-9 h-9 flex items-center justify-center rounded-full bg-brand-gold text-slate-900 opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-350`}>
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More Trigger Button for Premium B2B Experience */}
        {visibleCount < filteredItems.length && (
          <div className="flex justify-center mt-12 pb-4" id="load-more-container">
            <button
              id="load-more-btn"
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white dark:bg-white/[0.02] hover:bg-brand-blue dark:hover:bg-brand-gold hover:text-white dark:hover:text-slate-900 text-brand-blue dark:text-brand-gold text-xs font-mono font-bold uppercase tracking-wider rounded-full border border-gray-200 dark:border-white/[0.08] hover:border-brand-blue dark:hover:border-brand-gold shadow-sm hover:shadow-lg active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span>{isRtl ? 'تحميل المزيد من النماذج والمعادن' : 'Load More Prestige Specimens'}</span>
            </button>
          </div>
        )}
        
      </div>

      {/* LIGHTBOX MODAL CONTAINER */}
      <AnimatePresence>
        {lightboxIndex !== null && currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#02050f]/97 backdrop-blur-xl z-[9999] flex flex-col items-center justify-center p-4 md:p-6"
            id="lightbox-container"
          >
            {/* Soft background light */}
            <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 bg-brand-gold/5 rounded-full blur-[160px] pointer-events-none" />

            {/* HEADER METADATA LINE */}
            <div className="w-full max-w-7xl flex items-center justify-between py-4 border-b border-white/[0.08] mb-4 text-white z-10">
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/[0.04] border border-white/[0.08] text-[10px] uppercase font-mono tracking-wider text-brand-gold font-bold">
                  {isRtl ? currentItem.categoryAr : currentItem.categoryEn}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {isRtl ? 'معاينة المشروع المعتمد' : 'Prestige Client Case Study'}
                </span>
              </div>
              
              {/* Image sequence indicator */}
              <div className="text-xs font-mono tracking-wider font-bold">
                <span className="text-brand-gold">{lightboxIndex + 1}</span>
                <span className="text-slate-500 mx-1">/</span>
                <span className="text-slate-400">{filteredItems.length}</span>
              </div>

              {/* Close Button with touch target padding */}
              <button
                id="lightbox-close-btn"
                onClick={handleClose}
                className="w-11 h-11 flex items-center justify-center rounded-full bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.1] active:scale-95 transition-all text-xl cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* MAIN WORKING GROUND */}
            <div className="w-full max-w-7xl flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center overflow-y-auto max-h-[calc(100vh-140px)] select-none z-10 pb-4">
              
              {/* IMAGE COLUMN / LEFT STAGE */}
              <div className="lg:col-span-8 h-full min-h-[300px] md:min-h-[460px] flex flex-col justify-center relative overflow-hidden bg-slate-950/40 rounded-lg border border-white/[0.06]">
                
                {/* Visual Action Toolbar */}
                <div className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} z-20 flex gap-2`}>
                  <button
                    onClick={() => setIsZoomed(!isZoomed)}
                    className="px-3.5 py-2 rounded bg-slate-950/80 backdrop-blur-md border border-white/[0.08] text-[11px] font-mono tracking-wide text-white hover:text-brand-gold hover:bg-slate-900 flex items-center gap-1.5 cursor-pointer"
                  >
                    {isZoomed ? (
                      <>
                        <ZoomOut className="w-3.5 h-3.5" />
                        <span>{isRtl ? 'تصغير' : 'Click to Reset'}</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>{isRtl ? 'فحص البنية البلورية الكثيفة (تكبير)' : 'Zoom Grains'}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Ambient loading indicator in absolute background */}
                <div className="absolute inset-x-0 text-center text-slate-600 font-mono text-xs select-none">
                  {isRtl ? 'جاري تحميل الصورة عالية الدقة...' : 'Streaming raw high-res textures...'}
                </div>

                {/* Live canvas display */}
                <div 
                  className={`w-full h-full p-2 flex items-center justify-center transition-all ${
                    isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                  onMouseMove={handleMouseMove}
                  onTouchMove={handleTouchMove}
                  onClick={() => setIsZoomed(!isZoomed)}
                >
                  <motion.img
                    animate={{ scale: isZoomed ? 1.6 : 1 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 120 }}
                    style={{ transformOrigin: zoomOrigin }}
                    src={currentItem.image}
                    alt={isRtl ? currentItem.titleAr : currentItem.titleEn}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[68vh] md:max-h-[72vh] object-contain rounded shadows-xl select-none"
                  />
                </div>

                {/* Tactile Previous Slide control */}
                <button
                  id="lightbox-prev-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  className={`absolute top-1/2 -translate-y-1/2 ${
                    isRtl ? 'right-4' : 'left-4'
                  } w-12 h-12 flex items-center justify-center rounded-full bg-slate-950/60 hover:bg-slate-950/90 border border-white/[0.08] text-white cursor-pointer active:scale-90 transition-all z-20`}
                >
                  {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>

                {/* Tactile Next Slide control */}
                <button
                  id="lightbox-next-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  className={`absolute top-1/2 -translate-y-1/2 ${
                    isRtl ? 'left-4' : 'right-4'
                  } w-12 h-12 flex items-center justify-center rounded-full bg-slate-950/60 hover:bg-slate-950/90 border border-white/[0.08] text-white cursor-pointer active:scale-90 transition-all z-20`}
                >
                  {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>
                
                {/* Small indicator on bottom for touch panning */}
                {isZoomed && (
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-slate-950/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/[0.08] text-[10px] text-slate-300 font-mono tracking-wide text-center whitespace-normal max-w-[90%] md:max-w-max">
                    {isRtl 
                      ? 'حرك الفأرة أو اسحب بإصبعك على شاشات اللمس لاستكشاف بنية البلور الطبيعي والمسام' 
                      : 'Move cursor or drag on touch screens to pan the raw crystal grain structure'}
                  </div>
                )}
              </div>

              {/* INFORMATION & SPECIFICATION / RIGHT PANEL */}
              <div className="lg:col-span-4 self-stretch flex flex-col justify-between bg-white/[0.02] border border-white/[0.06] rounded-lg p-6 lg:p-8 space-y-6 overflow-y-auto">
                <AnimatePresence mode="wait">
                  {!inquiryMode ? (
                    <motion.div
                      key="details-view"
                      initial={{ opacity: 0, x: isRtl ? -15 : 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: isRtl ? 15 : -15 }}
                      className="space-y-6 flex flex-col h-full justify-between"
                    >
                      <div className="space-y-4">
                        {/* Material Specs Badge Panel */}
                        <div className="flex flex-wrap gap-2">
                          <span className="px-2.5 py-1 text-[10px] rounded bg-brand-gold/10 border border-brand-gold/20 text-brand-gold font-mono uppercase font-bold">
                            {isRtl ? currentItem.stoneTypeAr : currentItem.stoneTypeEn}
                          </span>
                        </div>

                        {/* Heading */}
                        <h3 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight leading-tight">
                          {isRtl ? currentItem.titleAr : currentItem.titleEn}
                        </h3>

                        {/* Location details */}
                        <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                          <MapPin className="w-4 h-4 text-brand-gold" />
                          <span>{isRtl ? currentItem.locationAr : currentItem.locationEn}</span>
                        </div>

                        {/* Elegant Spacer */}
                        <div className="h-px bg-white/[0.08]" />

                        {/* Descriptive textual content */}
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono uppercase text-slate-500 block tracking-widest font-bold">
                            {isRtl ? 'تفاصيل ومعايير الجودة والصلابة' : 'Certified Geological Overview'}
                          </span>
                          <p className="text-slate-300 font-light text-sm leading-relaxed text-justify">
                            {isRtl ? currentItem.descriptionAr : currentItem.descriptionEn}
                          </p>
                        </div>

                        {/* B2B Sourcing parameters summary */}
                        <div className="bg-slate-950/40 border border-white/[0.04] p-4 rounded text-xs space-y-2.5 font-mono">
                          <div className="flex items-center justify-between text-slate-400">
                            <span>{isRtl ? 'المحجر والمنشأ:' : 'Sovereign Sourcing:'}</span>
                            <span className="text-white font-bold">{isRtl ? 'اليمن (مستند وموثق)' : 'Yemen (Sovereign Origin)'}</span>
                          </div>
                          <div className="flex items-center justify-between text-slate-400">
                            <span>{isRtl ? 'فئة النقاوة والصلابة:' : 'Purity Grade & Mohs:'}</span>
                            <span className="text-brand-gold font-bold">AAA Grade Elite / High Density</span>
                          </div>
                          <div className="flex items-center justify-between text-slate-400">
                            <span>{isRtl ? 'دعم الإضاءة الخلفية:' : 'Backlight Response:'}</span>
                            <span className="text-white">
                              {currentItem.category === 'gemstone' 
                                ? (isRtl ? 'شفافية عظمى (مضاء)' : 'Maximum Luminescence') 
                                : (isRtl ? 'تشتيت طبيعي' : 'Reflective Sheen')}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Call to B2B Inquiry Form */}
                      <div className="pt-4 mt-auto">
                        <button
                          id="gallery-inquire-btn"
                          onClick={() => setInquiryMode(true)}
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-4 bg-brand-gold text-slate-950 font-mono text-xs uppercase tracking-wider font-bold rounded hover:bg-amber-400 active:scale-98 transition-all cursor-pointer shadow-lg"
                        >
                          <Mail className="w-4 h-4" />
                          <span>{isRtl ? 'طلب عينات أو استفسار B2B معتمد' : 'Inquire Sourcing Parameters'}</span>
                        </button>
                        <p className="text-center text-[9px] text-slate-500 font-mono mt-2 flex items-center justify-center gap-1">
                          <Lock className="w-2.5 h-2.5 text-brand-gold" />
                          <span>{isRtl ? 'نظام تشفير معتمد - حماية البيانات التجارية' : 'Secure Enterprise Clearing Verified'}</span>
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="inquiry-form"
                      initial={{ opacity: 0, x: isRtl ? 15 : -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: isRtl ? -15 : 15 }}
                      className="flex flex-col h-full justify-between"
                    >
                      {!inquirySaved ? (
                        <form onSubmit={(e) => handleInquirySubmit(e, isRtl)} className="space-y-4 text-white">
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono uppercase text-brand-gold block font-bold tracking-widest">
                              {isRtl ? 'طلب حجز واستشارة الاستيراد' : 'REQUEST GEOLOGICAL SPECIFICATION'}
                            </span>
                            <h4 className="text-xl font-serif font-bold text-white">
                              {isRtl ? 'مستند الاستفسار التجاري' : 'Secure Sourcing Brief'}
                            </h4>
                            <p className="text-slate-400 text-xs">
                              {isRtl 
                                ? `أنت تستفسر حالياً عن: ${currentItem.titleAr}`
                                : `Specification query drafted for project: ${currentItem.titleEn}`}
                            </p>
                          </div>

                          <div className="h-px bg-white/[0.08] my-2" />

                          {/* Company Name */}
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                              {isRtl ? 'اسم الشركة / المنشأة:' : 'Corporate Entity Name:'}
                            </label>
                            <div className="relative">
                              <Building className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                              <input
                                type="text"
                                required
                                value={companyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                                placeholder={isRtl ? 'مجموعة التطوير العقاري الاستباقية' : 'e.g. Prestige Architecture Ltd'}
                                className="w-full py-2.5 pl-10 pr-4 text-xs rounded bg-slate-950/70 border border-white/[0.1] text-white focus:outline-none focus:border-brand-gold"
                              />
                            </div>
                          </div>

                          {/* Contact Email */}
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                              {isRtl ? 'البريد الإلكتروني التجاري:' : 'Corporate Clearing Email:'}
                            </label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                              <input
                                type="email"
                                required
                                value={contactEmail}
                                onChange={(e) => setContactEmail(e.target.value)}
                                placeholder={isRtl ? 'buyer@corporate.com' : 'buyer@corporate.com'}
                                className="w-full py-2.5 pl-10 pr-4 text-xs rounded bg-slate-950/70 border border-white/[0.1] text-white focus:outline-none focus:border-brand-gold"
                              />
                            </div>
                          </div>

                          {/* Custom Specification Parameters */}
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                              {isRtl ? 'كمية الاستيراد والخط الزمني المأمول:' : 'Sourcing Parameters / Metrics:'}
                            </label>
                            <textarea
                              rows={3}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              placeholder={isRtl ? 'اكتب تفاصيل طلبك هنا (أبعاد الكتلة، الكمية الكلية بالطن، وميناء الاستلام...)' : 'Details: dimensions, expected square meters, delivery maritime terminal.'}
                              className="w-full p-3 text-xs rounded bg-slate-950/70 border border-white/[0.1] text-white focus:outline-none focus:border-brand-gold h-20 resize-none"
                            />
                          </div>

                          {/* Action Buttons */}
                          <div className="pt-2 flex flex-col gap-2">
                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-brand-gold hover:bg-amber-400 text-slate-950 text-xs font-mono font-bold uppercase rounded cursor-pointer disabled:opacity-50"
                            >
                              {isSubmitting ? (
                                <span>{isRtl ? 'جاري توثيق وإرسال المعايير...' : 'Encoding Secure File...'}</span>
                              ) : (
                                <>
                                  <Send className="w-3.5 h-3.5 animate-bounce" />
                                  <span>{isRtl ? 'إرسال طلب عينات معتمد' : 'Submit Specification Request'}</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => setInquiryMode(false)}
                              className="w-full py-2.5 border border-white/[0.08] hover:bg-white/[0.02] text-slate-400 hover:text-white rounded text-xs font-mono font-bold uppercase cursor-pointer"
                            >
                              {isRtl ? 'الرجوع للمواصفات' : 'Back to Specifications'}
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className="space-y-6 text-center text-white py-12">
                          <div className="flex justify-center">
                            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                              <CheckCircle className="w-8 h-8 animate-pulse" />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <h4 className="text-2xl font-serif font-bold text-white">
                              {isRtl ? 'سجل الطلب بنجاح' : 'Inquiry Document Dispatched'}
                            </h4>
                            <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                              {isRtl 
                                ? 'لقد قام نظام اليمن جاينت ستون الدولي بحفظ طلبك وتشفيره. سيقوم ممثل الشؤون الجيولوجية والتصديرية بالتواصل معك لترتيب العينات والفحوصات الجيولوجية في غضون ٢٤ ساعة.'
                                : 'Your clearing brief has been registered. An export controller or geologist will reach out to request spectroscopic verifications and quote shipment terms within 24 working hours.'}
                            </p>
                          </div>

                          <div className="inline-flex items-center gap-1.5 justify-center px-4 py-1.5 rounded bg-white/[0.04] border border-white/[0.08] text-[9.5px] font-mono text-slate-400">
                            <Sparkles className="w-3 h-3 text-brand-gold" />
                            <span>Inquiry Token: {Math.random().toString(36).substring(2, 9).toUpperCase()}</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setInquirySaved(false);
                              setInquiryMode(false);
                              resetInquiryForm();
                            }}
                            className="w-full py-3 bg-white/[0.05] hover:bg-white/[0.1] text-white text-xs font-mono font-bold uppercase rounded border border-white/[0.08] cursor-pointer"
                          >
                            {isRtl ? 'استعراض الصورة ومستندات أخرى' : 'Back to Gallery Specimen'}
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
