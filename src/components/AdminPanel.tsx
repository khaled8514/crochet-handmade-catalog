import React, { useState } from 'react';
import { Product, AppSettings, Category } from '../types';
import { translations, Language } from '../data/translations';
import { 
  Plus, Edit, Trash2, Key, LogOut, Check, Sparkles, 
  Settings, Grid, TrendingUp, AlertCircle, RefreshCw, Eye, X,
  Upload, Image, Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminPanelProps {
  products: Product[];
  setProducts: (p: Product[]) => void;
  settings: AppSettings;
  setSettings: (s: AppSettings) => void;
  lang: Language;
  onResetDefaultDb: () => void;
  activeUsers?: number;
  totalVisits?: number;
}

// Preset images for convenience
const PRESET_IMAGES: Record<Exclude<Category, 'all'>, string[]> = {
  bags: [
    'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
  ],
  clothing: [
    'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1574164904299-3a102b110380?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80',
  ],
  baby: [
    'https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
  ],
  flowers: [
    'https://images.unsplash.com/photo-1599408162145-89073474320c?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
  ],
  toys: [
    'https://images.unsplash.com/photo-1611085583191-a3b1a1a89c3f?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80',
  ],
};

export default function AdminPanel({
  products,
  setProducts,
  settings,
  setSettings,
  lang,
  onResetDefaultDb,
  activeUsers = 15,
  totalVisits = 1850,
}: AdminPanelProps) {
  const t = translations[lang];
  const isAr = lang === 'ar';

  // Authorization state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('admin_session') === 'true';
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);

  // App settings state
  const [whatsappInput, setWhatsappInput] = useState(settings.whatsappNumber);
  const [passwordChangeInput, setPasswordChangeInput] = useState(settings.adminPassword || 'admin');

  // Form states (Add/Edit)
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form inputs
  const [nameArInput, setNameArInput] = useState('');
  const [nameEnInput, setNameEnInput] = useState('');
  const [descArInput, setDescArInput] = useState('');
  const [descEnInput, setDescEnInput] = useState('');
  const [priceInput, setPriceInput] = useState<number | ''>('');
  const [categoryInput, setCategoryInput] = useState<Exclude<Category, 'all'>>('bags');
  const [imageInput, setImageInput] = useState('');
  const [codeInput, setCodeInput] = useState('');
  const [isNewInput, setIsNewInput] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  // Read file and convert to base64
  const processImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert(isAr ? 'عذراً، يجب اختيار ملف صورة صالح!' : 'Sorry, you must select a valid image file!');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === 'string') {
        setImageInput(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  // Notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filters for Admin Table
  const [adminSearch, setAdminSearch] = useState('');
  const [adminCatFilter, setAdminCatFilter] = useState<Category>('all');

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  }

  // Handle Login
  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const correctPassword = settings.adminPassword || 'admin';
    if (passwordInput === correctPassword) {
      setIsAuthenticated(true);
      setLoginError(false);
      sessionStorage.setItem('admin_session', 'true');
    } else {
      setLoginError(true);
    }
  }

  // Handle Logout
  function handleLogout() {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_session');
    setPasswordInput('');
  }

  // Handle Settings update
  function handleUpdateSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!whatsappInput.trim()) return;
    if (!passwordChangeInput.trim()) return;
    const cleanNumber = whatsappInput.replace(/\D/g, ''); // strip spaces, pluses
    setSettings({
      ...settings,
      whatsappNumber: cleanNumber,
      adminPassword: passwordChangeInput.trim(),
    });
    showToast(t.settingsSuccess);
  }

  // Open Form for Adding
  function openAddForm() {
    setEditingProduct(null);
    setNameArInput('');
    setNameEnInput('');
    setDescArInput('');
    setDescEnInput('');
    setPriceInput('');
    setCategoryInput('bags');
    setImageInput(PRESET_IMAGES.bags[0]);
    setCodeInput(`CR-BG-${100 + products.length + 1}`);
    setIsNewInput(true);
    setIsFormOpen(true);
  }

  // Open Form for Editing
  function openEditForm(product: Product) {
    setEditingProduct(product);
    setNameArInput(product.nameAr);
    setNameEnInput(product.nameEn);
    setDescArInput(product.descriptionAr);
    setDescEnInput(product.descriptionEn);
    setPriceInput(product.price);
    setCategoryInput(product.category);
    setImageInput(product.image);
    setCodeInput(product.code);
    setIsNewInput(product.isNew);
    setIsFormOpen(true);
  }

  // Handle Form Submit (Add/Edit)
  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!nameArInput.trim() || !nameEnInput.trim() || !priceInput || !imageInput.trim() || !codeInput.trim()) {
      alert(isAr ? 'برجاء ملء كافة الحقول الإجبارية' : 'Please fill all required fields');
      return;
    }

    const updatedProduct: Product = {
      id: editingProduct ? editingProduct.id : `${categoryInput}-${Date.now()}`,
      nameAr: nameArInput,
      nameEn: nameEnInput,
      descriptionAr: descArInput || `${nameArInput}. منتج كروشيه يدوي فاخر وعالي الجودة.`,
      descriptionEn: descEnInput || `${nameEnInput}. Premium high-quality handcrafted crochet.`,
      price: Number(priceInput),
      category: categoryInput,
      image: imageInput,
      code: codeInput,
      isNew: isNewInput,
      createdAt: editingProduct ? editingProduct.createdAt : new Date().toISOString(),
    };

    if (editingProduct) {
      // Edit existing
      setProducts(products.map(p => p.id === editingProduct.id ? updatedProduct : p));
      showToast(t.editSuccess);
    } else {
      // Add new
      setProducts([updatedProduct, ...products]);
      showToast(t.addSuccess);
    }

    setIsFormOpen(false);
    setEditingProduct(null);
  }

  // Delete product
  function handleDeleteProduct(id: string) {
    if (confirm(isAr ? 'هل أنت متأكد من رغبتك في حذف هذا المنتج نهائياً؟' : 'Are you sure you want to permanently delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
      showToast(t.deleteSuccess);
    }
  }

  // Reset Default Db Handler
  function handleResetDbWithConfirm() {
    if (confirm(isAr ? 'تحذير: سيتم مسح التغييرات وإعادة تعيين الـ 150 منتج الافتراضية. هل تريد الاستمرار؟' : 'Warning: This will wipe changes and restore the 150 default products. Do you want to continue?')) {
      onResetDefaultDb();
      showToast(t.resetDbSuccess);
    }
  }

  // Filtered list for table
  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      p.nameAr.toLowerCase().includes(adminSearch.toLowerCase()) ||
      p.nameEn.toLowerCase().includes(adminSearch.toLowerCase()) ||
      p.code.toLowerCase().includes(adminSearch.toLowerCase());
    const matchesCat = adminCatFilter === 'all' || p.category === adminCatFilter;
    return matchesSearch && matchesCat;
  });

  // Category counts
  const categoriesList: Exclude<Category, 'all'>[] = ['bags', 'clothing', 'baby', 'flowers', 'toys'];
  const newProductsCount = products.filter(p => p.isNew).length;

  // Render Login screen if not authorized
  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white dark:bg-zinc-900 border border-pink-100 dark:border-pink-950/20 rounded-3xl p-8 shadow-xl pink-glow"
        >
          <div className="flex flex-col items-center mb-6">
            <div className="w-14 h-14 bg-pink-100 dark:bg-pink-950/50 rounded-2xl flex items-center justify-center text-pink-500 mb-4">
              <Key className="w-7 h-7" />
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 dark:text-gray-100 text-center">
              {t.adminLoginTitle}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-1.5">
              {t.adminLoginSubtitle}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                {isAr ? 'الرقم السري للوحة' : 'Access Password'}
              </label>
              <input
                id="admin-password-input"
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder={t.passwordPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-850 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 transition-shadow"
              />
            </div>

            {loginError && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 text-xs text-red-500 font-bold bg-red-50 dark:bg-red-950/20 p-3 rounded-xl border border-red-100 dark:border-red-950/30"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{t.loginError}</span>
              </motion.div>
            )}

            <button
              id="admin-login-submit"
              type="submit"
              className="w-full py-3.5 rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-extrabold text-sm transition shadow-sm hover:shadow active:scale-[0.99]"
            >
              {t.loginButton}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.9 }}
            className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-green-500 text-white px-6 py-3.5 rounded-full text-sm font-bold shadow-lg flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Welcome Title */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 dark:text-gray-100">
            {t.sellerPanel}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {isAr 
              ? 'أهلاً بك مجدداً في لوحة تحكم المتجر. هنا يمكنك إضافة قطع كروشيه جديدة، تحديث الأسعار، وحذف منتهية الصلاحية.' 
              : 'Welcome to your shop management panel. Add new designs, manage catalog prices, and view stats.'}
          </p>
        </div>
        
        <button
          id="admin-logout-btn"
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 font-bold text-xs hover:bg-red-500 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>{t.logoutButton}</span>
        </button>
      </div>

      {/* Grid Layout: Stats & Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Quick Stats Widget */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 border border-pink-100 dark:border-pink-950/20 rounded-3xl p-6 shadow-sm">
          <h2 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
            <Grid className="w-4.5 h-4.5 text-pink-500" />
            <span>{t.statsTitle}</span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            <div className="p-4 rounded-2xl bg-pink-50/50 dark:bg-pink-950/10 border border-pink-100/30 dark:border-pink-950/10 text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-pink-600 dark:text-pink-400 block mb-1">
                {products.length}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">
                {t.totalProducts}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-pink-50/50 dark:bg-pink-950/10 border border-pink-100/30 dark:border-pink-950/10 text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-pink-600 dark:text-pink-400 block mb-1">
                5
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">
                {t.totalCategories}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-pink-50/50 dark:bg-pink-950/10 border border-pink-100/30 dark:border-pink-950/10 text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-pink-600 dark:text-pink-400 block mb-1">
                {newProductsCount}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">
                {t.newProductsCount}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-pink-50/50 dark:bg-pink-950/10 border border-pink-100/30 dark:border-pink-950/10 text-center relative overflow-hidden">
              <span className="absolute top-2.5 right-2.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-pink-600 dark:text-pink-400 block mb-1">
                {activeUsers}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">
                {t.activeUsersLabel}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-pink-50/50 dark:bg-pink-950/10 border border-pink-100/30 dark:border-pink-950/10 text-center col-span-2 sm:col-span-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-pink-600 dark:text-pink-400 block mb-1">
                {totalVisits.toLocaleString()}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">
                {t.totalVisitsLabel}
              </span>
            </div>
          </div>

          <div className="mt-4 p-3 bg-pink-50/30 dark:bg-pink-950/5 border border-pink-100/30 dark:border-pink-950/5 rounded-xl flex items-center justify-between">
            <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-pink-500" />
              {isAr ? 'لحماية المتجر من الضياع، يمكنك دائماً تصفير قاعدة البيانات وإعادتها لقيمها الأصلية' : 'To restore state, you can reset the entire database to default.'}
            </span>
            <button
              id="reset-db-btn"
              onClick={handleResetDbWithConfirm}
              className="flex items-center gap-1 px-3 py-1.5 bg-pink-100 dark:bg-pink-950/40 text-pink-600 dark:text-pink-400 rounded-lg text-[10px] sm:text-xs font-bold hover:bg-pink-200 transition"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{t.resetDb}</span>
            </button>
          </div>
        </div>

        {/* Store settings */}
        <div className="bg-white dark:bg-zinc-900 border border-pink-100 dark:border-pink-950/20 rounded-3xl p-6 shadow-sm">
          <h2 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
            <Settings className="w-4.5 h-4.5 text-pink-500" />
            <span>{t.settingsTitle}</span>
          </h2>

          <form onSubmit={handleUpdateSettings} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 mb-2">
                {t.whatsappNumLabel}
              </label>
              <input
                id="admin-settings-whatsapp-input"
                type="text"
                required
                value={whatsappInput}
                onChange={(e) => setWhatsappInput(e.target.value)}
                placeholder="e.g. 201234567890"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-850 text-gray-950 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-pink-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 mb-2">
                {isAr ? 'الرقم السري الجديد للوحة التحكم' : 'New Panel Password'}
              </label>
              <input
                id="admin-settings-password-input"
                type="text"
                required
                value={passwordChangeInput}
                onChange={(e) => setPasswordChangeInput(e.target.value)}
                placeholder={isAr ? 'أدخل كلمة مرور جديدة' : 'Enter new password'}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-850 text-gray-950 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-pink-500"
              />
            </div>

            <button
              id="admin-settings-save-btn"
              type="submit"
              className="w-full py-2.5 rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs transition"
            >
              {t.updateSettingsBtn}
            </button>
          </form>
        </div>

      </div>

      {/* Products table toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        
        {/* Adding button */}
        <button
          id="admin-add-product-btn"
          onClick={openAddForm}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white font-bold text-sm transition-all shadow-sm active:scale-[0.99]"
        >
          <Plus className="w-4 h-4" />
          <span>{t.addNewProduct}</span>
        </button>

        {/* Search & filter toolbar */}
        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-2">
          {/* Quick search */}
          <input
            id="admin-search-input"
            type="text"
            value={adminSearch}
            onChange={(e) => setAdminSearch(e.target.value)}
            placeholder={isAr ? 'ابحث بالاسم أو الكود...' : 'Search by name or code...'}
            className="w-full sm:w-48 px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-900 dark:text-gray-100"
          />

          {/* Quick Category filter */}
          <select
            id="admin-category-filter"
            value={adminCatFilter}
            onChange={(e) => setAdminCatFilter(e.target.value as Category)}
            className="w-full sm:w-40 px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-900 dark:text-gray-100"
          >
            <option value="all">{isAr ? 'جميع الأقسام' : 'All Sections'}</option>
            {categoriesList.map(cat => (
              <option key={cat} value={cat}>{t.categories[cat]}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main product management list/table */}
      <div className="bg-white dark:bg-zinc-900 border border-pink-100 dark:border-pink-950/20 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left rtl:text-right">
            <thead>
              <tr className="border-b border-pink-50 dark:border-pink-950/10 bg-pink-50/10 dark:bg-zinc-950/20 text-gray-400 dark:text-gray-500 font-bold text-[10px] uppercase tracking-wider">
                <th className="px-6 py-4">{isAr ? 'المنتج' : 'Product'}</th>
                <th className="px-6 py-4">{isAr ? 'الكود' : 'Code'}</th>
                <th className="px-6 py-4">{isAr ? 'القسم' : 'Category'}</th>
                <th className="px-6 py-4">{isAr ? 'السعر' : 'Price'}</th>
                <th className="px-6 py-4">{isAr ? 'شعار جديد' : 'New?'}</th>
                <th className="px-6 py-4 text-center">{isAr ? 'الإجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 dark:divide-pink-950/10">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <tr key={product.id} className="text-xs sm:text-sm hover:bg-pink-50/10 dark:hover:bg-zinc-850/10 transition-colors">
                    
                    {/* Item Info */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.nameAr}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-lg object-cover bg-gray-50"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80';
                          }}
                        />
                        <div>
                          <p className="font-bold text-gray-800 dark:text-gray-100 line-clamp-1">
                            {isAr ? product.nameAr : product.nameEn}
                          </p>
                          <p className="text-[10px] text-gray-400 dark:text-gray-500 line-clamp-1">
                            {isAr ? product.descriptionAr : product.descriptionEn}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Sku Code */}
                    <td className="px-6 py-4 font-mono text-xs text-gray-500 dark:text-gray-400">
                      {product.code}
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-950/20">
                        {t.categories[product.category]}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4 font-bold text-pink-600 dark:text-pink-400">
                      {product.price} {t.currency}
                    </td>

                    {/* New Badge Status */}
                    <td className="px-6 py-4">
                      {product.isNew ? (
                        <span className="text-[10px] font-bold text-green-600 bg-green-50 dark:bg-green-950/20 px-2 py-0.5 rounded">
                          {isAr ? 'نعم' : 'Yes'}
                        </span>
                      ) : (
                        <span className="text-[10px] text-gray-400">
                          {isAr ? 'لا' : 'No'}
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          id={`edit-product-${product.id}`}
                          onClick={() => openEditForm(product)}
                          className="p-1.5 rounded-lg text-blue-500 hover:bg-blue-50 dark:hover:bg-zinc-800 transition"
                          title={t.editProduct}
                        >
                          <Edit className="w-4.5 h-4.5" />
                        </button>
                        <button
                          id={`delete-product-${product.id}`}
                          onClick={() => handleDeleteProduct(product.id)}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-zinc-800 transition"
                          title={t.deleteButton}
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-sm text-gray-500">
                    {t.noProducts}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sliding Dialog / Form for Add & Edit */}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Form Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl z-10 border border-pink-100 dark:border-pink-950/20 max-h-[90vh] flex flex-col"
            >
              {/* Form Header */}
              <div className="p-6 border-b border-pink-50 dark:border-pink-950/10 flex items-center justify-between bg-pink-50/10 dark:bg-zinc-950/20">
                <h3 className="font-serif font-bold text-lg text-gray-900 dark:text-gray-100">
                  {editingProduct ? t.editProduct : t.addNewProduct}
                </h3>
                <button
                  id="close-form-btn"
                  onClick={() => setIsFormOpen(false)}
                  className="p-1.5 rounded-full text-gray-400 hover:text-pink-600 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Scrollable Body */}
              <form onSubmit={handleFormSubmit} className="p-6 overflow-y-auto flex-1 space-y-4">
                
                {/* 2 Cols: Names */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                      {t.productNameAr} *
                    </label>
                    <input
                      id="product-name-ar-input"
                      type="text"
                      required
                      value={nameArInput}
                      onChange={(e) => setNameArInput(e.target.value)}
                      placeholder="مثال: حقيبة يد خوخي رقيقة"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-950 dark:text-gray-50 focus:ring-1 focus:ring-pink-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                      {t.productNameEn} *
                    </label>
                    <input
                      id="product-name-en-input"
                      type="text"
                      required
                      value={nameEnInput}
                      onChange={(e) => setNameEnInput(e.target.value)}
                      placeholder="e.g. Sweet Peach Handbag"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-950 dark:text-gray-50 focus:ring-1 focus:ring-pink-500"
                    />
                  </div>
                </div>

                {/* 2 Cols: Price, Category & Code */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                      {t.priceLabel} ({t.currency}) *
                    </label>
                    <input
                      id="product-price-input"
                      type="number"
                      required
                      min={1}
                      value={priceInput}
                      onChange={(e) => setPriceInput(e.target.value === '' ? '' : Number(e.target.value))}
                      placeholder="e.g. 350"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-950 dark:text-gray-50 focus:ring-1 focus:ring-pink-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                      {t.categoryLabel} *
                    </label>
                    <select
                      id="product-category-input"
                      required
                      value={categoryInput}
                      onChange={(e) => {
                        const cat = e.target.value as Exclude<Category, 'all'>;
                        setCategoryInput(cat);
                        // Auto populate first preset image for new category if the user hasn't typed much
                        setImageInput(PRESET_IMAGES[cat][0]);
                      }}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-950 dark:text-gray-50 focus:ring-1 focus:ring-pink-500"
                    >
                      {categoriesList.map(cat => (
                        <option key={cat} value={cat}>{t.categories[cat]}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                      {t.productCode} *
                    </label>
                    <input
                      id="product-code-input"
                      type="text"
                      required
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      placeholder="e.g. CR-BG-101"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-950 dark:text-gray-50 focus:ring-1 focus:ring-pink-500"
                    />
                  </div>
                </div>

                {/* Descriptions (Arabic / English) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                      {t.descriptionAr}
                    </label>
                    <textarea
                      id="product-desc-ar-input"
                      rows={3}
                      value={descArInput}
                      onChange={(e) => setDescArInput(e.target.value)}
                      placeholder="اكتب وصفاً جذاباً للقطعة وخامات الحياكة والمميزات..."
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-950 dark:text-gray-50 focus:ring-1 focus:ring-pink-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                      {t.descriptionEn}
                    </label>
                    <textarea
                      id="product-desc-en-input"
                      rows={3}
                      value={descEnInput}
                      onChange={(e) => setDescEnInput(e.target.value)}
                      placeholder="Write premium description, fibers used, custom sizes, etc..."
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-950 dark:text-gray-50 focus:ring-1 focus:ring-pink-500"
                    />
                  </div>
                </div>

                 {/* Image Input & Presets */}
                 <div className="p-4 rounded-2xl border border-pink-100 dark:border-pink-950/20 bg-pink-50/10 dark:bg-zinc-950/10 space-y-4">
                   <div>
                     <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
                       {isAr ? 'صورة المنتج (اختر من جهازك أو ضع رابطاً)' : 'Product Image (Upload from device or paste link)'} *
                     </label>
 
                     {/* Drag and drop zone & Preview */}
                     <div 
                       onDragOver={handleDragOver}
                       onDragLeave={handleDragLeave}
                       onDrop={handleDrop}
                       className={`relative border-2 border-dashed rounded-2xl p-6 transition-all duration-200 flex flex-col items-center justify-center text-center ${
                         imageInput 
                           ? 'border-pink-300 dark:border-pink-900/40 bg-pink-50/5 dark:bg-zinc-950/5' 
                           : isDragging 
                             ? 'border-pink-500 bg-pink-50/40 dark:bg-pink-950/20 scale-[1.01]' 
                             : 'border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-pink-400 dark:hover:border-pink-900/60'
                       }`}
                     >
                       {imageInput ? (
                         <div className="flex flex-col items-center gap-3">
                           <div className="relative w-28 h-28 rounded-xl overflow-hidden shadow-md border border-pink-100 dark:border-zinc-800 bg-gray-50">
                             <img 
                               src={imageInput} 
                               alt="Product Preview" 
                               className="w-full h-full object-cover"
                               onError={(e) => {
                                 (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80';
                               }}
                             />
                             <button
                               type="button"
                               onClick={() => setImageInput('')}
                               className="absolute top-1 right-1 p-1 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-sm transition"
                               title={isAr ? 'إزالة الصورة' : 'Remove Image'}
                             >
                               <X className="w-3.5 h-3.5" />
                             </button>
                           </div>
                           <div className="text-[10px] text-gray-500 dark:text-gray-400 font-mono max-w-[250px] truncate">
                             {imageInput.startsWith('data:') 
                               ? (isAr ? '📸 تم رفع الصورة من جهازك بنجاح' : '📸 Image uploaded from device') 
                               : imageInput}
                           </div>
                         </div>
                       ) : (
                         <label className="cursor-pointer flex flex-col items-center gap-2 group w-full">
                           <input 
                             type="file" 
                             accept="image/*" 
                             onChange={handleFileChange} 
                             className="hidden" 
                           />
                           <div className="w-10 h-10 rounded-full bg-pink-50 dark:bg-pink-950/30 flex items-center justify-center text-pink-500 group-hover:scale-110 transition duration-200">
                             <Upload className="w-5 h-5" />
                           </div>
                           <div>
                             <p className="text-xs font-bold text-gray-700 dark:text-gray-200">
                               {isAr ? 'اسحب صورتك هنا أو تصفح الملفات' : 'Drag & drop image here, or browse'}
                             </p>
                             <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                               {isAr ? 'يدعم صيغ PNG, JPG, JPEG أو صور الكاميرا' : 'Supports PNG, JPG, JPEG or camera snaps'}
                             </p>
                           </div>
                         </label>
                       )}
                     </div>
                   </div>
 
                   {/* Divider */}
                   <div className="relative flex items-center justify-center my-3">
                     <div className="absolute inset-0 flex items-center">
                       <div className="w-full border-t border-gray-200 dark:border-zinc-800" />
                     </div>
                     <span className="relative px-3 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase bg-pink-50 dark:bg-zinc-900">
                       {isAr ? 'أو ضع رابط صورة مباشر' : 'Or paste direct image URL'}
                     </span>
                   </div>
 
                   {/* Manual URL link input */}
                   <div>
                     <input
                       id="product-image-input"
                       type="url"
                       value={imageInput.startsWith('data:') ? '' : imageInput}
                       onChange={(e) => setImageInput(e.target.value)}
                       placeholder={t.imagePlaceholder}
                       className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-950 dark:text-gray-50 focus:ring-1 focus:ring-pink-500"
                     />
                   </div>
 
                   {/* Preset quick buttons */}
                   <div className="pt-2 border-t border-pink-50 dark:border-pink-950/10">
                     <span className="block text-[10px] text-gray-400 dark:text-gray-500 mb-2">
                       💡 {t.quickPresetImages}:
                     </span>
                     <div className="flex gap-2 overflow-x-auto pb-1">
                       {PRESET_IMAGES[categoryInput].map((url) => (
                         <button
                           key={url}
                           type="button"
                           onClick={() => setImageInput(url)}
                           className={`relative flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 transition ${
                             imageInput === url ? 'border-pink-500 scale-95 shadow-sm' : 'border-transparent opacity-85 hover:opacity-100'
                           }`}
                         >
                           <img src={url} alt="Preset" className="w-full h-full object-cover" />
                         </button>
                       ))}
                     </div>
                   </div>
                 </div>

                {/* Checkbox for New badge */}
                <div className="flex items-center gap-2">
                  <input
                    id="product-isnew-input"
                    type="checkbox"
                    checked={isNewInput}
                    onChange={(e) => setIsNewInput(e.target.checked)}
                    className="w-4.5 h-4.5 rounded border-gray-300 text-pink-600 focus:ring-pink-500"
                  />
                  <label htmlFor="product-isnew-input" className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    {isAr ? 'عرض لافتة منتج "جديد" على الكارت' : 'Show "New" badge on product card'}
                  </label>
                </div>

                {/* Footer Buttons inside modal */}
                <div className="flex items-center justify-end gap-2 pt-4 border-t border-pink-50 dark:border-pink-950/10">
                  <button
                    id="admin-form-cancel"
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="px-4 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-gray-300 text-xs font-bold"
                  >
                    {t.cancelButton}
                  </button>
                  <button
                    id="admin-form-submit"
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold transition"
                  >
                    {t.saveButton}
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
