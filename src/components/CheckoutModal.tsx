/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, ShieldCheck, CreditCard, Landmark, CheckCircle, Smartphone, Truck, ChevronRight } from 'lucide-react';
import { CartItem, CheckoutDetails } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  discountAmount: number;
  discountCode: string;
  onOrderCompleted: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  discountAmount,
  discountCode,
  onOrderCompleted,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [details, setDetails] = useState<CheckoutDetails>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Uttar Pradesh',
    zipCode: '',
    paymentMethod: 'upi',
  });
  const [orderId, setOrderId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const activeSubtotal = cartItems.reduce((acc, item) => {
    const activePrice = item.product.discountPrice ?? item.product.price;
    return acc + activePrice * item.quantity;
  }, 0);

  const shippingCost = activeSubtotal > 1500 ? 0 : 99;
  const grandTotal = activeSubtotal - discountAmount + shippingCost;

  const validateStep1 = () => {
    const tempErrors: Record<string, string> = {};
    if (!details.fullName.trim()) tempErrors.fullName = 'Full Name is required';
    if (!details.email.trim() || !/\S+@\S+\.\S+/.test(details.email)) tempErrors.email = 'Valid Email is required';
    if (!details.phone.trim() || details.phone.replace(/[^0-9]/g, '').length < 10) tempErrors.phone = 'Valid 10-digit Phone is required';
    if (!details.address.trim()) tempErrors.address = 'Street Address is required';
    if (!details.city.trim()) tempErrors.city = 'City is required';
    if (!details.zipCode.trim() || details.zipCode.length < 6) tempErrors.zipCode = 'Valid 6-digit PIN code is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (validateStep1()) {
        setStep(2);
      }
    } else if (step === 2) {
      // Complete Order simulation
      const generatedId = `TG-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);
      setStep(3);
    }
  };

  const handleFinish = () => {
    onOrderCompleted(); // Clear local app state cart
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop screen */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={step === 3 ? undefined : onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Modal box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh] border border-zinc-150"
          >
            {/* Header section */}
            <div className="px-6 py-4 bg-zinc-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span className="font-heading font-bold text-base tracking-tight">
                  {step === 3 ? 'Order Fulfill Successful!' : 'Secure Checkout Gateway'}
                </span>
              </div>
              {step !== 3 && (
                <button
                  onClick={onClose}
                  className="p-1 hover:bg-white/10 rounded-lg text-white/80 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Stepper Breadcrumbs Bar */}
            {step !== 3 && (
              <div className="bg-zinc-50 border-b border-zinc-150 px-6 py-3.5 flex items-center gap-4 text-xs font-semibold text-zinc-400">
                <span className={step === 1 ? 'text-zinc-900 font-bold' : 'text-zinc-500'}>
                  1. Shipping Information
                </span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className={step === 2 ? 'text-zinc-900 font-bold' : 'text-zinc-500'}>
                  2. Payment Mode selection
                </span>
              </div>
            )}

            {/* Modal Body Container scroll */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Main Step Panel columns */}
                <div className={`${step === 3 ? 'lg:col-span-12' : 'lg:col-span-7'} flex flex-col`}>
                  {step === 1 && (
                    <form onSubmit={handleNextStep} className="flex flex-col gap-4">
                      <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider border-b border-zinc-100 pb-2">
                        Deliver To Location (India Only)
                      </h3>

                      {/* Full Name */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-zinc-600">Full Name *</label>
                        <input
                          type="text"
                          placeholder="Harshvardhan Tiwari"
                          value={details.fullName}
                          onChange={(e) => setDetails({ ...details, fullName: e.target.value })}
                          className={`bg-zinc-50/50 border rounded-lg px-3 py-2 text-sm focus:outline-hidden focus:ring-1 ${
                            errors.fullName ? 'border-red-500 focus:ring-red-550' : 'border-zinc-200 focus:ring-zinc-900'
                          }`}
                        />
                        {errors.fullName && <p className="text-[10px] text-red-500 font-bold">{errors.fullName}</p>}
                      </div>

                      {/* Phone & Email row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-semibold text-zinc-600">Mobile Phone *</label>
                          <input
                            type="tel"
                            placeholder="9415022707"
                            value={details.phone}
                            onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                            className={`bg-zinc-50/50 border rounded-lg px-3 py-2 text-sm focus:outline-hidden focus:ring-1 ${
                              errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200 focus:ring-zinc-900'
                            }`}
                          />
                          {errors.phone && <p className="text-[10px] text-red-500 font-bold">{errors.phone}</p>}
                        </div>

                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-semibold text-zinc-600">Email Address *</label>
                          <input
                            type="email"
                            placeholder="thegondaminivlog1@gmail.com"
                            value={details.email}
                            onChange={(e) => setDetails({ ...details, email: e.target.value })}
                            className={`bg-zinc-50/50 border rounded-lg px-3 py-2 text-sm focus:outline-hidden focus:ring-1 ${
                              errors.email ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200 focus:ring-zinc-900'
                            }`}
                          />
                          {errors.email && <p className="text-[10px] text-red-500 font-bold">{errors.email}</p>}
                        </div>
                      </div>

                      {/* Full Street Address */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-zinc-600">Street Address *</label>
                        <input
                          type="text"
                          placeholder="Building, Street Name, Landmark"
                          value={details.address}
                          onChange={(e) => setDetails({ ...details, address: e.target.value })}
                          className={`bg-zinc-50/50 border rounded-lg px-3 py-2 text-sm focus:outline-hidden focus:ring-1 ${
                            errors.address ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200 focus:ring-zinc-900'
                          }`}
                        />
                        {errors.address && <p className="text-[10px] text-red-500 font-bold">{errors.address}</p>}
                      </div>

                      {/* City, State & PIN Code */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-semibold text-zinc-600">City *</label>
                          <input
                            type="text"
                            placeholder="Gonda"
                            value={details.city}
                            onChange={(e) => setDetails({ ...details, city: e.target.value })}
                            className={`bg-zinc-50/50 border rounded-lg px-3 py-2 text-sm focus:outline-hidden focus:ring-1 ${
                              errors.city ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200 focus:ring-zinc-900'
                            }`}
                          />
                          {errors.city && <p className="text-[10px] text-red-500 font-bold">{errors.city}</p>}
                        </div>

                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-semibold text-zinc-600">State *</label>
                          <select
                            value={details.state}
                            onChange={(e) => setDetails({ ...details, state: e.target.value })}
                            className="bg-zinc-50/50 border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-hidden focus:ring-1 focus:ring-zinc-900"
                          >
                            <option value="Uttar Pradesh">Uttar Pradesh</option>
                            <option value="Delhi">Delhi</option>
                            <option value="Maharashtra">Maharashtra</option>
                            <option value="Karnataka">Karnataka</option>
                            <option value="Haryana">Haryana</option>
                            <option value="Bihar">Bihar</option>
                            <option value="Madhya Pradesh">Madhya Pradesh</option>
                          </select>
                        </div>

                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-semibold text-zinc-600">PIN Code *</label>
                          <input
                            type="text"
                            placeholder="271001"
                            maxLength={6}
                            value={details.zipCode}
                            onChange={(e) => setDetails({ ...details, zipCode: e.target.value.replace(/\D/g, '') })}
                            className={`bg-zinc-50/50 border rounded-lg px-3 py-2 text-sm focus:outline-hidden focus:ring-1 ${
                              errors.zipCode ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200 focus:ring-zinc-900'
                            }`}
                          />
                          {errors.zipCode && <p className="text-[10px] text-red-500 font-bold">{errors.zipCode}</p>}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full mt-4 py-3 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl text-sm font-bold shadow-xs hover:shadow-md transition cursor-pointer"
                      >
                        Select Payment Mode
                      </button>
                    </form>
                  )}

                  {step === 2 && (
                    <form onSubmit={handleNextStep} className="flex flex-col gap-4">
                      <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider border-b border-zinc-100 pb-2">
                        Select Payment Method
                      </h3>

                      {/* Payment radio modes */}
                      <div className="flex flex-col gap-3">
                        {/* UPI */}
                        <label
                          className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer ${
                            details.paymentMethod === 'upi'
                              ? 'bg-zinc-50 border-zinc-900 font-semibold'
                              : 'bg-white border-zinc-200 hover:border-zinc-350'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="payment"
                              value="upi"
                              checked={details.paymentMethod === 'upi'}
                              onChange={() => setDetails({ ...details, paymentMethod: 'upi' })}
                              className="text-zinc-900 focus:ring-zinc-900"
                            />
                            <div className="flex items-center gap-2">
                              <Smartphone className="w-5 h-5 text-emerald-600" />
                              <div className="text-left">
                                <span className="text-sm block">Instant UPI QR (Paytm, PhonePe, GPay)</span>
                                <span className="text-[10px] text-zinc-400 font-medium font-sans">₹10 Additional Discount active!</span>
                              </div>
                            </div>
                          </div>
                        </label>

                        {/* Cash on Delivery (COD) */}
                        <label
                          className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer ${
                            details.paymentMethod === 'cod'
                              ? 'bg-zinc-50 border-zinc-900 font-semibold'
                              : 'bg-white border-zinc-200 hover:border-zinc-350'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="payment"
                              value="cod"
                              checked={details.paymentMethod === 'cod'}
                              onChange={() => setDetails({ ...details, paymentMethod: 'cod' })}
                              className="text-zinc-900 focus:ring-zinc-900"
                            />
                            <div className="flex items-center gap-2">
                              <Truck className="w-5 h-5 text-zinc-800" />
                              <div className="text-left">
                                <span className="text-sm block">Cash on Delivery (COD)</span>
                                <span className="text-[10px] text-zinc-400 font-medium font-sans">No extra charge. Pay at your doorstep.</span>
                              </div>
                            </div>
                          </div>
                        </label>

                        {/* Credit/Debit Card */}
                        <label
                          className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer ${
                            details.paymentMethod === 'card'
                              ? 'bg-zinc-50 border-zinc-900 font-semibold'
                              : 'bg-white border-zinc-200 hover:border-zinc-350'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="payment"
                              value="card"
                              checked={details.paymentMethod === 'card'}
                              onChange={() => setDetails({ ...details, paymentMethod: 'card' })}
                              className="text-zinc-900 focus:ring-zinc-900"
                            />
                            <div className="flex items-center gap-2">
                              <CreditCard className="w-5 h-5 text-blue-600" />
                              <div className="text-left">
                                <span className="text-sm block">Credit / Debit Card (Visa, RuPay, MasterCard)</span>
                                <span className="text-[10px] text-zinc-400 font-medium font-sans">Processed securely via SSL Gateway 256-bit.</span>
                              </div>
                            </div>
                          </div>
                        </label>
                      </div>

                      {/* Display UPI QR code if chosen */}
                      {details.paymentMethod === 'upi' && (
                        <div className="bg-zinc-50 p-4 border border-zinc-200 rounded-xl flex flex-col items-center justify-center text-center">
                          <p className="text-xs font-bold text-zinc-800 mb-2">Scan QR code using client App to pay:</p>
                          <div className="w-32 h-32 bg-white p-2 rounded-lg border border-zinc-300 flex items-center justify-center select-none shadow-xs">
                            <img
                              src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=thegondaminivlog1@okaxis%26pn=Harshvardhan%2520Tiwari%26am=1.00%26tn=Order_Tech_Galaxy_Me"
                              alt="UPI QR Scanner"
                              className="w-full h-full"
                            />
                          </div>
                          <span className="text-[10px] text-zinc-400 font-mono mt-2">
                            UPI ID: thegondaminivlog1@okaxis
                          </span>
                        </div>
                      )}

                      {/* Complete Buttons navigation */}
                      <div className="flex gap-3 mt-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="w-1/3 py-3 border border-zinc-200 text-zinc-700 rounded-xl text-xs font-bold hover:bg-zinc-50 transition"
                        >
                          Back to Shipping
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-3 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl text-xs font-bold transition shadow-xs text-center"
                        >
                          Place Order (₹{grandTotal.toLocaleString('en-IN')})
                        </button>
                      </div>
                    </form>
                  )}

                  {step === 3 && (
                    <div className="flex flex-col items-center justify-center text-center py-6">
                      <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                        <CheckCircle className="w-10 h-10 text-emerald-600 fill-emerald-100" />
                      </div>
                      <h2 className="font-heading font-bold text-xl text-zinc-900 mb-1">
                        Congratulations, {details.fullName}!
                      </h2>
                      <p className="text-sm text-zinc-500 max-w-md mb-2">
                        Your dropship order ID <strong className="text-zinc-900">#{orderId}</strong> has been created successfully.
                      </p>
                      <p className="text-xs text-zinc-400 max-w-sm mb-6">
                        An email receipt and WhatsApp notification has been dispatched to <strong className="text-zinc-600">{details.email}</strong> and <strong className="text-zinc-600">+91 {details.phone}</strong>.
                      </p>

                      <div className="w-full bg-zinc-50 rounded-xl p-4 border border-zinc-200 text-left text-xs mb-6 flex flex-col gap-2">
                        <p className="font-bold text-zinc-800 border-b border-zinc-200 pb-1.5 mb-1 text-center font-heading">
                          Fulfillment details:
                        </p>
                        <p><strong>Deliver to:</strong> {details.fullName}</p>
                        <p><strong>Address:</strong> {details.address}, {details.city}, {details.state} - {details.zipCode}</p>
                        <p><strong>Fulfillment Partner Address:</strong> Tech Galaxy Me HQ, Gonda, Uttar Pradesh, India - 271001</p>
                        <p><strong>Estimated Arrival Time:</strong> 3 - 5 business days via safe dropship courier</p>
                      </div>

                      <button
                        onClick={handleFinish}
                        className="px-8 py-3 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl text-sm font-semibold transition cursor-pointer select-none"
                      >
                        Return to Store Catalog
                      </button>
                    </div>
                  )}
                </div>

                {/* Right Side Cart items Summary checklist - non scrollable */}
                {step !== 3 && (
                  <div className="lg:col-span-5 bg-zinc-50 p-4 rounded-xl border border-zinc-200">
                    <h4 className="text-xs font-bold text-zinc-800 uppercase tracking-wider mb-3.5 border-b border-zinc-200 pb-2">
                      Order Summary
                    </h4>

                    {/* Products summary list */}
                    <div className="flex flex-col gap-3 max-h-52 overflow-y-auto mb-4 scrollbar-thin">
                      {cartItems.map((item) => (
                        <div key={item.product.id} className="flex gap-2 text-xs">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-10 h-10 object-cover rounded-md border border-zinc-200 bg-white"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-zinc-800 truncate">{item.product.name}</p>
                            <p className="text-zinc-400">Qty: {item.quantity}</p>
                          </div>
                          <span className="font-semibold text-zinc-900 font-mono">
                            ₹{((item.product.discountPrice ?? item.product.price) * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Mini totals breakdown */}
                    <div className="flex flex-col gap-1.5 text-xs text-zinc-600 border-t border-zinc-200 pt-3">
                      <div className="flex justify-between">
                        <span>Items Subtotal</span>
                        <span className="font-semibold text-zinc-900 font-mono">
                          ₹{activeSubtotal.toLocaleString('en-IN')}
                        </span>
                      </div>

                      {discountAmount > 0 && (
                        <div className="flex justify-between text-emerald-600 font-sans">
                          <span>Promo code ({discountCode})</span>
                          <span className="font-semibold font-mono">- ₹{discountAmount.toLocaleString('en-IN')}</span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span>Shipping Courier Fee</span>
                        <span className="font-bold text-zinc-900">
                          {shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}
                        </span>
                      </div>

                      <div className="flex justify-between text-base font-bold text-zinc-950 border-t border-zinc-200 pt-3 mt-1.5">
                        <span className="font-heading">Final Cost</span>
                        <span className="font-mono">
                          ₹{grandTotal.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
