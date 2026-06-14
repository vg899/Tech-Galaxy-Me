/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ShoppingBag, Heart, Star, Phone, Mail, MapPin, MessageCircle,
  Truck, ShieldCheck, ArrowRight, CornerDownRight, Award, BadgeAlert,
  SlidersHorizontal, Check, RefreshCw, Smartphone, Facebook, Instagram, Twitter,
  CheckCircle
} from 'lucide-react';
import { PRODUCTS, REVIEWS, CATEGORIES } from './data';
import { Product, CartItem, Review } from './types';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Toast, ToastNotification } from './components/Notification';
import { LegalPageLayout } from './components/LegalPageLayout';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Navigation & View controllers
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart & Wishlist persistence state
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('tg_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem('tg_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Search, Filters & Sorting state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<number>(30000);
  const [sortBy, setSortBy] = useState<string>('featured');

  // Interactive Review States (Product Detail)
  const [productReviews, setProductReviews] = useState<Record<string, Review[]>>({});
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  // Contact Page Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [contactSuccess, setContactSuccess] = useState(false);
  const [ticketId, setTicketId] = useState('');

  // Cart & Checkout display visibility
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutDiscount, setCheckoutDiscount] = useState({ code: '', amount: 0 });

  // Newsletter subscription
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Notification Toasts list
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Local storage synchronization
  useEffect(() => {
    localStorage.setItem('tg_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('tg_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Toast notifications manager
  const addToast = (message: string, type: 'success' | 'info' | 'warning' = 'info') => {
    const newId = `toast-${Date.now()}`;
    setToasts((prev) => [...prev, { id: newId, message, type }]);
    setTimeout(() => {
      removeToast(newId);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        addToast(`Updated quantity of ${product.name} inside cart!`, 'success');
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      addToast(`Added ${product.name} to your shopping cart!`, 'success');
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    const item = cartItems.find((i) => i.product.id === productId);
    if (item) {
      addToast(`Removed ${item.product.name} from cart.`, 'warning');
    }
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Wishlist operations
  const handleToggleWishlist = (product: Product) => {
    const isSaved = wishlist.some((item) => item.id === product.id);
    if (isSaved) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      addToast(`Removed ${product.name} from wishlist.`, 'warning');
    } else {
      setWishlist((prev) => [...prev, product]);
      addToast(`Saved ${product.name} to wishlist catalog!`, 'success');
    }
  };

  // Checkout operations
  const handleTriggerCheckout = (discount: { code: string; amount: number }) => {
    setCheckoutDiscount(discount);
    setShowCart(false);
    setShowCheckout(true);
  };

  const handleOrderCompleted = () => {
    addToast('Your package has been booked! Tracking dispatching shortly.', 'success');
    setCartItems([]);
  };

  // Product detailed page reviews system
  const handleAddReview = (e: React.FormEvent, productId: string) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewComment.trim()) {
      addToast('Please complete both author name and feedback copy!', 'warning');
      return;
    }

    const reviewObj: Review = {
      id: `rev-custom-${Date.now()}`,
      userName: newReviewAuthor,
      comment: newReviewComment,
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      verified: true
    };

    setProductReviews((prev) => {
      const currentArr = prev[productId] || [];
      return { ...prev, [productId]: [reviewObj, ...currentArr] };
    });

    addToast('Thank you! Review submitted and verified.', 'success');
    setNewReviewAuthor('');
    setNewReviewComment('');
    setNewReviewRating(5);
  };

  // Contact form submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      addToast('Please fill out all mandatory fields.', 'warning');
      return;
    }

    const dummyTicket = `TK-${Math.floor(200000 + Math.random() * 800000)}`;
    setTicketId(dummyTicket);
    setContactSuccess(true);
    addToast(`Message dispatched. Support ID: ${dummyTicket}`, 'success');
    setContactForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  // Newsletter submission
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !/\S+@\S+\.\S+/.test(newsletterEmail)) {
      addToast('Please input a valid email coordinate address.', 'warning');
      return;
    }
    setNewsletterSubscribed(true);
    addToast('Congratulations! Check your coupon: HARSHVARDHAN', 'success');
  };

  // View navigation router helper
  const handleNavigation = (view: string, targetCategory?: string) => {
    setCurrentView(view);
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (view === 'shop' && targetCategory) {
      setActiveCategory(targetCategory);
    }
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter products algorithm
  const filteredProducts = PRODUCTS.filter((prod) => {
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || prod.category === activeCategory;
    const activePrice = prod.discountPrice ?? prod.price;
    const matchesPrice = activePrice <= priceRange;

    return matchesSearch && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    const priceA = a.discountPrice ?? a.price;
    const priceB = b.discountPrice ?? b.price;

    if (sortBy === 'price-low') return priceA - priceB;
    if (sortBy === 'price-high') return priceB - priceA;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // default featured
  });

  return (
    <div className="font-sans antialiased text-zinc-900 bg-white min-h-screen flex flex-col pb-16 lg:pb-0">
      {/* Dynamic Toast notifications */}
      <ToastNotification toasts={toasts} removeToast={removeToast} />

      {/* Header menu navigation */}
      <Header
        cartCount={cartItems.reduce((acc, it) => acc + it.quantity, 0)}
        wishlistCount={wishlist.length}
        currentView={currentView}
        onNavigate={handleNavigation}
        onSearchChange={setSearchQuery}
        searchQuery={searchQuery}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenCart={() => setShowCart(true)}
      />

      {/* Main Page Stage Router */}
      <main className="flex-1 w-full">
        {currentView === 'home' && (
          <div className="animate-fade-in">
            {/* HERO HERO SECTION BAR */}
            <section className="relative overflow-hidden bg-zinc-950 text-white min-h-[500px] flex items-center">
              {/* Background ambient shape elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-zinc-900 rounded-full blur-3xl opacity-30 pointer-events-none mt-10 -mr-16" />
              <div className="absolute bottom-0 left-10 w-80 h-80 bg-zinc-805 rounded-full blur-3xl opacity-20 pointer-events-none mb-10 -ml-16" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
                <div className="text-left flex flex-col gap-5">
                  <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-400/20 px-3.5 py-1.5 rounded-full w-fit">
                    🚀 PREMIUM DROPSHIPPING FRANCHISE
                  </span>
                  <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight">
                    Next-Gen Tech, <br />
                    <span className="text-zinc-400 font-medium">Delivered Effortlessly.</span>
                  </h1>
                  <p className="text-sm sm:text-base text-zinc-350 leading-relaxed max-w-lg">
                    Discover handpicked gadgets, premium active fashion wear, and kitchen utilities chosen by e-commerce specialist <strong>Harshvardhan Tiwari</strong>. Direct fulfillment with FREE courier shipping PAN-India!
                  </p>

                  <div className="flex flex-wrap gap-3.5 mt-2">
                    <button
                      onClick={() => handleNavigation('shop', 'all')}
                      className="px-8 py-3.5 bg-white text-zinc-950 font-bold rounded-xl text-sm hover:bg-zinc-100 transition shadow-lg hover:shadow-xl cursor-pointer"
                    >
                      Shop Collection Now
                    </button>
                    <button
                      onClick={() => handleNavigation('about')}
                      className="px-7 py-3.5 bg-zinc-900 border border-zinc-800 text-zinc-200 font-semibold rounded-xl text-sm hover:bg-zinc-850 hover:text-white transition cursor-pointer"
                    >
                      Our Story
                    </button>
                  </div>

                  {/* Trust attributes bar */}
                  <div className="grid grid-cols-3 gap-4 border-t border-zinc-800 pt-6 mt-4 text-[10px] sm:text-xs font-mono text-zinc-400">
                    <div className="flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-emerald-400" />
                      <span>Free Logistics</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-amber-400" />
                      <span>COD Guarantee</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <RefreshCw className="w-4 h-4 text-blue-400" />
                      <span>7-Day Replacement</span>
                    </div>
                  </div>
                </div>

                {/* Main Hero Product Display Card */}
                <div className="relative flex justify-center">
                  <div className="relative max-w-sm w-full bg-zinc-900 border border-zinc-800 p-5 rounded-2xl shadow-2xl relative group">
                    <span className="absolute top-4 right-4 bg-emerald-500 text-black px-2.5 py-0.5 rounded-full font-bold font-mono text-[10px] uppercase z-10">
                      Top Choice
                    </span>
                    <img
                      src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80"
                      alt="Featured Headphones Hero"
                      className="w-full h-56 object-cover rounded-xl mb-4 group-hover:scale-[1.02] transition duration-500"
                    />
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-semibold">Electronics</span>
                      <div className="flex items-center gap-0.5 text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span className="text-xs font-bold font-sans text-white">4.8</span>
                      </div>
                    </div>
                    <h3 className="font-heading font-bold text-sm text-zinc-100 group-hover:text-white transition">
                      Acoustic Pro Max ANC Headphones
                    </h3>
                    <div className="flex items-baseline gap-2 mt-2 justify-between">
                      <div>
                        <span className="text-zinc-500 line-through text-xs mr-1">₹14,999</span>
                        <span className="text-white text-base font-black font-mono">₹8,990</span>
                      </div>
                      <button
                        onClick={() => handleViewProduct(PRODUCTS[0])}
                        className="bg-white text-zinc-950 p-2.5 rounded-lg text-xs font-bold hover:bg-zinc-100 transition"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* QUICK PROMOTIONAL COUPON HERO BANNER */}
            <section className="bg-gradient-to-r from-zinc-100 to-zinc-50 border-b border-zinc-150 py-4 px-4 overflow-hidden">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-xs sm:text-sm font-sans text-zinc-700 font-medium text-center md:text-left">
                  🔥 Special E-Commerce Celebration Promo: Apply coupon <strong className="text-zinc-950 font-bold bg-white px-2 py-0.5 border border-zinc-200 rounded-sm">GALAXY15</strong> to save an instant <strong className="text-zinc-900">15%</strong> off your entire bill!
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-zinc-400 uppercase font-mono font-black tracking-wider">Coupon Key:</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText('GALAXY15');
                      addToast('Coupon code copied to clipboard! Paste inside cart drawer.', 'success');
                    }}
                    className="bg-zinc-900 hover:bg-zinc-850 text-white font-mono text-[11px] font-bold px-3 py-1.5 rounded-lg border border-zinc-800 transition select-none flex items-center gap-1 cursor-pointer"
                  >
                    <span>Copy: GALAXY15</span>
                  </button>
                </div>
              </div>
            </section>

            {/* DETAILED CATEGORIES BENTO GRID SECTION */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-zinc-950 mb-2 tracking-tight">
                    Curated Categories list
                  </h2>
                  <p className="text-sm text-zinc-500 max-w-md">
                    Shop specialized premium lines manufactured to standard global benchmarks.
                  </p>
                </div>
                <button
                  onClick={() => handleNavigation('shop', 'all')}
                  className="text-zinc-900 hover:text-zinc-700 font-bold text-sm flex items-center justify-center gap-1.5"
                >
                  <span>Explore All Store catalogue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Six categories tiles */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { id: 'Electronics', name: 'Electronics', count: 'Active Devices', bg: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&q=80' },
                  { id: 'Fashion', name: 'Fashion Wear', count: 'Organic Apparel', bg: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&q=80' },
                  { id: 'Home & Kitchen', name: 'Home & Kitchen', count: 'Decor Essentials', bg: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&q=80' },
                  { id: 'Beauty', name: 'Beauty & Skincare', count: 'Glow Compounds', bg: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80' },
                  { id: 'Gadgets', name: 'Smart Gadgets', count: 'Next-Gen Portables', bg: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400&q=80' },
                  { id: 'Accessories', name: 'Tech Extras', count: 'Daily Commutes', bg: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80' },
                ].map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleNavigation('shop', item.id)}
                    className="relative rounded-2xl h-36 overflow-hidden cursor-pointer group shadow-xs border border-zinc-150 transition"
                  >
                    {/* Background */}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition duration-300 z-10" />
                    <img
                      src={item.bg}
                      alt={item.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Meta */}
                    <div className="absolute bottom-4 left-4 z-20 text-white text-left">
                      <p className="text-[10px] font-mono tracking-wider font-semibold text-zinc-300/90 uppercase">{item.count}</p>
                      <h4 className="font-heading font-bold text-sm tracking-tight">{item.name}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* TABBED TRENDING PRODUCTS CAROUSEL SECTION */}
            <section className="bg-zinc-50/50 border-y border-zinc-150 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-xl mx-auto mb-10">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400">Dropship Catalog</span>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-zinc-950 mt-1 mb-2">
                    Explore Trending Goods
                  </h2>
                  <p className="text-zinc-500 text-sm">
                    Checked and verified items optimized for maximum performance, competitive pricing, and secure customer satisfaction.
                  </p>
                </div>

                {/* Core Products Carousel grid layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {PRODUCTS.slice(0, 8).map((prod) => (
                    <ProductCard
                      key={prod.id}
                      product={prod}
                      onAddToCart={handleAddToCart}
                      onAddToWishlist={handleToggleWishlist}
                      onViewProduct={handleViewProduct}
                      isWishlisted={wishlist.some((w) => w.id === prod.id)}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* WHY CHOOSE US & CORE VALUATION TRAITS */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="text-center max-w-lg mx-auto mb-12">
                <span className="text-xs font-semibold font-mono tracking-widest text-zinc-400 uppercase">Trust Architecture</span>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-zinc-950 mt-1">Why Shop Tech Galaxy Me?</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  {
                    icon: Truck,
                    title: 'FREE Logistics PAN-India',
                    desc: 'Safe tracked deliveries directly from supply depots to Gonda, Bangalore, Mumbai, or anywhere in India with zero shipping charge over ₹1500!'
                  },
                  {
                    icon: ShieldCheck,
                    title: 'COD Protection Guaranteed',
                    desc: 'Pay cash directly upon arrival of the courier parcel at your door. Absolute physical checking safety with no upfront risk.'
                  },
                  {
                    icon: RefreshCw,
                    title: '7-Day Return Matrix',
                    desc: 'Not matching your standard expectations? Enjoy hassle-free dead-on-arrival replacements or refunds instantly.'
                  },
                  {
                    icon: MessageCircle,
                    title: 'Live WhatsApp support',
                    desc: 'Get personal answers directly from founder Harshvardhan Tiwari on +91 94150 22707. No robotic artificial voice chat!'
                  }
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className="bg-white border border-zinc-150 p-6 rounded-2xl shadow-xs text-left"
                    >
                      <div className="w-11 h-11 rounded-xl bg-zinc-900 text-white flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading font-bold text-sm text-zinc-900 mb-2">{item.title}</h3>
                      <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* CUSTOMER TESTIMONIALS SLIDER OR LIST BLOCK */}
            <section className="bg-zinc-950 text-white py-16 overflow-hidden relative">
              <div className="absolute inset-0 bg-radial-gradient from-zinc-900 to-zinc-950 pointer-events-none" />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-xl mx-auto mb-12">
                  <span className="text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">Social Verification</span>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl tracking-tight text-white mt-1">
                    What Indian Shoppers Share
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {REVIEWS.map((rev) => (
                    <div
                      key={rev.id}
                      className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl flex flex-col justify-between"
                    >
                      <div>
                        {/* Rating stars */}
                        <div className="flex gap-0.5 text-amber-400 mb-3">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                          ))}
                        </div>
                        <p className="text-xs text-zinc-300 italic leading-relaxed mb-4">
                          "{rev.comment}"
                        </p>
                      </div>
                      <div className="border-t border-zinc-800 pt-3 flex items-center justify-between text-[11px] text-zinc-500">
                        <div>
                          <p className="font-bold text-zinc-200">{rev.userName}</p>
                          <p className="text-zinc-400">Verified Client</p>
                        </div>
                        <span>{rev.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* NEWSLETTER SUBSCRIPTION COMPONENT BOX */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center animate-fade-in">
              <div className="bg-amber-50 border border-amber-200/80 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
                <div className="absolute top-2 right-2 w-28 h-28 bg-amber-100 rounded-full blur-2xl opacity-40 pointer-events-none" />
                
                <span className="bg-amber-200 text-amber-950 text-xs font-semibold font-mono tracking-widest px-3 py-1 rounded-full uppercase">
                  ⭐ Join The Tech Galaxy Me Elite Club
                </span>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-zinc-950 mt-4 mb-2 tracking-tight">
                  Unlock An Instant 20% Discount Code!
                </h2>
                <p className="text-xs sm:text-sm text-zinc-650 max-w-lg mx-auto mb-6">
                  Join our list for direct dropship alerts, flash promotions, and technical guides. No spam, unsubscribe anytime!
                </p>

                {newsletterSubscribed ? (
                  <div className="bg-emerald-500 text-white rounded-xl p-4 max-w-md mx-auto flex flex-col gap-2 shadow-xs">
                    <p className="text-sm font-bold">🎉 Welcome to the club!</p>
                    <p className="text-xs">Use exclusive coupon <strong className="bg-white text-zinc-950 px-2 py-0.5 rounded-xs font-mono">HARSHVARDHAN</strong> inside cart checkout to activate <strong>20% discount</strong>!</p>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      placeholder="Input your personal email coordinate..."
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="bg-white border border-zinc-250 rounded-xl px-4 py-3 text-xs flex-grow focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                      required
                    />
                    <button
                      type="submit"
                      className="bg-zinc-950 hover:bg-zinc-900 text-white text-xs font-bold py-3 px-6 rounded-xl transition cursor-pointer"
                    >
                      Subscribe & Save 20%
                    </button>
                  </form>
                )}
              </div>
            </section>
          </div>
        )}

        {currentView === 'shop' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
            <div className="flex flex-col gap-2 mb-8 text-center md:text-left">
              <span className="text-[11px] font-mono tracking-widest text-zinc-400 font-extrabold uppercase">Complete Store Catalog</span>
              <h1 className="font-heading font-black text-3xl text-zinc-950">Shop Best Collections</h1>
              <p className="text-sm text-zinc-500">
                Browse our elite dropshipping portal. Filter by categories, set price range parameters, and sort based on quality metrics.
              </p>
            </div>

            {/* Core Catalogue Layout container */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left filter panel (Desktop) */}
              <aside className="lg:col-span-3 hidden lg:flex flex-col gap-6">
                {/* Categories filter group */}
                <div className="bg-white border border-zinc-200 p-5 rounded-2xl text-left">
                  <h3 className="font-heading font-bold text-xs text-zinc-900 uppercase tracking-wider mb-4 border-b border-zinc-100 pb-2">
                    Store Categories
                  </h3>
                  <div className="flex flex-col gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`text-left py-2 px-3 text-xs font-medium rounded-lg transition flex items-center justify-between ${
                          activeCategory === cat.id
                            ? 'bg-zinc-900 text-white font-bold'
                            : 'text-zinc-650 hover:bg-zinc-50 hover:text-zinc-900'
                        }`}
                      >
                        <span>{cat.name}</span>
                        {activeCategory === cat.id && <Check className="w-3.5 h-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price range selector slider group */}
                <div className="bg-white border border-zinc-200 p-5 rounded-2xl text-left">
                  <h3 className="font-heading font-bold text-xs text-zinc-900 uppercase tracking-wider mb-4 border-b border-zinc-100 pb-2">
                    Budget threshold
                  </h3>
                  <div className="flex flex-col gap-3">
                    <input
                      type="range"
                      min={500}
                      max={30000}
                      step={500}
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-zinc-955"
                    />
                    <div className="flex justify-between items-center text-xs font-mono text-zinc-500">
                      <span>Max Price:</span>
                      <strong className="text-zinc-900 font-bold text-sm">₹{priceRange.toLocaleString('en-IN')}</strong>
                    </div>
                  </div>
                </div>

                {/* Sort selection group */}
                <div className="bg-white border border-zinc-200 p-5 rounded-2xl text-left">
                  <h3 className="font-heading font-bold text-xs text-zinc-900 uppercase tracking-wider mb-4 border-b border-zinc-100 pb-2">
                    Sort settings
                  </h3>
                  <div className="flex flex-col gap-1.5">
                    {[
                      { id: 'featured', label: 'Recommended Best' },
                      { id: 'price-low', label: 'Price: Low to High' },
                      { id: 'price-high', label: 'Price: High to Low' },
                      { id: 'rating', label: 'Highest Rated Stars' }
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => setSortBy(mode.id)}
                        className={`text-left py-2 px-3 text-xs font-medium rounded-lg transition-all ${
                          sortBy === mode.id
                            ? 'bg-zinc-100 text-zinc-950 font-bold border-l-2 border-zinc-900'
                            : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Mobile quick filters row */}
              <div className="lg:hidden flex flex-wrap gap-2 mb-4 justify-center">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition ${
                      activeCategory === cat.id
                        ? 'bg-zinc-950 border-zinc-950 text-white'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-655'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Right side catalogue grid list */}
              <div className="lg:col-span-9 flex flex-col gap-6">
                {filteredProducts.length === 0 ? (
                  <div className="bg-zinc-50 rounded-2xl border border-zinc-200 px-6 py-16 flex flex-col items-center justify-center text-center">
                    <p className="text-lg font-bold text-zinc-800 mb-1">No products match your filters</p>
                    <p className="text-xs text-zinc-500 max-w-sm mb-4">Try checking your search keyword, choosing a broader price budget or resetting the category slider.</p>
                    <button
                      onClick={() => {
                        setActiveCategory('all');
                        setPriceRange(30000);
                        setSearchQuery('');
                      }}
                      className="px-5 py-2 bg-zinc-900 text-white rounded-xl text-xs font-bold"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="text-xs text-zinc-400 font-mono text-left">
                      Showing <strong>{filteredProducts.length}</strong> luxurious matches inside active parameters:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                      {filteredProducts.map((prod) => (
                        <ProductCard
                          key={prod.id}
                          product={prod}
                          onAddToCart={handleAddToCart}
                          onAddToWishlist={handleToggleWishlist}
                          onViewProduct={handleViewProduct}
                          isWishlisted={wishlist.some((w) => w.id === prod.id)}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {currentView === 'product-detail' && selectedProduct && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
            {/* Back action link */}
            <button
              onClick={() => handleNavigation('shop', 'all')}
              className="text-xs font-semibold text-zinc-500 hover:text-zinc-900 mb-6 flex items-center gap-1 cursor-pointer select-none"
            >
              ← Back to Complete Catalog
            </button>

            {/* Core Product Layout splits */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
              
              {/* Product Gallery (Left) */}
              <div className="md:col-span-6 flex flex-col gap-4">
                <div className="zoom-image-container border border-zinc-200 aspect-square rounded-2xl overflow-hidden bg-zinc-50 shadow-xs relative">
                  <img
                    src={selectedProduct.images[0]}
                    alt={selectedProduct.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {selectedProduct.discountPrice && (
                    <span className="absolute top-4 left-4 bg-rose-500 text-white font-mono text-[10px] font-black tracking-widest px-3 py-1 rounded-full uppercase">
                      Special Saving Active
                    </span>
                  )}
                </div>

                {/* Sub galleries choices */}
                <div className="grid grid-cols-4 gap-3">
                  {selectedProduct.images.map((img, i) => (
                    <div
                      key={i}
                      className="border border-zinc-200 aspect-square rounded-xl overflow-hidden bg-zinc-50 cursor-pointer hover:border-zinc-500 transition"
                    >
                      <img src={img} alt={`${selectedProduct.name} gallery ${i}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Product details and specs (Right) */}
              <div className="md:col-span-6 text-left flex flex-col gap-4.5">
                <div className="border-b border-zinc-150 pb-4">
                  <span className="text-[10px] font-mono tracking-widest text-zinc-400 font-extrabold uppercase">
                    {selectedProduct.category}
                  </span>
                  <h1 className="font-heading font-black text-2xl sm:text-3xl text-zinc-950 mt-1 mb-2 leading-tight">
                    {selectedProduct.name}
                  </h1>

                  {/* Ratings layout */}
                  <div className="flex items-center gap-1">
                    <div className="flex text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(selectedProduct.rating) ? 'fill-amber-400' : ''
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-zinc-800 ml-1">
                      {selectedProduct.rating} / 5 stars
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      ({selectedProduct.reviewsCount} customer audits)
                    </span>
                  </div>
                </div>

                {/* Pricing module */}
                <div className="bg-zinc-50 p-4 border border-zinc-150 rounded-xl flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider font-mono text-zinc-400 font-bold">Safe purchase Price:</span>
                    {selectedProduct.discountPrice ? (
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-zinc-950 font-mono">
                          ₹{selectedProduct.discountPrice.toLocaleString('en-IN')}
                        </span>
                        <span className="text-sm line-through text-zinc-400 font-mono">
                          ₹{selectedProduct.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                    ) : (
                      <span className="text-2xl font-black text-zinc-950 font-mono">
                        ₹{selectedProduct.price.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  <span className="bg-emerald-500/15 text-emerald-800 font-bold text-[10px] font-mono uppercase px-3 py-1 rounded-md tracking-wider">
                    ✔️ COD Available PAN-India
                  </span>
                </div>

                {/* Narrative description */}
                <p className="text-xs sm:text-sm text-zinc-555 leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Quick properties tags checklist */}
                <div className="flex flex-wrap gap-1.5">
                  {selectedProduct.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-zinc-100 border border-zinc-200 text-zinc-700 text-[10px] font-semibold px-2.5 py-1 rounded-md uppercase"
                    >
                      #{tag}
                    </span>
                  ))}
                  <span className="bg-amber-100 border border-amber-200 text-amber-800 text-[10px] font-semibold px-3 py-1 rounded-md uppercase">
                    📦 IN STOCK ({selectedProduct.stock} items left)
                  </span>
                </div>

                {/* Primary ATC / wishlist triggers */}
                <div className="flex gap-3 py-2 border-y border-zinc-100">
                  <button
                    onClick={() => handleAddToCart(selectedProduct, 1)}
                    className="flex-1 bg-zinc-950 hover:bg-zinc-850 text-white font-bold py-3 px-6 rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-xs cursor-pointer select-none"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>Purchase & Add to Cart</span>
                  </button>

                  <button
                    onClick={() => handleToggleWishlist(selectedProduct)}
                    className="p-3 border border-zinc-200 rounded-xl hover:bg-zinc-50 transition cursor-pointer"
                    title="Add to wishlist"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        wishlist.some((w) => w.id === selectedProduct.id)
                          ? 'fill-rose-500 text-rose-500'
                          : 'text-zinc-650'
                      }`}
                    />
                  </button>
                </div>

                {/* Trust symbols badges */}
                <div className="bg-zinc-50/70 p-4 border border-dashed border-zinc-200 rounded-xl flex items-center justify-around text-center text-[11px] text-zinc-500 gap-2 font-mono mt-1">
                  <div className="flex flex-col items-center">
                    <Truck className="w-4 h-4 text-zinc-700 mb-1" />
                    <span className="font-bold">Lightning Courier</span>
                  </div>
                  <div className="border-r border-zinc-200 h-8" />
                  <div className="flex flex-col items-center">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 mb-1" />
                    <span className="font-bold">Secure Gateway SSL</span>
                  </div>
                  <div className="border-r border-zinc-200 h-8" />
                  <div className="flex flex-col items-center">
                    <Phone className="w-4 h-4 text-blue-600 mb-1" />
                    <span className="font-bold">Real owner call assistance</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Complete Specifications checklist tables */}
            <div className="mt-16 text-left">
              <h3 className="font-heading font-black text-xl text-zinc-950 mb-4 border-b border-zinc-150 pb-2">
                Technical Specifications
              </h3>
              <div className="border border-zinc-200 rounded-2xl overflow-hidden shadow-xs">
                <table className="w-full text-xs sm:text-sm font-sans">
                  <tbody>
                    {Object.entries(selectedProduct.specifications).map(([key, val], idx) => (
                      <tr
                        key={key}
                        className={idx % 2 === 0 ? 'bg-zinc-50/70' : 'bg-white'}
                      >
                        <td className="px-5 py-3.5 font-bold text-zinc-700 w-1/3 border-r border-zinc-200">
                          {key}
                        </td>
                        <td className="px-5 py-3.5 text-zinc-600">
                          {val}
                        </td>
                      </tr>
                    ))}
                    <tr className={Object.keys(selectedProduct.specifications).length % 2 === 0 ? 'bg-zinc-50/70' : 'bg-white'}>
                      <td className="px-5 py-3.5 font-bold text-zinc-700 w-1/3 border-r border-zinc-200">
                        Brand Dropship Controller
                      </td>
                      <td className="px-5 py-3.5 text-zinc-600 font-mono uppercase">
                        Tech Galaxy Me by Harshvardhan Tiwari
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* CUSTOM INTERACTIVE ADD-REVIEW SYSTEM MODULE & RATING STATISTICS */}
            <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
              {/* Left review logs list column */}
              <div className="lg:col-span-7">
                <h3 className="font-heading font-black text-xl text-zinc-950 mb-4 border-b border-zinc-150 pb-2">
                  Customer Reflections ({selectedProduct.reviewsCount + (productReviews[selectedProduct.id]?.length || 0)})
                </h3>

                {/* Display Reviews scroll */}
                <div className="flex flex-col gap-4">
                  {/* Append custom added local state reviews first, then general default client reviews from data.ts */}
                  {[(productReviews[selectedProduct.id] || []), REVIEWS].flatMap(x => x).map((rev, idx) => (
                    <div key={idx} className="bg-zinc-50/60 border border-zinc-150 p-4.5 rounded-xl text-left">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-sm text-zinc-900">{rev.userName}</span>
                        <span className="text-[10px] text-zinc-400 font-mono">{rev.date}</span>
                      </div>
                      <div className="flex gap-0.5 text-amber-400 mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-amber-440' : ''}`} />
                        ))}
                      </div>
                      <p className="text-xs text-zinc-600 leading-relaxed italic">
                        "{rev.comment}"
                      </p>
                      {rev.verified && (
                        <span className="mt-2 inline-flex items-center gap-1 text-[9px] font-mono uppercase font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-sm px-1.5 py-0.5">
                          ✔️ Verified Buyer audit
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right write new review card column */}
              <div className="lg:col-span-5 bg-zinc-50 border border-zinc-150 rounded-2xl p-6 h-fit">
                <h4 className="font-heading font-bold text-base text-zinc-950 mb-3 border-b border-zinc-200 pb-2">
                  Write a Verified Review
                </h4>
                <form onSubmit={(e) => handleAddReview(e, selectedProduct.id)} className="flex flex-col gap-3.5">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-zinc-600">Your Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Singh"
                      value={newReviewAuthor}
                      onChange={(e) => setNewReviewAuthor(e.target.value)}
                      className="bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-zinc-900 focus:outline-hidden"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-zinc-600">Select Star Rating *</label>
                    <select
                      value={newReviewRating}
                      onChange={(e) => setNewReviewRating(Number(e.target.value))}
                      className="bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-zinc-900 focus:outline-hidden font-bold"
                    >
                      <option value="5">⭐⭐⭐⭐⭐ Outstanding (5 stars)</option>
                      <option value="4">⭐⭐⭐⭐ Good standard (4 stars)</option>
                      <option value="3">⭐⭐⭐ Neutral (3 stars)</option>
                      <option value="2">⭐⭐ Underperforming (2 stars)</option>
                      <option value="1">⭐ Poor Device (1 star)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-zinc-600">Review Feedback Message *</label>
                    <textarea
                      placeholder="Share your personal experience with the device coordinates and transport timelines..."
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      rows={3}
                      className="bg-white border border-zinc-200 rounded-lg p-3 text-xs focus:ring-1 focus:ring-zinc-900 focus:outline-hidden"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-zinc-950 hover:bg-zinc-900 text-white rounded-lg text-xs font-bold transition shadow-xs cursor-pointer select-none"
                  >
                    Submit Verified Review
                  </button>
                </form>
              </div>
            </div>

            {/* RELATED PRODUCTS RECOMMENDATION LIST */}
            <div className="mt-16 text-left">
              <h3 className="font-heading font-black text-xl text-zinc-950 mb-6 border-b border-zinc-200 pb-2">
                Related Dropship Choices
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {PRODUCTS.filter(
                  (p) => p.category === selectedProduct.category && p.id !== selectedProduct.id
                ).slice(0, 3).map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onAddToCart={handleAddToCart}
                    onAddToWishlist={handleToggleWishlist}
                    onViewProduct={handleViewProduct}
                    isWishlisted={wishlist.some((w) => w.id === prod.id)}
                  />
                ))}
              </div>
            </div>

          </div>
        )}

        {currentView === 'about' && (
          <div className="animate-fade-in py-10 max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center flex flex-col gap-2 mb-10">
              <span className="text-[11px] font-mono tracking-widest text-zinc-400 font-extrabold uppercase">Who We Are</span>
              <h1 className="font-heading font-black text-3xl sm:text-4xl text-zinc-950">About Tech Galaxy Me</h1>
              <p className="text-sm text-zinc-500">
                A premium digital dropshipping franchise connecting international logistics pipelines safely directly with Indian consumers.
              </p>
            </div>

            {/* Core Story Block */}
            <div className="bg-white border border-zinc-150 p-6 sm:p-10 rounded-2xl flex flex-col gap-6 text-left text-zinc-700 leading-relaxed text-sm">
              <h3 className="font-heading font-bold text-lg text-zinc-950 border-b border-zinc-100 pb-2">
                Our Genesis & Operations model
              </h3>
              <p>
                <strong>Tech Galaxy Me</strong> operates on a highly certified and audited dropshipping framework built to deliver outstanding value parameters directly to your doorstep. Our primary commercial interface, accessible at <a href="https://techgalaxyme.myshopify.com" target="_blank" rel="noreferrer" className="text-zinc-900 underline font-semibold">https://techgalaxyme.myshopify.com</a>, is crafted to emulate the comfort, elegance, and rapid agility of native mobile e-commerce portals.
              </p>
              <p>
                By linking advanced international distribution networks and large tech factories directly with our localized backend transport nodes, we effectively discard secondary warehousing rental fees, traditional bulk-import taxes, and retail middleman markups! This strategic architecture empowers us to offer pristine products at unparalleled competitive pricing.
              </p>

              {/* Founder Section Spotlights Harshvardhan Tiwari */}
              <div className="my-6 bg-zinc-50 p-6 rounded-2xl border border-zinc-200 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
                <div className="sm:col-span-1 flex justify-center">
                  <div className="w-24 h-24 rounded-full bg-zinc-900 flex flex-col items-center justify-center text-white font-heading font-black text-2xl border-4 border-white shadow-lg">
                    HT
                  </div>
                </div>
                <div className="sm:col-span-2 text-left">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold block">Franchise Owner & Creator:</span>
                  <h4 className="font-heading font-bold text-base text-zinc-900 mt-0.5">Harshvardhan Tiwari</h4>
                  <p className="text-xs text-zinc-555 leading-relaxed mt-2">
                    E-Commerce Architect and Dropshipping Specialist hailing from the historical district of <strong>Gonda, Uttar Pradesh, India</strong>. Committed to providing premium technical gadgets and active fashion ensembles safely inside Indian pin-codes.
                  </p>
                </div>
              </div>

              {/* Mission vision blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                <div className="bg-zinc-50 border border-zinc-150 p-5 rounded-xl">
                  <h4 className="font-heading font-bold text-sm text-zinc-900 mb-2 flex items-center gap-1.5">
                    <Award className="w-4.5 h-4.5 text-zinc-800" />
                    <span>Our Store Mission</span>
                  </h4>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Provide quality premium products, establish competitive dropship prices, manage active secure checkouts, and offer personalized human customer care over digital noise.
                  </p>
                </div>

                <div className="bg-zinc-50 border border-zinc-150 p-5 rounded-xl">
                  <h4 className="font-heading font-bold text-sm text-zinc-900 mb-2 flex items-center gap-1.5">
                    <ShieldCheck className="w-4.5 h-4.5 text-emerald-600" />
                    <span>Our Ultimate Vision</span>
                  </h4>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Become the most reliable, client-oriented, and friction-free direct-dropship brand destination inside Northern India and nationwide.
                  </p>
                </div>
              </div>

              <h3 className="font-heading font-bold text-lg text-zinc-950 mt-6 border-b border-zinc-100 pb-2">
                Customer Commitments & Pledges
              </h3>
              <p className="text-xs sm:text-sm">
                Every purchase transaction executed inside Tech Galaxy Me is fully safeguarded. We pledge:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                <li>Immediate transaction confirmation receipts and automated WhatsApp courier codes.</li>
                <li>Hassle-free 7-day replaced dead-on-arrival (DOA) guarantees.</li>
                <li>Dedicated local telephone communication with real administrative supervisors in Uttar Pradesh.</li>
              </ul>
            </div>
          </div>
        )}

        {currentView === 'contact' && (
          <div className="animate-fade-in py-10 max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center flex flex-col gap-2 mb-10">
              <span className="text-[11px] font-mono tracking-widest text-zinc-400 font-extrabold uppercase">Reach Out to Us</span>
              <h1 className="font-heading font-black text-3xl sm:text-4xl text-zinc-950">Contact Tech Galaxy Me</h1>
              <p className="text-sm text-zinc-500">
                Have logistics inquiries or wholesale device custom orders? We respond to queries within 12 standard hours.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
              
              {/* Left Form column */}
              <div className="lg:col-span-7 bg-white border border-zinc-150 p-6 sm:p-8 rounded-2xl shadow-xs">
                {contactSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-xl text-center flex flex-col items-center gap-3 animate-fade-in">
                    <CheckCircle className="w-10 h-10 text-emerald-600" />
                    <h3 className="font-heading font-bold text-lg">Ticket logged successfully!</h3>
                    <p className="text-xs">
                      Your query ticket reference is <strong className="text-zinc-900 font-mono">#{ticketId}</strong>. Harshvardhan Tiwari's support desk will communicate details inside 12 hours.
                    </p>
                    <button
                      onClick={() => setContactSuccess(false)}
                      className="px-5 py-2 bg-zinc-900 text-white rounded-lg text-xs font-semibold"
                    >
                      Log another query
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
                    <h3 className="font-heading font-bold text-base text-zinc-900 mb-2 border-b border-zinc-100 pb-2">
                      Send Secure Message
                    </h3>

                    {/* Subject */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-zinc-650">Query Subject Topic *</label>
                      <input
                        type="text"
                        placeholder="e.g. Delivery status tracking inside Lucknow"
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        className="bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-zinc-900 focus:outline-hidden"
                        required
                      />
                    </div>

                    {/* Name & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-zinc-650">Your Name *</label>
                        <input
                          type="text"
                          placeholder="e.g. Anand Mishra"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          className="bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-zinc-900 focus:outline-hidden"
                          required
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-zinc-650">Mobile Telephone</label>
                        <input
                          type="tel"
                          placeholder="e.g. +91 94150 22707"
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          className="bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-zinc-900 focus:outline-hidden"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-zinc-650">Email Coordinate *</label>
                      <input
                        type="email"
                        placeholder="e.g. example@gmail.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-zinc-900 focus:outline-hidden"
                        required
                      />
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-zinc-650">Write Your Inquiry Description *</label>
                      <textarea
                        placeholder="Provide details about your e-commerce order or specific technical product questions..."
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        rows={4}
                        className="bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-xs focus:ring-1 focus:ring-zinc-900 focus:outline-hidden"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-zinc-900 hover:bg-zinc-805 text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer select-none text-center"
                    >
                      Book Ticket Query
                    </button>
                  </form>
                )}
              </div>

              {/* Right coordinates sidebar column */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* Official Info card */}
                <div className="bg-zinc-950 text-white p-6 rounded-2xl flex flex-col gap-4 text-left shadow-lg relative overflow-hidden">
                  <div className="absolute bottom-2 right-2 w-20 h-20 bg-zinc-900 rounded-full blur-xl opacity-30 pointer-events-none" />
                  
                  <h3 className="font-heading font-bold text-sm text-zinc-100 uppercase tracking-widest border-b border-zinc-800 pb-2">
                    Store Head Office Coordinates
                  </h3>

                  <div className="flex flex-col gap-3.5 text-xs font-sans text-zinc-300">
                    <div className="flex gap-3">
                      <MapPin className="w-5 h-5 text-zinc-400 shrink-0" />
                      <div>
                        <p className="font-bold text-white">Gonda HQ Office:</p>
                        <p>Tech Galaxy Me Office, Gonda,</p>
                        <p>Uttar Pradesh, India - PIN 271001</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Mail className="w-5 h-5 text-zinc-400 shrink-0" />
                      <div>
                        <p className="font-bold text-white">Email Address:</p>
                        <a href="mailto:thegondaminivlog1@gmail.com" className="hover:underline">
                          thegondaminivlog1@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                      <div>
                        <p className="font-bold text-white">Direct Line Call:</p>
                        <a href="tel:+919415022707" className="hover:underline">
                          +91 94150 22707
                        </a>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                      <div>
                        <p className="font-bold text-white">WhatsApp chat Helpdesk:</p>
                        <a href="https://wa.me/919415022707" target="_blank" rel="noreferrer" className="hover:underline font-bold text-emerald-400">
                          +91 94150 22707 (Instant)
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Styled Google Maps placeholder API element */}
                <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 text-center">
                  <p className="text-xs font-bold text-zinc-800 mb-2.5 font-heading text-left">Gonda, Uttar Pradesh Area Map:</p>
                  <div className="aspect-video bg-zinc-200 rounded-xl overflow-hidden shadow-inner border border-zinc-300 flex flex-col items-center justify-center text-center p-4 relative select-none">
                    <div className="p-3 bg-white/95 rounded-full shadow-md text-red-500 mb-1 animate-bounce z-10">
                      <MapPin className="w-6 h-6 fill-red-100" />
                    </div>
                    <span className="font-bold text-xs text-zinc-800 z-10">Gonda District Region</span>
                    <span className="text-[10px] text-zinc-400 font-mono z-10">Coordinates: 27.13° N, 81.96° E</span>
                    {/* Simulated visual radar circles */}
                    <div className="absolute w-24 h-24 rounded-full border border-zinc-300/80 animate-ping opacity-45 pointer-events-none" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* WISHLIST SAVED VIEW */}
        {currentView === 'wishlist' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in text-left">
            <div className="flex flex-col gap-2 mb-8 text-center md:text-left">
              <span className="text-[11px] font-mono tracking-widest text-zinc-400 font-extrabold uppercase">Saved Items</span>
              <h1 className="font-heading font-black text-3xl text-zinc-950">Your Saved Wishlist</h1>
              <p className="text-sm text-zinc-500">
                Evaluate items you have stored to acquire them later. Synced securely inside your client-side browser cache.
              </p>
            </div>

            {wishlist.length === 0 ? (
              <div className="bg-zinc-50 rounded-2xl border border-zinc-200 p-12 text-center flex flex-col items-center justify-center max-w-md mx-auto">
                <Heart className="w-12 h-12 text-zinc-300 mb-4" />
                <h3 className="font-heading font-bold text-base text-zinc-900 mb-1">Your wishlist catalog is vacant</h3>
                <p className="text-xs text-zinc-500 mb-6">Explore our latest gadgets and fashion lines and save your top matches instantly.</p>
                <button
                  onClick={() => handleNavigation('shop', 'all')}
                  className="px-6 py-2.5 bg-zinc-950 hover:bg-zinc-900 text-white rounded-xl text-xs font-bold transition"
                >
                  Explore Store Catalog
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlist.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onAddToCart={handleAddToCart}
                    onAddToWishlist={handleToggleWishlist}
                    onViewProduct={handleViewProduct}
                    isWishlisted={true}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* CUSTOMER PORTAL & PROMO CODES TRACKER */}
        {currentView === 'account' && (
          <div className="animate-fade-in py-10 max-w-4xl mx-auto px-4 sm:px-6 text-left">
            <div className="text-center flex flex-col gap-2 mb-10">
              <span className="text-[11px] font-mono tracking-widest text-zinc-400 font-extrabold uppercase">Client Portal</span>
              <h1 className="font-heading font-black text-3xl sm:text-4xl text-zinc-950">My Customer Dashboard</h1>
              <p className="text-sm text-zinc-500">
                Track active shipping coordinates, examine coupons sheet, or retrieve transaction logs securely.
              </p>
            </div>

            {/* Profile simulation columns */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Profile Card column */}
              <div className="md:col-span-4 bg-white border border-zinc-200 p-5 rounded-2xl flex flex-col items-center text-center h-fit">
                <div className="w-16 h-16 rounded-full bg-zinc-900 text-white flex items-center justify-center font-heading font-bold text-xl mb-3 shadow-md">
                  V
                </div>
                <h3 className="font-heading font-bold text-base text-zinc-900">Valued Guest Customer</h3>
                <p className="text-xs text-emerald-600 font-medium mt-0.5">🟢 Verified Dropship shopper</p>

                <div className="w-full border-t border-zinc-150 pt-4 mt-4 flex flex-col gap-2 text-xs text-zinc-500 text-left">
                  <p><strong>Primary Node:</strong> Lucknow, UP, India</p>
                  <p><strong>Registered:</strong> June, 2026</p>
                  <p><strong>Support representative:</strong> Harshvardhan Tiwari</p>
                </div>
              </div>

              {/* Order tracker and Promo Sheet column */}
              <div className="md:col-span-8 flex flex-col gap-6">
                {/* Simulated Order history tracker */}
                <div className="bg-white border border-zinc-200 p-5 rounded-2xl">
                  <h3 className="font-heading font-bold text-xs text-zinc-900 uppercase tracking-wider mb-4 border-b border-zinc-150 pb-2">
                    Consignment logs & tracking
                  </h3>
                  <div className="flex flex-col gap-4 text-xs">
                    <div className="p-4 bg-zinc-50/70 border border-zinc-150 rounded-xl relative">
                      <span className="absolute top-3.5 right-4 bg-blue-500 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded-full uppercase">
                        Transit
                      </span>
                      <p className="font-bold text-zinc-800">Order #TG-5092048</p>
                      <p className="text-zinc-400 mt-1">Dispatched from metropolitian distribution warehouse</p>
                      <div className="flex items-center gap-1.5 mt-3 text-emerald-800 font-bold block">
                        <Truck className="w-4 h-4" />
                        <span>Expected Arrival: June 18, 2026 via Blue Dart Courier</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visual Cheat code promo sheet */}
                <div className="bg-amber-50/50 border border-amber-200 p-5 rounded-2xl">
                  <h3 className="font-heading font-bold text-xs text-zinc-900 uppercase tracking-widest mb-4 border-b border-amber-200 pb-2">
                    Available Cheat Codes / Coupons Sheet
                  </h3>
                  <div className="flex flex-col gap-3">
                    <div className="bg-white p-3 rounded-lg border border-zinc-200 text-xs flex justify-between items-center">
                      <div>
                        <strong className="block text-zinc-800 font-heading">GALAXY15 (15% OFF)</strong>
                        <span className="text-[10px] text-zinc-400">Welcome coupon, valid store-wide, no lower cap.</span>
                      </div>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText('GALAXY15');
                          addToast('Coupon code copied!', 'success');
                        }}
                        className="bg-zinc-900 text-white font-mono text-[10px] px-2.5 py-1 rounded-sm uppercase cursor-pointer"
                      >
                        Copy Promo
                      </button>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-zinc-200 text-xs flex justify-between items-center">
                      <div>
                        <strong className="block text-zinc-805 font-heading">HARSHVARDHAN (20% OFF)</strong>
                        <span className="text-[10px] text-zinc-400">Newsletter elite voucher, valid store-wide.</span>
                      </div>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText('HARSHVARDHAN');
                          addToast('Coupon code copied!', 'success');
                        }}
                        className="bg-zinc-900 text-white font-mono text-[10px] px-2.5 py-1 rounded-sm uppercase cursor-pointer"
                      >
                        Copy Promo
                      </button>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* LEGAL PAGES CHECKS */}
        {['privacy', 'terms', 'shipping', 'refund'].includes(currentView) && (
          <div className="py-10 px-4 sm:px-6">
            <LegalPageLayout policyType={currentView as any} />
          </div>
        )}

      </main>

      {/* Cart Sliding Drawer overlay */}
      <CartDrawer
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleTriggerCheckout}
      />

      {/* Checkout step modal */}
      <CheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        cartItems={cartItems}
        discountAmount={checkoutDiscount.amount}
        discountCode={checkoutDiscount.code}
        onOrderCompleted={handleOrderCompleted}
      />

      {/* FOOTER FOOTER DESIGN BLOCK */}
      <footer className="bg-zinc-950 text-zinc-450 text-xs py-12 px-6 sm:px-12 border-t border-zinc-900 text-left relative z-25">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mb-8 border-b border-zinc-900 pb-8">
          
          {/* Logo meta column */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => handleNavigation('home')}>
              <div className="w-8 h-8 rounded-lg bg-white text-zinc-950 flex items-center justify-center font-bold text-md shadow-md">
                T
              </div>
              <span className="font-heading font-extrabold text-lg text-white leading-tight">
                Tech Galaxy <span className="text-zinc-500 font-medium">Me</span>
              </span>
            </div>
            <p className="text-zinc-500 leading-relaxed max-w-xs text-[11px]">
              Direct e-commerce dropship establishment providing safe global devices with responsive delivery guarantees across all major Indian zones. Hosted smoothly at Gonda, UP.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="p-1.5 bg-zinc-900 rounded-full hover:bg-zinc-800 text-zinc-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-1.5 bg-zinc-900 rounded-full hover:bg-zinc-800 text-zinc-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-1.5 bg-zinc-900 rounded-full hover:bg-zinc-800 text-zinc-300">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links block */}
          <div className="md:col-span-2 flex flex-col gap-2.5">
            <h4 className="font-heading font-semibold text-white uppercase tracking-widest text-[10px] mb-1">Navigation</h4>
            <button onClick={() => handleNavigation('home')} className="hover:text-white transition text-left cursor-pointer">Store Home</button>
            <button onClick={() => handleNavigation('shop')} className="hover:text-white transition text-left cursor-pointer">Shop Catalog</button>
            <button onClick={() => handleNavigation('about')} className="hover:text-white transition text-left cursor-pointer">About Founder</button>
            <button onClick={() => handleNavigation('contact')} className="hover:text-white transition text-left cursor-pointer">Help support</button>
          </div>

          {/* Categories block */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <h4 className="font-heading font-semibold text-white uppercase tracking-widest text-[10px] mb-1">Categories</h4>
            {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleNavigation('shop', cat.id)}
                className="hover:text-white transition text-left capitalize cursor-pointer"
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Policies block */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <h4 className="font-heading font-semibold text-white uppercase tracking-widest text-[10px] mb-1">Customer Protection</h4>
            <button onClick={() => handleNavigation('privacy')} className="hover:text-white transition text-left cursor-pointer">Privacy Policy</button>
            <button onClick={() => handleNavigation('terms')} className="hover:text-white transition text-left cursor-pointer">Terms & Conditions</button>
            <button onClick={() => handleNavigation('shipping')} className="hover:text-white transition text-left cursor-pointer">Shipping Policy</button>
            <button onClick={() => handleNavigation('refund')} className="hover:text-white transition text-left cursor-pointer">Refund & Cancellation</button>
          </div>

        </div>

        {/* Rights footer row */}
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-zinc-550 text-[10px] sm:text-xs gap-4 text-center">
          <p>© 2026 Tech Galaxy Me. Designed by Shopify Theme Architects. All rights reserved.</p>
          <div className="flex gap-4 font-mono text-[9px] uppercase tracking-wider text-zinc-500">
            <span>Owner: Harshvardhan Tiwari</span>
            <span>|</span>
            <span>Gonda, Uttar Pradesh, India - 271001</span>
          </div>
        </div>
      </footer>

      {/* Touch Friendly Bottom navigation (Mobile only) */}
      <BottomNav
        currentView={currentView}
        onNavigate={handleNavigation}
        wishlistCount={wishlist.length}
      />
    </div>
  );
}
