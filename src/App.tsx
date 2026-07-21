import React, { useState, useEffect } from 'react';
import { Product, AppSettings, Category } from './types';
import { generateDefaultProducts } from './data/defaultProducts';
import { translations, Language } from './data/translations';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import AdminPanel from './components/AdminPanel';
import ContactUs from './components/ContactUs';
import { 
  ShoppingBag, Shirt, Baby, Flower, Gamepad2, Layers, 
  Search, Sparkles, Filter, RefreshCw, ChevronRight, ArrowUpRight, Scissors, Heart 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // --- 1. State Initialization ---
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('app_lang');
    return (saved as Language) || 'ar';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('app_theme');
    return (saved as 'light' | 'dark') || 'light';
  });

  const [view, setView] = useState<'customer' | 'seller'>('customer');
  const [isContactView, setIsContactView] = useState(false);
  const [isAdminButtonVisible, setIsAdminButtonVisible] = useState<boolean>(() => {
    const saved = sessionStorage.getItem('is_admin_btn_visible');
    return saved === 'true'; // Default is false (hidden)
  });

  // Simulated live site metrics (Active users and total visits)
  const [activeUsers, setActiveUsers] = useState<number>(() => {
    return Math.floor(Math.random() * 9) + 16; // Random base: 16 to 24 active users
  });

  const [totalVisits, setTotalVisits] = useState<number>(() => {
    const saved = localStorage.getItem('site_total_visits');
    if (saved) {
      const parsed = parseInt(saved, 10);
      const updated = parsed + 1; // Increment on every load
      localStorage.setItem('site_total_visits', String(updated));
      return updated;
    } else {
      const initialBase = Math.floor(Math.random() * 500) + 1950; // High realistic baseline: 1950 to 2450
      localStorage.setItem('site_total_visits', String(initialBase));
      return initialBase;
    }
  });

  // App settings (WhatsApp number, admin password)
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('app_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {
      whatsappNumber: '201067208514', // Default WhatsApp number
      adminPassword: 'admin', // Default login passcode
    };
  });

  // Products database
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('app_products');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error(e);
      }
    }
    // Generate the 150 items on first launch
    return generateDefaultProducts();
  });

  // Customer Filtering States
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(1500);

  // Detail Modal State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- 2. Side Effects ---
  // Save settings & products to LocalStorage on updates
  useEffect(() => {
    localStorage.setItem('app_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('app_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    sessionStorage.setItem('is_admin_btn_visible', String(isAdminButtonVisible));
  }, [isAdminButtonVisible]);

  // Clean up old localStorage legacy key once on mount
  useEffect(() => {
    localStorage.removeItem('is_admin_btn_visible');
  }, []);

  // Dynamic updates for active users and visits simulation
  useEffect(() => {
    // 1. Fluctuating Active Users
    const activeInterval = setInterval(() => {
      setActiveUsers(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // -2, -1, 0, 1, or 2
        const next = prev + change;
        // Keep active users in a highly realistic range of 12 to 38
        return Math.max(12, Math.min(38, next));
      });
    }, 7000); // update every 7 seconds

    // 2. Simulated incoming other visitors incrementing total visits
    const visitsInterval = setInterval(() => {
      setTotalVisits(prev => {
        // 45% chance every 18s that a new user visits, incrementing count by 1 or 2
        if (Math.random() > 0.55) {
          const added = Math.floor(Math.random() * 2) + 1;
          const next = prev + added;
          localStorage.setItem('site_total_visits', String(next));
          return next;
        }
        return prev;
      });
    }, 18000);

    return () => {
      clearInterval(activeInterval);
      clearInterval(visitsInterval);
    };
  }, []);

  // Handle HTML document direction and language changes
  useEffect(() => {
    localStorage.setItem('app_lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  // Handle theme transitions
  useEffect(() => {
    localStorage.setItem('app_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // --- 3. Actions ---
  // Reset database back to 150 original items
  const handleResetDefaultDb = () => {
    const defaults = generateDefaultProducts();
    setProducts(defaults);
  };

  // Order Product via WhatsApp
  const handleOrderWhatsApp = (product: Product) => {
    const t = translations[lang];
    const categoryName = t.categories[product.category];
    const messageTemplate = t.whatsappMessageTemplate;
    
    const message = messageTemplate
      .replace('{name}', lang === 'ar' ? product.nameAr : product.nameEn)
      .replace('{code}', product.code)
      .replace('{price}', `${product.price} ${t.currency}`)
      .replace('{category}', categoryName);

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodedText}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
  };

  // View details modal trigger
  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  // --- 4. Filtering Logic ---
  const filteredProducts = products.filter(product => {
    const isAr = lang === 'ar';
    const matchesSearch = 
      product.nameAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.descriptionAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.descriptionEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.code.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesPrice = product.price <= maxPriceFilter;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  const t = translations[lang];
  const isAr = lang === 'ar';

  // Categories metadata with icons for dynamic styling
  const categoriesConfig = [
    { id: 'all', label: t.allCategories, icon: Layers },
    { id: 'bags', label: t.categories.bags, icon: ShoppingBag },
    { id: 'clothing', label: t.categories.clothing, icon: Shirt },
    { id: 'baby', label: t.categories.baby, icon: Baby },
    { id: 'flowers', label: t.categories.flowers, icon: Flower },
    { id: 'toys', label: t.categories.toys, icon: Gamepad2 },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-pink-50/20 dark:bg-zinc-950 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      
      {/* HEADER SECTION */}
      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
        view={view}
        setView={setView}
        isContactView={isContactView}
        setIsContactView={setIsContactView}
        isAdminButtonVisible={isAdminButtonVisible}
        setIsAdminButtonVisible={setIsAdminButtonVisible}
      />

      {/* MAIN CONTAINER */}
      <main className="flex-1">
        
        {/* VIEW 1: SELLER PANEL / ADMIN DASHBOARD */}
        {view === 'seller' ? (
          <AdminPanel
            products={products}
            setProducts={setProducts}
            settings={settings}
            setSettings={setSettings}
            lang={lang}
            onResetDefaultDb={handleResetDefaultDb}
            activeUsers={activeUsers}
            totalVisits={totalVisits}
          />
        ) : (
          /* VIEW 2: CUSTOMER FLOW */
          <>
            {isContactView ? (
              /* Sub-view: Contact Page */
              <ContactUs lang={lang} whatsappNumber={settings.whatsappNumber} />
            ) : (
              /* Sub-view: Dynamic Product Catalog (Default) */
              <>
                
                {/* HERO BANNER SECTION (Pink and White styled) */}
                <section className="relative overflow-hidden bg-gradient-to-b from-pink-100/40 via-pink-50/20 to-transparent dark:from-pink-950/10 dark:via-zinc-950/5 dark:to-transparent py-14 sm:py-20">
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[300px] bg-pink-200/20 dark:bg-pink-950/10 rounded-full blur-3xl pointer-events-none" />
                  
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    {/* Tiny promo banner */}
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white dark:bg-zinc-900 text-pink-600 dark:text-pink-400 font-bold text-xs shadow-sm border border-pink-100/50 dark:border-pink-950/20 mb-6"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isAr ? 'حياكة يدوية كروشيه 100%' : '100% Crochet Hand-Knitted Pieces'}</span>
                    </motion.div>

                    {/* App Slogan */}
                    <motion.h1 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-3xl sm:text-4xl md:text-5xl font-serif font-extrabold text-gray-900 dark:text-gray-50 tracking-tight leading-none max-w-3xl mx-auto"
                    >
                      {t.title}
                    </motion.h1>

                    <motion.p 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="mt-4 text-sm sm:text-base md:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed"
                    >
                      {t.subtitle}
                    </motion.p>

                    {/* SEARCH INPUT BAR WITH PINK GLOW */}
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="mt-10 max-w-xl mx-auto"
                    >
                      <div className="relative group">
                        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-pink-300 to-pink-500 opacity-20 group-focus-within:opacity-40 blur transition pointer-events-none" />
                        <div className="relative flex items-center bg-white dark:bg-zinc-900 rounded-2xl border border-pink-100 dark:border-zinc-800 shadow-md">
                          <div className="p-4 pl-5 pr-5 text-gray-400 flex-shrink-0">
                            <Search className="w-5 h-5 text-pink-500 dark:text-pink-400" />
                          </div>
                          <input
                            id="customer-search-input"
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={t.searchPlaceholder}
                            className="w-full py-4 text-sm sm:text-base bg-transparent border-none text-gray-950 dark:text-gray-50 focus:outline-none placeholder-gray-400 dark:placeholder-gray-500"
                          />
                          {searchQuery && (
                            <button
                              id="clear-search-btn"
                              onClick={() => setSearchQuery('')}
                              className="p-4 text-xs text-pink-500 hover:text-pink-600 font-bold transition-all"
                            >
                              {isAr ? 'مسح' : 'Clear'}
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>

                  </div>
                </section>

                {/* MAIN CATALOG WITH FILTERS */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                  
                  {/* Category filters (Responsive scrollable tabs) */}
                  <div className="mb-10">
                    <div className="flex items-center justify-between border-b border-pink-100 dark:border-pink-950/20 pb-3 mb-6">
                      <h2 className="text-base sm:text-lg font-serif font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
                        <Filter className="w-4.5 h-4.5 text-pink-500" />
                        <span>{isAr ? 'أقسام المتجر اليدوي' : 'Handmade Sections'}</span>
                      </h2>
                      <span className="text-xs text-gray-400 font-medium">
                        {isAr ? `يعرض ${filteredProducts.length} قطعة كروشيه` : `Showing ${filteredProducts.length} crochet items`}
                      </span>
                    </div>

                    {/* Tabs row */}
                    <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
                      {categoriesConfig.map(cat => {
                        const IconComponent = cat.icon;
                        const isSelected = activeCategory === cat.id;
                        return (
                          <button
                            id={`category-tab-${cat.id}`}
                            key={cat.id}
                            onClick={() => {
                              setActiveCategory(cat.id as Category);
                            }}
                            className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                              isSelected
                                ? 'bg-pink-500 text-white shadow-md shadow-pink-200/50 dark:shadow-none'
                                : 'bg-white dark:bg-zinc-900 text-gray-600 dark:text-gray-300 border border-pink-100/40 dark:border-pink-950/20 hover:border-pink-200 hover:text-pink-600'
                            }`}
                          >
                            <IconComponent className="w-4 h-4" />
                            <span>{cat.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Detailed Price Filter Widget */}
                    <div className="mt-6 p-5 bg-white dark:bg-zinc-900 border border-pink-50 dark:border-pink-950/20 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-600 dark:text-gray-300">
                          {isAr ? 'الحد الأقصى للسعر:' : 'Maximum Price:'}
                        </span>
                        <span className="text-sm font-extrabold text-pink-600 dark:text-pink-400">
                          {maxPriceFilter} {t.currency}
                        </span>
                      </div>
                      
                      <div className="w-full sm:w-72 flex items-center gap-3">
                        <span className="text-[10px] text-gray-400">50</span>
                        <input
                          id="price-range-slider"
                          type="range"
                          min="50"
                          max="1500"
                          step="50"
                          value={maxPriceFilter}
                          onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
                          className="w-full h-1.5 bg-pink-100 rounded-lg appearance-none cursor-pointer accent-pink-500"
                        />
                        <span className="text-[10px] text-gray-400">1500</span>
                      </div>

                      {/* Reset Filters button */}
                      {(activeCategory !== 'all' || searchQuery || maxPriceFilter < 1500) && (
                        <button
                          id="reset-all-filters-btn"
                          onClick={() => {
                            setActiveCategory('all');
                            setSearchQuery('');
                            setMaxPriceFilter(1500);
                          }}
                          className="text-xs text-pink-500 hover:text-pink-600 font-bold flex items-center gap-1"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>{isAr ? 'إعادة ضبط التصفية' : 'Reset Filters'}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* GRID OF PRODUCTS */}
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.length > 0 ? (
                      <motion.div 
                        layout 
                        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8"
                      >
                        {filteredProducts.map(product => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            lang={lang}
                            onViewDetails={handleViewDetails}
                            onOrderWhatsApp={handleOrderWhatsApp}
                          />
                        ))}
                      </motion.div>
                    ) : (
                      /* Fallback No Products Found screen */
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20 px-4 bg-white dark:bg-zinc-900 border border-pink-100 dark:border-pink-950/20 rounded-3xl"
                      >
                        <div className="w-14 h-14 bg-pink-50 dark:bg-pink-950/20 text-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Layers className="w-7 h-7" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">
                          {t.noProducts}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-sm mx-auto">
                          {isAr 
                            ? 'برجاء تجربة كلمات بحث أخرى أو زيادة نطاق السعر أو تصفير تصفية الأقسام للوصول لكافة قطع الكروشيه.' 
                            : 'Try using other keywords, increasing your price limit, or resetting filters to browse all crochet items.'}
                        </p>
                        
                        <button
                          id="no-products-reset-btn"
                          onClick={() => {
                            setActiveCategory('all');
                            setSearchQuery('');
                            setMaxPriceFilter(1500);
                          }}
                          className="mt-6 px-4 py-2.5 rounded-xl bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold transition shadow-sm"
                        >
                          {isAr ? 'إعادة ضبط كافة الفلاتر' : 'Reset All Filters'}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </section>

                {/* BESPOKE ADVOCACY CARD (Just before footer) */}
                <section className="bg-white dark:bg-zinc-900 border-t border-b border-pink-100/60 dark:border-pink-950/10 py-12">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4 text-center md:text-left rtl:md:text-right flex-col md:flex-row">
                      <div className="w-12 h-12 bg-pink-100 dark:bg-pink-950/50 rounded-full flex items-center justify-center text-pink-500 flex-shrink-0 animate-pulse">
                        <Scissors className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-lg text-gray-900 dark:text-gray-100">
                          {isAr ? 'هل تفضلين مقاساً خاصاً أو لوناً مميزاً؟' : 'Need Custom Dimensions or Color Options?'}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed max-w-xl">
                          {isAr 
                            ? 'نحن نوفر خدمة تفصيل الطلبات الخاصة يدوياً بالكامل. يمكنك اختيار خامتك المفضلة وتحديد الأبعاد المناسبة لطلبك بدقة.' 
                            : 'We offer fully customized handcrafting. You can select your preferred fiber and specify exactly the dimensions needed.'}
                        </p>
                      </div>
                    </div>
                    
                    <button
                      id="hero-bespoke-contact-btn"
                      onClick={() => setIsContactView(true)}
                      className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-pink-50 dark:bg-zinc-800 text-pink-600 dark:text-pink-400 font-extrabold text-xs sm:text-sm hover:bg-pink-100 transition-colors border border-pink-200/50 dark:border-zinc-700"
                    >
                      <span>{isAr ? 'تقديم طلب مخصص الآن' : 'Request Custom Order'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </section>

              </>
            )}
          </>
        )}

      </main>

      {/* DETAIL MODAL FOR PRODUCT POPUP */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        lang={lang}
        onOrderWhatsApp={handleOrderWhatsApp}
      />

      {/* FOOTER SECTION */}
      <footer className="bg-white dark:bg-zinc-950 border-t border-pink-100 dark:border-pink-950/20 py-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-pink-100 dark:bg-pink-950/50 flex items-center justify-center text-pink-500">
              <Heart className="w-4.5 h-4.5 fill-pink-500 text-pink-500" />
            </div>
            <span className="text-xs font-serif font-bold text-gray-800 dark:text-gray-200">
              {t.title}
            </span>
          </div>

          <p className="text-[11px] text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} Crochet Threads. Handcrafted with passion. 
            All Rights Reserved.
          </p>

          <button
            id="footer-contact-link"
            onClick={() => {
              setView('customer');
              setIsContactView(true);
            }}
            className="text-xs text-pink-500 hover:text-pink-600 font-bold transition-all"
          >
            {t.contactUs}
          </button>

        </div>
      </footer>

    </div>
  );
}
