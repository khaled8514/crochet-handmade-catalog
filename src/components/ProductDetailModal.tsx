import { Product } from '../types';
import { translations, Language } from '../data/translations';
import { X, ShoppingBag, Check, Sparkles, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onOrderWhatsApp: (p: Product) => void;
}

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  lang,
  onOrderWhatsApp,
}: ProductDetailModalProps) {
  if (!isOpen || !product) return null;

  const t = translations[lang];
  const isAr = lang === 'ar';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-3xl bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl z-10 border border-pink-100 dark:border-pink-950/20"
        >
          {/* Close button */}
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 dark:bg-zinc-800/95 text-gray-500 dark:text-gray-400 hover:text-pink-600 dark:hover:text-pink-400 transition shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image section */}
            <div className="relative bg-pink-50/30 dark:bg-zinc-950 aspect-square md:h-full flex items-center justify-center overflow-hidden">
              <img
                src={product.image}
                alt={isAr ? product.nameAr : product.nameEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80';
                }}
              />
              {product.isNew && (
                <div className="absolute top-4 left-4 px-3 py-1 bg-pink-500 text-white text-xs font-bold rounded-full uppercase tracking-wider shadow">
                  {t.newBadge}
                </div>
              )}
            </div>

            {/* Details section */}
            <div className="p-6 sm:p-8 flex flex-col justify-between h-full bg-white dark:bg-zinc-900">
              <div>
                {/* Category & SKU */}
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 text-xs font-bold tracking-wider text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-950/30 rounded-full uppercase">
                    {t.categories[product.category]}
                  </span>
                  <span className="font-mono text-xs text-gray-400 dark:text-gray-500">
                    {t.productCode}: {product.code}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 dark:text-gray-100 leading-tight mb-4">
                  {isAr ? product.nameAr : product.nameEn}
                </h2>

                {/* Price Display */}
                <div className="mb-5 flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-extrabold text-pink-600 dark:text-pink-400">
                    {product.price}
                  </span>
                  <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                    {t.currency}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  {isAr ? product.descriptionAr : product.descriptionEn}
                </p>

                {/* Custom order notes box */}
                <div className="p-4 rounded-2xl bg-pink-50/50 dark:bg-pink-950/10 border border-pink-100/40 dark:border-pink-950/20 mb-6">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4.5 h-4.5 text-pink-500 dark:text-pink-400 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-pink-700 dark:text-pink-300 font-medium leading-relaxed">
                      {t.customOrderNotes}
                    </p>
                  </div>
                </div>

                {/* Guarantees list */}
                <div className="space-y-2 mb-8">
                  <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300 font-medium">
                    <Check className="w-4 h-4 text-green-500" />
                    <span>{isAr ? 'خيوط تركية وفرنسية فاخرة غير مسببة للحساسية' : 'Premium hypoallergenic Turkish & French yarn'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300 font-medium">
                    <Check className="w-4 h-4 text-green-500" />
                    <span>{isAr ? 'حشو فايبر ناعم وآمن تماماً للأطفال' : '100% safe fiber filling for amigurumi toys'}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                <button
                  id="modal-order-btn"
                  onClick={() => {
                    onOrderWhatsApp(product);
                    onClose();
                  }}
                  className="flex-1 flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-pink-500 hover:bg-pink-600 active:scale-[0.98] text-white font-extrabold text-sm sm:text-base transition-all shadow-md hover:shadow-lg"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>{t.whatsappButton}</span>
                </button>

                <button
                  id="modal-close-secondary-btn"
                  onClick={onClose}
                  className="px-6 py-4 rounded-2xl border border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-gray-300 font-bold text-sm sm:text-base hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
                >
                  {t.cancelButton}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
