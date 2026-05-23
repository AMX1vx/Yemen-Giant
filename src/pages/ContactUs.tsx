import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Mail, Phone, MapPin, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactUs() {
  const { t, isRtl } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSuccess(true);
    setFormData({ name: '', email: '', company: '', message: '' });
    setTimeout(() => setSuccess(false), 5000);
  };

  const handleWhatsAppRedirect = () => {
    window.open('https://wa.me/967770000000', '_blank', 'noreferrer');
  };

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
        <span className="text-brand-gold font-mono text-xs uppercase tracking-widest block mb-1 font-bold">
          {isRtl ? 'قنوات الاتصال المباشرة لقطاع الأعمال' : 'SECURE B2B COMMUNICATION CHANNEL'}
        </span>
        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-brand-blue dark:text-white mb-4">
          {isRtl ? 'تواصل معنا واستعلم عن الصادرات والتعاقدات' : 'Secure Executive Consultation'}
        </h1>
        <div className="w-16 h-1 bg-brand-gold mx-auto mb-6 rounded" />
        <p className="text-gray-600 dark:text-slate-300 font-light leading-relaxed">
          {isRtl 
            ? 'تواصل مباشرة مع قسم تصدير المعادن والأحجار الكريمة. سنجيب على بريدكم الإلكتروني أو رسائل الواتساب الرسمية خلال ساعة عمل واحدة لتنظيم العينات.' 
            : 'Initiate standard clearance or sample procurement parameters. Our export managers respond to certified queries within one business hour.'}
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

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16"
      >
        
        {/* Left Column: Registered Office Info */}
        <motion.div variants={itemVariants} className="lg:col-span-5 space-y-8">
          <div className="bg-white dark:bg-white/[0.03] border border-gray-150 dark:border-white/[0.08] p-8 rounded-lg space-y-6">
            <h3 className="text-xl font-serif font-bold text-brand-blue dark:text-white border-b border-gray-200 dark:border-white/[0.08] pb-4">
              {isRtl ? 'المعلومات القانونية والعنوان' : 'Headquarters & Registered Details'}
            </h3>

            <div className={`flex gap-4 ${isRtl ? 'text-right' : 'text-left'}`}>
              <MapPin className="w-6 h-6 text-brand-gold flex-shrink-0 mt-1" />
              <div>
                <dt className="text-xs text-slate-400 uppercase font-mono font-bold">{isRtl ? 'مقر المجمع وتجميع الأحجار' : 'Terminal Address'}</dt>
                <dd className="text-sm font-semibold text-brand-blue dark:text-slate-200 mt-1">{t.address}</dd>
              </div>
            </div>

            <div className={`flex gap-4 ${isRtl ? 'text-right' : 'text-left'}`}>
              <Mail className="w-6 h-6 text-brand-gold flex-shrink-0 mt-1" />
              <div>
                <dt className="text-xs text-slate-400 uppercase font-mono font-bold">{isRtl ? 'البريد الإلكتروني المعتمد' : 'Executive Email'}</dt>
                <dd className="text-sm font-semibold text-brand-blue dark:text-slate-200 hover:text-brand-gold transition-colors mt-1">
                  <a href={`mailto:${t.email}`}>{t.email}</a>
                </dd>
              </div>
            </div>

            <div className={`flex gap-4 ${isRtl ? 'text-right' : 'text-left'}`}>
              <Phone className="w-6 h-6 text-brand-gold flex-shrink-0 mt-1" />
              <div>
                <dt className="text-xs text-slate-400 uppercase font-mono font-bold">{isRtl ? 'خط الاتصال التصديري' : 'Hotline Phone'}</dt>
                <dd className="text-sm font-semibold text-brand-blue dark:text-slate-200 mt-1">
                  <a href={`tel:${t.phone}`}>{t.phone}</a>
                </dd>
              </div>
            </div>

            <div className={`flex gap-4 ${isRtl ? 'text-right' : 'text-left'}`}>
              <Clock className="w-6 h-6 text-brand-gold flex-shrink-0 mt-1" />
              <div>
                <dt className="text-xs text-slate-400 uppercase font-mono font-bold">{isRtl ? 'ساعات العمل الرسمية للتسليم' : 'Trading Hours'}</dt>
                <dd className="text-sm font-semibold text-brand-blue dark:text-slate-200 mt-1">
                  {isRtl ? 'الأحد - الخميس (٨:٠٠ صباحاً - ٤:٠٠ مساءً بالتوقيت الدولي)' : 'Sun - Thu (08:00 to 16:00 GMT+3)'}
                </dd>
              </div>
            </div>
          </div>

          <button
            onClick={handleWhatsAppRedirect}
            className="w-full py-4 bg-brand-gold hover:bg-brand-gold-hover text-brand-blue dark:text-slate-900 font-bold rounded flex items-center justify-center gap-2 border border-brand-gold transition-all shadow-sm hover:shadow"
          >
            <Phone className="w-5 h-5" />
            <span>{t.navWhatsApp}</span>
          </button>
        </motion.div>

        {/* Right Column: Contact/Sample Form with Adaptive Input Fields */}
        <motion.div variants={itemVariants} className="lg:col-span-7 bg-white dark:bg-white/[0.03] border border-gray-150 dark:border-white/[0.08] p-8 rounded-lg shadow-sm">
          <h3 className="text-2xl font-serif font-bold text-brand-blue dark:text-white mb-6">
            {isRtl ? 'إرسال طلب مباشر لعينات الأحجار أو كتل الرخام' : 'Standard Sample Request Form'}
          </h3>

          {success ? (
            <div className="bg-teal-50 dark:bg-emerald-950/20 border border-teal-200 dark:border-emerald-500/30 text-teal-800 dark:text-emerald-300 p-6 rounded flex items-start gap-4 mb-6">
              <CheckCircle className="w-6 h-6 text-teal-600 dark:text-emerald-400 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">{isRtl ? 'تم استقبال الرسالة بنجاح' : 'Message Sent Successfully'}</h4>
                <p className="text-xs text-teal-700/80 dark:text-emerald-400/80 mt-1">
                  {isRtl 
                    ? 'نشكر تواصلكم رفيع المستوى معنا. سيقوم أحد مستشارينا الجيولوجيين بمراجعة متطلبات قطاع أعمالكم والرد فوراً.' 
                    : 'Your specimen request parameters have been recorded. One of our export agents is addressing the inquiry.'}
                </p>
              </div>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  {isRtl ? 'الاسم الثنائي الكريم' : 'Full Name'} *
                </label>
                <input
                  type="text"
                  required
                  placeholder={isRtl ? 'أ. عبد الله اليماني' : 'e.g., John Sterling'}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-[#030611] border border-gray-200 dark:border-white/[0.08] rounded focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-brand-gold focus:outline-none text-sm text-brand-blue dark:text-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  {isRtl ? 'البريد الإلكتروني للأعمال' : 'Business Email'} *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-[#030611] border border-gray-200 dark:border-white/[0.08] rounded focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-brand-gold focus:outline-none text-sm text-brand-blue dark:text-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                {isRtl ? 'اسم المؤسسة / الشركة المشترية' : 'Purchasing Entity / Company Name'}
              </label>
              <input
                type="text"
                placeholder={isRtl ? 'شركة الاستيراد العالمية المحدودة' : 'e.g., Alpine Stone Holding'}
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-[#030611] border border-gray-200 dark:border-white/[0.08] rounded focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-brand-gold focus:outline-none text-sm text-brand-blue dark:text-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                {isRtl ? 'تفاصيل العينات المطلوبة أو تفاصيل خامات التعدين' : 'Inquiry Specimen Requirements'}
              </label>
              <textarea
                rows={4}
                required
                placeholder={isRtl ? 'يرجى تحديد درجة النقاوة، الأحجام المفضلة للرخام، أو أبعاد العقيق اليماني الفاخر...' : 'Please specify desired mineral grade, raw weight requirements, or agate cabochon sizes...'}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-[#030611] border border-gray-200 dark:border-white/[0.08] rounded focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-brand-gold focus:outline-none text-sm text-brand-blue dark:text-white transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-brand-blue dark:bg-brand-gold hover:bg-slate-800 dark:hover:bg-brand-gold-hover text-white dark:text-slate-900 font-bold rounded shadow-md transition-all uppercase tracking-wider text-xs cursor-pointer"
            >
              {isRtl ? 'إرسال الرسالة للمراجعة المباشرة' : 'Transmit Sample Request Parameters'}
            </button>
          </form>
        </motion.div>

      </motion.div>
    </div>
  );
}
