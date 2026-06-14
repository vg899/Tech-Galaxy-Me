/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ShieldCheck, Ticket } from 'lucide-react';
import { CartItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: (appliedDiscount: { code: string; amount: number }) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [activeCoupon, setActiveCoupon] = useState<{ code: string; percent: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  // Cart financial calculations
  const itemsSubtotal = cartItems.reduce((acc, item) => {
    const activePrice = item.product.discountPrice ?? item.product.price;
    return acc + activePrice * item.quantity;
  }, 0);

  const shippingCost = itemsSubtotal > 1500 || itemsSubtotal === 0 ? 0 : 99;
  const couponDiscountAmount = activeCoupon ? Math.round((itemsSubtotal * activeCoupon.percent) / 100) : 0;
  const grandTotal = itemsSubtotal - couponDiscountAmount + shippingCost;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();

    if (code === 'GALAXY15') {
      setActiveCoupon({ code: 'GALAXY15', percent: 15 });
      setCouponCode('');
    } else if (code === 'HARSHVARDHAN') {
      setActiveCoupon({ code: 'HARSHVARDHAN', percent: 20 });
      setCouponCode('');
    } else if (code === 'WELCOME10') {
      setActiveCoupon({ code: 'WELCOME10', percent: 10 });
      setCouponCode('');
    } else {
      setCouponError('Invalid coupon code. Try WELCOME10, GALAXY15 or HARSHVARDHAN!');
    }
  };

  const handleRemoveCoupon = () => {
    setActiveCoupon(null);
  };

  const startCheckoutSetup = () => {
    onCheckout({
      code: activeCoupon?.code ?? '',
      amount: couponDiscountAmount,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            {/* Drawer Sliding container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%', transition: { type: 'tween', ease: 'easeIn', duration: 0.25 } }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
              className="w-screen max-w-md bg-white h-full shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-zinc-150 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-zinc-900" />
                  <span className="font-heading font-bold text-lg text-zinc-950">
                    Your Shopping Cart
                  </span>
                  <span className="bg-zinc-100 text-zinc-800 text-xs px-2.5 py-0.5 rounded-full font-bold font-mono">
                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-zinc-100 rounded-lg text-zinc-500 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Item Grid Scroll */}
              <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-thin">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-zinc-50 flex items-center justify-center mb-4">
                      <ShoppingBag className="w-8 h-8 text-zinc-400" />
                    </div>
                    <h3 className="font-heading font-semibold text-lg text-zinc-900 mb-1">
                      Your cart is empty
                    </h3>
                    <p className="text-sm text-zinc-500 max-w-xs mb-6">
                      Add products from our trending catalog of gadgets and premium fashion.
                    </p>
                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 bg-zinc-950 hover:bg-zinc-800 text-white rounded-xl text-sm font-semibold transition"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4.5">
                    {cartItems.map((item) => {
                      const activePrice = item.product.discountPrice ?? item.product.price;
                      return (
                        <motion.div
                          layout
                          key={item.product.id}
                          className="flex gap-4 p-3.5 bg-zinc-50/70 border border-zinc-100 rounded-xl relative group"
                        >
                          {/* Image */}
                          <div className="w-20 h-20 rounded-lg overflow-hidden bg-white border border-zinc-150 flex-shrink-0">
                            <img
                              src={item.product.images[0]}
                              alt={item.product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Details */}
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="font-heading font-medium text-xs text-zinc-900 line-clamp-1 pr-6">
                                {item.product.name}
                              </h4>
                              <p className="text-[10px] text-zinc-400 font-medium capitalize mt-0.5">
                                Category: {item.product.category}
                              </p>
                            </div>

                            {/* Price / Counter Row */}
                            <div className="flex items-end justify-between gap-2 mt-2">
                              {/* Counter widget */}
                              <div className="flex items-center border border-zinc-200 bg-white rounded-lg h-7 select-none">
                                <button
                                  onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                  className="px-2 text-zinc-500 hover:text-zinc-900 disabled:opacity-30 h-full flex items-center"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2.5 text-xs font-bold text-zinc-800 font-mono">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                  className="px-2 text-zinc-500 hover:text-zinc-900 h-full flex items-center"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              {/* Price calculation */}
                              <div className="text-right">
                                <span className="text-xs font-bold text-zinc-950 font-mono block">
                                  ₹{(activePrice * item.quantity).toLocaleString('en-IN')}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Mini removal trigger */}
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="absolute top-2.5 right-2.5 text-zinc-400 hover:text-rose-500 p-1 rounded-md hover:bg-rose-50 opacity-100 group-hover:opacity-100 transition-opacity"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Cart Footer Summaries & Checkout CTA */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-zinc-150 bg-zinc-50">
                  {/* Coupon System */}
                  <form onSubmit={handleApplyCoupon} className="mb-4">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Ticket className="w-3.5 h-3.5 absolute left-3.5 top-3 text-zinc-400" />
                        <input
                          type="text"
                          placeholder="Apply Coupon (e.g. HARSHVARDHAN)"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="w-full bg-white border border-zinc-200 rounded-lg pl-9 pr-3 py-2 text-xs uppercase focus:outline-hidden focus:ring-1 focus:ring-zinc-900"
                        />
                      </div>
                      <button
                        type="submit"
                        className="bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold px-4 rounded-lg cursor-pointer transition"
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && (
                      <p className="text-[10px] text-red-500 font-sans mt-1.5 font-medium">
                        ⚠️ {couponError}
                      </p>
                    )}
                    {activeCoupon && (
                      <div className="flex items-center justify-between bg-emerald-50 border border-emerald-100 text-emerald-800 px-3 py-1.5 rounded-lg text-xs font-medium mt-1.5">
                        <span className="flex items-center gap-1.5">
                          <Ticket className="w-3.5 h-3.5 text-emerald-600" />
                          Promo <strong>{activeCoupon.code}</strong> Applied ({activeCoupon.percent}% OFF)
                        </span>
                        <button
                          type="button"
                          onClick={handleRemoveCoupon}
                          className="text-emerald-700 hover:text-emerald-900 font-black p-1"
                        >
                          ✖
                        </button>
                      </div>
                    )}
                  </form>

                  {/* Calculations breakdown */}
                  <div className="flex flex-col gap-2 border-b border-zinc-200 pb-4 mb-4 text-sm font-sans text-zinc-600">
                    <div className="flex justify-between">
                      <span>Cart Subtotal</span>
                      <span className="font-bold text-zinc-900 font-mono">
                        ₹{itemsSubtotal.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {activeCoupon && (
                      <div className="flex justify-between text-emerald-600">
                        <span>Coupon Savings ({activeCoupon.code})</span>
                        <span className="font-bold font-mono">
                          - ₹{couponDiscountAmount.toLocaleString('en-IN')}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Shipping PAN-India</span>
                      <span className="font-bold text-zinc-900 font-mono">
                        {shippingCost === 0 ? (
                          <span className="text-emerald-600 text-xs uppercase font-extrabold">FREE Shipping</span>
                        ) : (
                          `₹${shippingCost}`
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Grand sum row */}
                  <div className="flex justify-between items-baseline mb-6 font-sans">
                    <span className="font-heading font-semibold text-zinc-900 text-base">Grand Total</span>
                    <span className="font-heading font-black text-xl text-zinc-950 font-mono">
                      ₹{grandTotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {/* Trust badge */}
                  <div className="flex justify-center items-center gap-2 mb-4 bg-zinc-200/50 p-2 rounded-lg text-[11px] text-zinc-600">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                    <span>Safe dropship fulfillment secure SSL checkout gateway</span>
                  </div>

                  {/* Trigger checkout CTA */}
                  <button
                    onClick={startCheckoutSetup}
                    className="w-full bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-bold py-3.5 rounded-xl transition shadow-xs hover:shadow-md cursor-pointer select-none text-center"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
