/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, Compass, Grid, Heart, User } from 'lucide-react';

interface BottomNavProps {
  currentView: string;
  onNavigate: (view: string) => void;
  wishlistCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate, wishlistCount }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'shop', label: 'Shop', icon: Compass },
    { id: 'categories', label: 'Explore', icon: Grid },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, count: wishlistCount },
    { id: 'account', label: 'Account', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-zinc-150 shadow-lg px-4 py-2 lg:hidden">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id || (item.id === 'categories' && currentView === 'categories-page');
          
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'categories') {
                  onNavigate('shop'); // Open shop, and we can trigger category drawer if needed or navigate directly
                } else {
                  onNavigate(item.id);
                }
              }}
              className="flex flex-col items-center justify-center py-1.5 px-3 min-w-[56px] relative rounded-xl transition-all cursor-pointer"
            >
              <div className={`p-1.5 rounded-full transition-all ${
                isActive ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:text-zinc-950'
              }`}>
                <Icon className="w-5 h-5" />
                {item.count !== undefined && item.count > 0 && (
                  <span className="absolute top-1 right-2 bg-rose-500 text-white rounded-full text-[9px] w-4.5 h-4.5 flex items-center justify-center font-bold border border-white">
                    {item.count}
                  </span>
                )}
              </div>
              <span className={`text-[10px] mt-0.5 font-medium tracking-tight ${
                isActive ? 'text-zinc-900 font-bold' : 'text-zinc-500'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
