export interface TranslationKeys {
  companyName: string;
  companyNameShort: string;
  companySlogan: string;
  navHome: string;
  navAbout: string;
  navServices: string;
  navProducts: string;
  navProjects: string;
  navContact: string;
  navWhatsApp: string;
  
  // Hero section
  heroTitle: string;
  heroSubTitle: string;
  heroCTA: string;
  heroSecondaryCTA: string;
  heroTagline: string;
  webglPlaceholderText: string;
  
  // Universal B2B / Trust indicators
  exploreMore: string;
  getInTouch: string;
  arabic: string;
  english: string;

  // Global Footers & details (for Phase 1 completeness)
  rightsReserved: string;
  address: string;
  email: string;
  phone: string;
  registeredOffice: string;
}

export type Language = 'en' | 'ar';

export const translations: Record<Language, TranslationKeys> = {
  en: {
    companyName: "Yemen Giant Stone for Minerals and Gemstones Export Co. Ltd.",
    companyNameShort: "Yemen Giant Stone",
    companySlogan: "Exacting Minerals & Majestic Gemstones of Yemeni Heritage",
    navHome: "Home",
    navAbout: "About Us",
    navServices: "Services",
    navProducts: "Products",
    navProjects: "Projects",
    navContact: "Contact Us",
    navWhatsApp: "WhatsApp Inquiry",
    
    heroTitle: "Unearthing the Noble Wealth of Yemen's Antique Crust",
    heroSubTitle: "Global gateway of premium architectural blocks, rare industrial mineral ores, and exquisite natural gemstones sourced ethically and processed to certified Swiss standards.",
    heroCTA: "Acquire Premium Specimen",
    heroSecondaryCTA: "Corporate Portfolio",
    heroTagline: "ESTABLISHED B2B EXPORTER & MINERAL VIABILITY RESOURCE",
    webglPlaceholderText: "Phase 2: Interactive 3D Scroll Storytelling goes here (WebGL Container)",
    
    exploreMore: "Explore Our Vault",
    getInTouch: "Secure B2B Channel",
    arabic: "العربية",
    english: "English",
    
    rightsReserved: "All rights reserved. Yemen Giant Stone for Minerals and Gemstones Export Co. Ltd.",
    address: "Sanaa, Republic of Yemen - International Export Terminal",
    email: "export@yemengiantstone.com",
    phone: "+967-1-400-STON",
    registeredOffice: "Reg No: 2044812 / Ministry of Industry & Trade"
  },
  ar: {
    companyName: "شركة اليمن جاينت ستون لتصدير المعادن والأحجار الكريمة المحدودة",
    companyNameShort: "اليمن جاينت ستون",
    companySlogan: "معادن دقيقة وأحجار بمقام المهابة والعمق التاريخي لليمن",
    navHome: "الرئيسية",
    navAbout: "من نحن",
    navServices: "خدماتنا",
    navProducts: "منتجاتنا",
    navProjects: "مشاريعنا",
    navContact: "اتصل بنا",
    navWhatsApp: "تواصل عبر واتساب",
    
    heroTitle: "استكشاف واستخراج مخزون الأرض الأريب في اليمن السعيد",
    heroSubTitle: "بوابتكم العالمية المعتمدة لكتل الرخام الفاخرة، والسبائك المعدنية الصناعية النادرة، والأحجار والكرندوم النفيس الصافي المصقول طبقا لأعلى معايير الجودة العالمية.",
    heroCTA: "طلب عينات فاخرة",
    heroSecondaryCTA: "الملف التعريفي للشركة",
    heroTagline: "منشأة تصديرية دولية معتمدة ومصدر موثوق للجدوى المعدنية",
    webglPlaceholderText: "المرحلة الثانية: سردية التفاعل ثلاثية الأبعاد التمريرية هنا (WebGL)",
    
    exploreMore: "استكشف مخازننا",
    getInTouch: "القناة المباشرة للأعمال",
    arabic: "العربية",
    english: "English",
    
    rightsReserved: "جميع الحقوق محفوظة لصالح شركة اليمن جاينت ستون لتصدير المعادن والأحجار الكريمة المحدودة ©",
    address: "صنعاء، الجمهورية اليمنية - مجمع التصدير الدولي والأحجار",
    email: "export@yemengiantstone.com",
    phone: "+967-1-400-STON",
    registeredOffice: "رقم السجل التجاري: ٢٠٤٤٨١٢ / وزارة الصناعة والتجارة"
  }
};
