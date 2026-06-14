/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, User, Menu, Phone, MessageCircle, X } from 'lucide-react';
import { CATEGORIES } from '../data';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  currentView: string;
  onNavigate: (view: string, targetCategory?: string) => void;
  onSearchChange: (query: string) => void;
  searchQuery: string;
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  currentView,
  onNavigate,
  onSearchChange,
  searchQuery,
  activeCategory,
  onSelectCategory,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchMobile, setShowSearchMobile] = useState(false);

  const handleCategoryClick = (cat: string) => {
    onSelectCategory(cat);
    onNavigate('shop');
    setMobileMenuOpen(false);
  };

  const clearSearch = () => {
    onSearchChange('');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-zinc-100 shadow-xs">
      {/* Promo Announcement Banner */}
      <div className="bg-zinc-900 text-white py-2 px-4 text-xs font-sans font-medium flex justify-between items-center overflow-x-auto gap-4 whitespace-nowrap scrollbar-none">
        <div className="flex items-center gap-3">
          <span className="bg-emerald-500 text-black px-1.5 py-0.5 rounded-xs font-bold text-[10px]">NEW</span>
          <p>🌟 FREE Express Shipping PAN-India | Cash on Delivery (COD) Available!</p>
        </div>
        <div className="flex items-center gap-4 text-[11px] opacity-90">
          <a href="tel:+919415022707" className="flex items-center gap-1 hover:text-emerald-400">
            <Phone className="w-3.5 h-3.5 text-emerald-500" />
            <span>+91 94150 22707</span>
          </a>
          <span className="text-zinc-700">|</span>
          <a
            href="https://wa.me/919415022707"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-emerald-400 text-emerald-500 font-semibold"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-emerald-500 text-white" />
            <span>WhatsApp Support</span>
          </a>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Mobile Navigation Trigger */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden p-2 hover:bg-zinc-100 rounded-lg text-zinc-700"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Brand Logo */}
        <div
          onClick={() => onNavigate('home')}
          className="flex flex-col cursor-pointer select-none"
        >
          <div className="flex items-center gap-1.5">
            <div className="w-8 h-8 rounded-lg bg-zinc-950 flex items-center justify-center text-white font-bold text-lg shadow-md">
              T
            </div>
            <span className="font-heading font-bold text-xl tracking-tight text-zinc-900">
              Tech Galaxy <span className="text-zinc-500 font-medium">Me</span>
            </span>
          </div>
          <span className="text-[9px] font-mono tracking-widest text-zinc-400 ml-9 -mt-1 uppercase">
            by Harshvardhan Tiwari
          </span>
        </div>

        {/* Desktop Search Engine */}
        <div className="hidden md:flex flex-1 max-w-lg items-center relative">
          <div className="absolute left-3.5 text-zinc-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search premium electronics, gadgets & accessories..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-zinc-50 text-zinc-800 text-sm pl-11 pr-10 py-2.5 rounded-full border border-zinc-200 focus:outline-hidden focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-500 focus:bg-white transition-all font-sans"
          />
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-3.5 text-zinc-400 hover:text-zinc-600 p-1 rounded-full hover:bg-zinc-100 transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Quick Actions (Desktop & Tablet) */}
        <div className="flex items-center gap-1.5 md:gap-3">
          {/* Mobile search toggle */}
          <button
            onClick={() => setShowSearchMobile(!showSearchMobile)}
            className="md:hidden p-2 hover:bg-zinc-100 rounded-full text-zinc-700 transition"
            aria-label="Toggle search"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-600 mr-2">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-zinc-900 transition py-1 relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-zinc-900 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('shop')}
              className="hover:text-zinc-900 transition py-1 relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-zinc-900 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Shop All
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="hover:text-zinc-900 transition py-1 relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-zinc-900 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              About Me
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="hover:text-zinc-900 transition py-1 relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-zinc-900 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Contact Us
            </button>
          </nav>

          {/* Wishlist Shortcut */}
          <button
            onClick={() => onNavigate('wishlist')}
            className="p-2.5 hover:bg-zinc-100 rounded-full text-zinc-700 relative transition cursor-pointer"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 bg-rose-500 text-white rounded-full text-[10px] w-4.5 h-4.5 flex items-center justify-center font-bold">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Account/Profile Shortcut */}
          <button
            onClick={() => onNavigate('account')}
            className="p-2.5 hover:bg-zinc-100 rounded-full text-zinc-700 transition cursor-pointer"
            title="My Account"
          >
            <User className="w-5 h-5" />
          </button>

          {/* Shopping Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="p-2.5 hover:bg-zinc-900 hover:text-white rounded-full text-zinc-900 border border-zinc-200 transition flex items-center gap-1 cursor-pointer"
            title="Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="bg-zinc-900 text-white hover:bg-white hover:text-zinc-900 rounded-full text-[10px] w-4.5 h-4.5 flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Expandable Search Drawer */}
      {showSearchMobile && (
        <div className="md:hidden border-t border-zinc-100 px-4 py-3 bg-white flex items-center relative animate-fade-in">
          <div className="absolute left-7 text-zinc-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search Tech Galaxy Me products..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-zinc-50 text-zinc-800 text-sm pl-11 pr-10 py-2 rounded-full border border-zinc-200 focus:outline-hidden focus:bg-white"
          />
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-7 text-zinc-400"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Category Shortcut Subbar (Desktop only) */}
      <div className="hidden md:block bg-zinc-50 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 h-11 flex items-center gap-8 overflow-x-auto scrollbar-none text-xs font-medium text-zinc-600">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className={`py-3 whitespace-nowrap border-b-2 hover:text-zinc-900 transition-all ${
                activeCategory === cat.id && currentView === 'shop'
                  ? 'border-zinc-900 text-zinc-900 font-semibold'
                  : 'border-transparent text-zinc-500'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Hamburger Side Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          />

          {/* Drawer Panel */}
          <div className="relative flex flex-col w-full max-w-xs bg-white h-full shadow-2xl z-10 py-5 px-6 animate-slide-in-left">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
              <span className="font-heading font-semibold text-lg text-zinc-950">
                Menu Directory
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-zinc-100 rounded-lg text-zinc-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav Links */}
            <div className="flex flex-col gap-4 mt-6">
              <button
                onClick={() => {
                  onNavigate('home');
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 text-base font-medium text-zinc-900 border-b border-zinc-50 hover:pl-2 transition-all"
              >
                Home
              </button>
              <button
                onClick={() => {
                  onNavigate('shop');
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 text-base font-medium text-zinc-900 border-b border-zinc-50 hover:pl-2 transition-all"
              >
                Shop All Items
              </button>
              <button
                onClick={() => {
                  onNavigate('about');
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 text-base font-medium text-zinc-900 border-b border-zinc-50 hover:pl-2 transition-all"
              >
                About Me (Founder Story)
              </button>
              <button
                onClick={() => {
                  onNavigate('contact');
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 text-base font-medium text-zinc-900 border-b border-zinc-50 hover:pl-2 transition-all"
              >
                Contact Customer Support
              </button>
            </div>

            {/* Mobile Categories Accordion Section */}
            <div className="mt-8">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
                Shop By Category
              </h3>
              <div className="flex flex-col gap-2">
                {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.id)}
                    className="flex justify-between items-center text-left py-2 px-3 text-sm rounded-lg text-zinc-700 bg-zinc-50/50 hover:bg-zinc-100 transition"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-zinc-400 font-mono">→</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Gonda Support Label */}
            <div className="mt-auto pt-6 border-t border-zinc-150">
              <p className="text-xs text-zinc-400">Dropshipping Franchise</p>
              <p className="text-sm font-semibold text-zinc-800">Tech Galaxy Me</p>
              <p className="text-xs text-zinc-500 mt-1">Gonda, Uttar Pradesh, India</p>
              <a
                href="https://wa.me/919415022707"
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex items-center justify-center gap-2 py-2 px-4 bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow-xs"
              >
                <MessageCircle className="w-4 h-4 fill-white text-emerald-500" />
                Live WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
