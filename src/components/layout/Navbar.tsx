"use client";

import React from 'react';
import Link from 'next/link';
import { ShoppingCart, Menu, Search, User } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

export default function Navbar() {
  const { toggleCart, items } = useCartStore();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-[#333333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#d4af37] to-[#f1c40f] flex items-center justify-center text-black font-bold text-xl uppercase tracking-tighter shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                P
              </div>
              <span className="font-bold text-xl tracking-wide text-white group-hover:text-[#d4af37] transition-colors">
                Plush<span className="font-light">MyDrive</span>
              </span>
            </Link>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <Link href="/sun-films" className="text-gray-300 hover:text-[#d4af37] px-3 py-2 text-sm font-medium transition-colors">Sun Films</Link>
              <Link href="/ppf" className="text-gray-300 hover:text-[#d4af37] px-3 py-2 text-sm font-medium transition-colors">PPF</Link>
              <Link href="/coatings" className="text-gray-300 hover:text-[#d4af37] px-3 py-2 text-sm font-medium transition-colors">Coatings</Link>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <button className="text-gray-300 hover:text-white transition-colors">
              <Search size={20} />
            </button>
            <button className="text-gray-300 hover:text-white transition-colors hidden sm:block">
              <User size={20} />
            </button>
            <button onClick={toggleCart} className="text-gray-300 hover:text-[#d4af37] transition-colors relative">
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#d4af37] text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {itemCount}
                </span>
              )}
            </button>
            <div className="hidden sm:flex">
              <Link href="#" className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 text-sm font-medium rounded-md transition-colors border border-white/10">
                Book Install
              </Link>
            </div>
            <button className="text-gray-300 hover:text-white md:hidden">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
