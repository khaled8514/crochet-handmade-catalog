import { useState } from 'react';
import { Sun, Moon, Languages, Store, UserCheck, Phone, Heart } from 'lucide-react';
import { translations, Language } from '../data/translations';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  lang: Language;
  setLang: (l: Language) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  view: 'customer' | 'seller';
  setView: (v: 'customer' | 'seller') => void;
  isContactView: boolean;
  setIsContactView: (v: boolean) => void;
  isAdminButtonVisible: boolean;
  setIsAdminButtonVisible: (v: boolean) => void;
}

export default function Header({
  lang,
  setLang,
  theme,
  toggleTheme,
  view,
  setView,
  isContactView,
  setIsContactView,
  isAdminButtonVisible,
  setIsAdminButtonVisible,
}: HeaderProps) {
  const t = translations[lang];
  const isAr = lang === 'ar';

  const [logoClicks, setLogoClicks] = useState<number>(0);
  const [lastClickTime, setLastClickTime] = useState<number>(0);
  const [secretToast, setSecretToast] = useState<string | null>(null);

  const handleLogoClick = () => {
    const now = Date.now();
    setView('customer');
    setIsContactView(false);

    if (now - lastClickTime < 1500) {
      const newClicks = logoClicks + 1;
      setLogoClicks(newClicks);
      if (newClicks >= 5) {
        const nextState = !isAdminButtonVisible;
        setIsAdminButtonVisible(nextState);
        setLogoClicks(0);
        
        const msg = isAr 
          ? (nextState ? '🔓 تم إظهار زر لوحة التحكم للمتجر!' : '🔒 تم إخفاء زر لوحة التحكم!')
          : (nextState ? '🔓 Seller Panel button is now visible!' : '🔒 Seller Panel button is now hidden!');
        
        setSecretToast(msg);
        setTimeout(() => setSecretToast(null), 3500);
      }
    } else {
      setLogoClicks(1);
    }
    setLastClickTime(now);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-pink-100 dark:border-pink-950/30 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Title */}
          <div 
            className="flex items-center space-x-2 cursor-pointer rtl:space-x-reverse"
            onClick={handleLogoClick}
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-pink-100 dark:bg-pink-950/50 text-pink-500 dark:text-pink-400">
              <Heart className="w-6 h-6 animate-pulse fill-pink-500 dark:fill-pink-400" />
              <div className="absolute -inset-1 rounded-full border border-pink-200 dark:border-pink-950/40 opacity-70 animate-ping pointer-events-none" style={{ animationDuration: '3s' }} />
            </div>
            <div>
              <h1 className="font-serif text-lg sm:text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                {t.title}
              </h1>
              <p className="text-[10px] sm:text-xs text-pink-500 dark:text-pink-400 font-medium">
                100% Handcrafted
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-1 sm:gap-2">
            
            {/* View Switcher: Browse Products / Contact */}
            {view === 'customer' && (
              <div className="hidden md:flex items-center gap-1 bg-pink-50 dark:bg-zinc-900 p-1 rounded-full border border-pink-100 dark:border-pink-900/10">
                <button
                  id="nav-products-btn"
                  onClick={() => setIsContactView(false)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    !isContactView
                      ? 'bg-pink-500 text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-300 hover:text-pink-600'
                  }`}
                >
                  {t.allCategories}
                </button>
                <button
                  id="nav-contact-btn"
                  onClick={() => setIsContactView(true)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    isContactView
                      ? 'bg-pink-500 text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-300 hover:text-pink-600'
                  }`}
                >
                  {t.contactUs}
                </button>
              </div>
            )}

            {/* Mobile Contact Toggle Link */}
            {view === 'customer' && (
              <button
                id="mobile-contact-toggle"
                onClick={() => setIsContactView(!isContactView)}
                className="md:hidden flex items-center justify-center p-2 rounded-full text-gray-500 hover:text-pink-600 hover:bg-pink-50 dark:hover:bg-zinc-900 dark:text-gray-400 transition"
              >
                {isContactView ? <Store className="w-5 h-5" /> : <Phone className="w-5 h-5" />}
              </button>
            )}

            {/* Language Toggle */}
            <button
              id="lang-toggle-btn"
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="flex items-center justify-center p-2.5 rounded-full text-gray-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-50 dark:hover:bg-zinc-900 transition-colors"
              title={lang === 'ar' ? 'English' : 'العربية'}
            >
              <Languages className="w-5 h-5" />
              <span className="hidden sm:inline text-xs font-semibold ml-1 mr-1">
                {lang === 'ar' ? 'EN' : 'عربي'}
              </span>
            </button>

            {/* Theme Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              className="flex items-center justify-center p-2.5 rounded-full text-gray-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-50 dark:hover:bg-zinc-900 transition-colors"
              title={theme === 'light' ? t.themeDark : t.themeLight}
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-gray-700" />
              ) : (
                <Sun className="w-5 h-5 text-yellow-400" />
              )}
            </button>

            {/* Admin / Customer Portal Switcher */}
            {(isAdminButtonVisible || view === 'seller') && (
              <button
                id="portal-toggle-btn"
                onClick={() => {
                  setView(view === 'customer' ? 'seller' : 'customer');
                  setIsContactView(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold transition-all ${
                  view === 'seller'
                    ? 'bg-pink-600 text-white hover:bg-pink-700'
                    : 'bg-white dark:bg-zinc-900 text-pink-600 dark:text-pink-400 border border-pink-200 dark:border-pink-900/30 hover:bg-pink-50 dark:hover:bg-zinc-800'
                }`}
              >
                {view === 'seller' ? (
                  <>
                    <Store className="w-4 h-4" />
                    <span>{t.customerPanel}</span>
                  </>
                ) : (
                  <>
                    <UserCheck className="w-4 h-4" />
                    <span>{t.sellerPanel}</span>
                  </>
                )}
              </button>
            )}

          </div>
        </div>
      </div>

      {/* Secret Admin Toggle Toast */}
      <AnimatePresence>
        {secretToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-2 font-bold text-xs"
          >
            <span>{secretToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
