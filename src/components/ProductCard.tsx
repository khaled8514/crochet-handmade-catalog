import React, { useState } from 'react';
import { Product } from '../types';
import { translations, Language } from '../data/translations';
import { ShoppingBag, Eye, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  key?: string;
  product: Product;
  lang: Language;
  onViewDetails: (p: Product) => void;
  onOrderWhatsApp: (p: Product) => void;
}

export default function ProductCard({
  product,
  lang,
  onViewDetails,
  onOrderWhatsApp,
}: ProductCardProps) {
  const t = translations[lang];
  const isAr = lang === 'ar';
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 border border-pink-100/60 dark:border-pink-950/20 shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      {/* Badges / Top utilities */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between">
        {/* New badge */}
        {product.isNew ? (
          <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white bg-pink-500 rounded-full shadow-sm">
            {t.newBadge}
          </span>
        ) : (
          <span />
        )}

        {/* Favorite Heart button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="p-1.5 rounded-full bg-white/90 dark:bg-zinc-800/90 text-gray-400 hover:text-pink-500 hover:scale-110 active:scale-95 transition-all shadow-sm"
        >
          <Heart
            className={`w-4.5 h-4.5 transition-colors ${
              isLiked ? 'fill-pink-500 text-pink-500' : 'text-gray-400'
            }`}
          />
        </button>
      </div>

      {/* Image container with subtle zoom */}
      <div 
        onClick={() => onViewDetails(product)}
        className="relative aspect-square w-full overflow-hidden bg-pink-50/50 dark:bg-zinc-950 cursor-pointer"
      >
        <img
          src={product.image}
          alt={isAr ? product.nameAr : product.nameEn}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          onError={(e) => {
            // Fallback if image fails to load
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span className="text-white text-xs font-semibold flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            {t.viewDetails}
          </span>
        </div>
      </div>

      {/* Details body */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        {/* Category & Product Code */}
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-pink-500 dark:text-pink-400">
            {t.categories[product.category]}
          </span>
          <span className="font-mono text-[10px] text-gray-400 dark:text-gray-500">
            {product.code}
          </span>
        </div>

        {/* Title */}
        <h3 
          onClick={() => onViewDetails(product)}
          className="text-sm sm:text-base font-bold text-gray-800 dark:text-gray-100 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors line-clamp-2 min-h-[2.5rem] cursor-pointer"
        >
          {isAr ? product.nameAr : product.nameEn}
        </h3>

        {/* Price and CTA row */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-pink-50 dark:border-pink-950/10">
          <div>
            <span className="text-[10px] block text-gray-400 dark:text-gray-500 font-medium">
              {t.price}
            </span>
            <span className="text-base sm:text-lg font-extrabold text-pink-600 dark:text-pink-400">
              {product.price} <span className="text-xs font-normal text-gray-500 dark:text-gray-400">{t.currency}</span>
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onViewDetails(product)}
              className="p-2 rounded-xl border border-pink-100 dark:border-pink-900/30 text-gray-500 dark:text-gray-400 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-50 dark:hover:bg-zinc-800 transition-colors"
              title={t.viewDetails}
            >
              <Eye className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => onOrderWhatsApp(product)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs transition-colors shadow-sm"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{isAr ? 'طلب' : 'Order'}</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
