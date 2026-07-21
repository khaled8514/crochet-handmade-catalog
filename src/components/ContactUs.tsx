import React, { useState } from 'react';
import { translations, Language } from '../data/translations';
import { 
  Phone, MapPin, Clock, MessageCircle, Heart, Sparkles, 
  Send, Scissors, HelpCircle 
} from 'lucide-react';
import { motion } from 'motion/react';

interface ContactUsProps {
  lang: Language;
  whatsappNumber: string;
}

export default function ContactUs({ lang, whatsappNumber }: ContactUsProps) {
  const t = translations[lang];
  const isAr = lang === 'ar';

  // Custom order form state
  const [clientName, setClientName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('bags');
  const [preferredColor, setPreferredColor] = useState(isAr ? 'بينك وأبيض' : 'Pink and White');
  const [customDimensions, setCustomDimensions] = useState('');
  const [customDetails, setCustomDetails] = useState('');
  const [isSentSuccessfully, setIsSentSuccessfully] = useState(false);

  function handleCustomOrderSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!clientName.trim()) {
      alert(isAr ? 'الرجاء إدخال اسمك الكريم' : 'Please enter your name');
      return;
    }

    // Compose a very descriptive WhatsApp message
    const categoryName = t.categories[selectedCategory as keyof typeof t.categories] || selectedCategory;
    const message = isAr
      ? `مرحباً، أود تقديم طلب تفصيل قطعة كروشيه يدوي خاصة:\n\n` +
        `👤 الاسم: ${clientName}\n` +
        `📦 القسم المطلوبة فيه: ${categoryName}\n` +
        `🎨 الألوان المفضلة: ${preferredColor}\n` +
        `📏 المقاسات المطلوبة: ${customDimensions || 'تفصيل قياسي'}\n` +
        `✍️ تفاصيل وإضافات خاصة: ${customDetails || 'لا توجد ملاحظات إضافية'}\n\n` +
        `أرجو إفادتي بالسعر التقديري والوقت المطلوب للتنفيذ والبدء بالعمل. شكراً جزيلاً!`
      : `Hello! I would like to request a custom handcrafted crochet order:\n\n` +
        `👤 Name: ${clientName}\n` +
        `📦 Category: ${categoryName}\n` +
        `🎨 Preferred Colors: ${preferredColor}\n` +
        `📏 Requested Sizes: ${customDimensions || 'Standard sizing'}\n` +
        `✍️ Special requests/details: ${customDetails || 'No additional notes'}\n\n` +
        `Please let me know the estimated cost, and the time required to complete the item. Thank you!`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    setIsSentSuccessfully(true);
    setTimeout(() => setIsSentSuccessfully(false), 5000);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Page Title & Intro */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-pink-50 dark:bg-pink-950/30 text-pink-600 dark:text-pink-400 font-bold text-xs mb-4"
        >
          <Scissors className="w-3.5 h-3.5" />
          <span>{isAr ? 'شغل يدوي وحياكة راقية 100%' : '100% Premium Hand-Stitched Craft'}</span>
        </motion.div>
        
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4">
          {t.contactUsTitle}
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
          {t.contactUsSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Info Cards & Hours (4 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick contact list */}
          <div className="bg-white dark:bg-zinc-900 border border-pink-100 dark:border-pink-950/20 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg font-serif font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-5 bg-pink-500 rounded-full" />
              <span>{t.contactInfo}</span>
            </h3>

            <div className="space-y-6">
              
              {/* WhatsApp Item */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-pink-50 dark:bg-pink-950/30 flex items-center justify-center text-pink-500 flex-shrink-0">
                  <MessageCircle className="w-5 h-5 fill-pink-500" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    {t.whatsLabel}
                  </h4>
                  <p className="text-sm font-extrabold text-gray-800 dark:text-gray-100 mt-0.5" dir="ltr">
                    +{whatsappNumber}
                  </p>
                </div>
              </div>

              {/* Phone Line */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-pink-50 dark:bg-pink-950/30 flex items-center justify-center text-pink-500 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    {t.phoneLabel}
                  </h4>
                  <p className="text-sm font-extrabold text-gray-800 dark:text-gray-100 mt-0.5" dir="ltr">
                    +{whatsappNumber}
                  </p>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-pink-50 dark:bg-pink-950/30 flex items-center justify-center text-pink-500 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    {t.addressLabel}
                  </h4>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-0.5 leading-relaxed">
                    {t.addressVal}
                  </p>
                </div>
              </div>

              {/* Work hours */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-pink-50 dark:bg-pink-950/30 flex items-center justify-center text-pink-500 flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    {t.workingHours}
                  </h4>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-0.5">
                    {t.workingHoursVal}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Slogan card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-pink-50 to-white dark:from-zinc-900 dark:to-zinc-950 border border-pink-100/60 dark:border-pink-950/20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 w-32 h-32 bg-pink-200/20 dark:bg-pink-950/10 rounded-full blur-xl pointer-events-none" />
            <Heart className="w-10 h-10 text-pink-500 fill-pink-500 mx-auto mb-3 animate-bounce" style={{ animationDuration: '4s' }} />
            <h4 className="font-serif font-bold text-pink-700 dark:text-pink-300 text-base mb-1">
              {isAr ? 'صُنِع خصيصاً لأجلك' : 'Crafted Exclusively For You'}
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs mx-auto">
              {isAr 
                ? 'كل قطعة هي لوحة فنية فريدة، لم تصنعها الآلات بل غُزلت بأنامل مفعمة بالحب والشغف لترافقك بكل فخر وتميز.' 
                : 'Each stitch is a unique masterpiece, spun not by machine, but by dedicated hands filled with passion and artistry.'}
            </p>
          </div>

        </div>

        {/* Right Column: Custom Order Request Form (7 Cols) */}
        <div className="lg:col-span-7">
          <div className="bg-white dark:bg-zinc-900 border border-pink-100 dark:border-pink-950/20 rounded-3xl p-6 sm:p-8 shadow-sm">
            
            <div className="mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-pink-500" />
              <h3 className="text-lg font-serif font-bold text-gray-900 dark:text-gray-100">
                {isAr ? 'طلب تفصيل قطعة خاصة ومخصصة' : 'Request a Custom Crafted Order'}
              </h3>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
              {isAr 
                ? 'هل تبحثين عن مقاس خاص؟ أو تفضلين ألواناً تتماشى مع فستانك المفضل؟ املئي الاستمارة التالية، وسيقوم النظام بتوجيهك للواتساب المباشر للاتفاق على كافة التفاصيل ومدة العمل.' 
                : 'Looking for a custom dimensions? Or prefer specific color combinations to match your style? Fill out this inquiry form, and it will auto-route you to direct WhatsApp to finalize yarn options and timing.'}
            </p>

            <form onSubmit={handleCustomOrderSubmit} className="space-y-4">
              
              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
                  {isAr ? 'الاسم الكريم' : 'Your Full Name'} *
                </label>
                <input
                  id="contact-name-input"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder={isAr ? 'مثال: أسماء أحمد' : 'e.g. Sarah Connor'}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-850 text-gray-950 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-pink-500"
                />
              </div>

              {/* Category selector & Color palette */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
                    {isAr ? 'قسم المنتجات المطلوبة' : 'Product Category'} *
                  </label>
                  <select
                    id="contact-category-select"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-850 text-gray-950 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-pink-500"
                  >
                    <option value="bags">{t.categories.bags}</option>
                    <option value="clothing">{t.categories.clothing}</option>
                    <option value="baby">{t.categories.baby}</option>
                    <option value="flowers">{t.categories.flowers}</option>
                    <option value="toys">{t.categories.toys}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
                    {isAr ? 'الألوان المفضلة (درجات البينك والأبيض مثلاً)' : 'Preferred Colors (Pink & White)'} *
                  </label>
                  <input
                    id="contact-color-input"
                    type="text"
                    required
                    value={preferredColor}
                    onChange={(e) => setPreferredColor(e.target.value)}
                    placeholder={isAr ? 'مثال: بينك مبهج مع لؤلؤي' : 'e.g. Baby pink and cream'}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-850 text-gray-950 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-pink-500"
                  />
                </div>
              </div>

              {/* Dimensions */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
                  {isAr ? 'القياسات أو المقاس المطلوب بالـ سم (اختياري)' : 'Custom Dimensions in cm (Optional)'}
                </label>
                <input
                  id="contact-dimensions-input"
                  type="text"
                  value={customDimensions}
                  onChange={(e) => setCustomDimensions(e.target.value)}
                  placeholder={isAr ? 'مثال: طول الشنطة 25 سم والعرض 15 سم' : 'e.g. Bag length 25cm, width 15cm'}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-850 text-gray-950 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-pink-500"
                />
              </div>

              {/* Details & Notes */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
                  {isAr ? 'تفاصيل الطلب الخاص وملاحظاتك الإضافية' : 'Special Order Details & Notes'}
                </label>
                <textarea
                  id="contact-details-input"
                  rows={4}
                  value={customDetails}
                  onChange={(e) => setCustomDetails(e.target.value)}
                  placeholder={isAr 
                    ? 'اكتبي هنا أي تفاصيل تودين إضافتها (نوع الغرزة، حياكة يدوية، إضافة بطانة داخلية، إلخ)...' 
                    : 'Describe what you have in mind (stitch style, inner lining, custom beads)...'}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-850 text-gray-950 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-pink-500"
                />
              </div>

              {/* Submit Custom Order to WhatsApp */}
              <button
                id="contact-submit-btn"
                type="submit"
                className="w-full py-4 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
              >
                <Send className="w-4 h-4 text-white" />
                <span>{isAr ? 'إرسال طلب الحياكة عبر واتساب' : 'Send Custom Request via WhatsApp'}</span>
              </button>

              {isSentSuccessfully && (
                <div className="text-center p-3 text-xs text-green-600 dark:text-green-400 font-bold bg-green-50 dark:bg-green-950/20 rounded-xl animate-fade-in mt-2">
                  ✓ {isAr ? 'تم توجيهك إلى واتساب بنجاح لبدء المحادثة!' : 'Successfully redirected to WhatsApp to start chat!'}
                </div>
              )}

            </form>

          </div>
        </div>

      </div>

    </div>
  );
}
