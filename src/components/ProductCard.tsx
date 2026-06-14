/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, Star, ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../types';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  isWishlisted: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onAddToWishlist,
  onViewProduct,
  isWishlisted,
}) => {
  const [hovered, setHovered] = useState(false);

  // Calculate discount percentage
  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-white rounded-2xl overflow-hidden border border-zinc-150/80 shadow-xs hover:shadow-lg transition-all flex flex-col relative group"
    >
      {/* Product Image and Overlay Widgets */}
      <div className="relative aspect-square overflow-hidden bg-zinc-50 cursor-pointer" onClick={() => onViewProduct(product)}>
        {/* Main Product Image (Crossfade on Hover if multiple exist) */}
        <img
          src={hovered && product.images[1] ? product.images[1] : product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Floating Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isNew && (
            <span className="bg-zinc-900 text-white font-sans text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-sm shadow-xs">
              New
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-amber-500 text-black font-sans text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-sm shadow-xs">
              Best Seller
            </span>
          )}
          {product.isTrending && (
            <span className="bg-blue-600 text-white font-sans text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-sm shadow-xs">
              Trending
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-rose-500 text-white font-sans text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-sm shadow-xs animate-pulse">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Quick Save Wishlist trigger */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full border shadow-sm backdrop-blur-xs transition z-10 cursor-pointer ${
            isWishlisted
              ? 'bg-rose-50 border-rose-200 text-rose-500 hover:bg-rose-100'
              : 'bg-white/90 border-zinc-200 text-zinc-500 hover:text-rose-500 hover:bg-white'
          }`}
          title={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
        </button>

        {/* Hover/Tap Quick View Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none md:pointer-events-auto">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewProduct(product);
            }}
            className="bg-white/95 text-zinc-900 px-4 py-2 rounded-full text-xs font-semibold shadow-md flex items-center gap-2 transform translate-y-3 group-hover:translate-y-0 transition-all duration-300"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Content details description */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Category & Ratings row */}
        <div className="flex items-center justify-between gap-1.5 mb-1.5">
          <span className="text-[10px] font-mono tracking-wider font-semibold text-zinc-400 capitalize">
            {product.category}
          </span>
          <div className="flex items-center gap-0.5" title={`${product.rating} stars rated`}>
            <Star className="w-3 H-3 fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold text-zinc-700">{product.rating}</span>
            <span className="text-[10px] text-zinc-400">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Title */}
        <h3
          onClick={() => onViewProduct(product)}
          className="font-heading font-semibold text-sm text-zinc-800 leading-tight mb-2 hover:text-zinc-600 cursor-pointer line-clamp-1 group-hover:line-clamp-none transition-all"
        >
          {product.name}
        </h3>

        {/* Micro Description */}
        <p className="text-xs text-zinc-500 line-clamp-2 mb-3 leading-relaxed flex-grow">
          {product.description}
        </p>

        {/* Pricing tag & CTA Row */}
        <div className="mt-auto pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            {product.discountPrice ? (
              <>
                <span className="text-xs line-through text-zinc-400">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <span className="text-base font-bold text-zinc-950">
                  ₹{product.discountPrice.toLocaleString('en-IN')}
                </span>
              </>
            ) : (
              <span className="text-base font-bold text-zinc-950">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="bg-zinc-900 text-white hover:bg-zinc-800 p-2.5 md:px-3 rounded-xl transition flex items-center gap-1 text-xs font-semibold cursor-pointer select-none"
            title="Add item to Cart"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden md:inline">Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
