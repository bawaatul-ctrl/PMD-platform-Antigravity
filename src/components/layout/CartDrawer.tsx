"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

export default function CartDrawer() {
  const { isCartOpen, toggleCart, items, removeItem, updateQuantity, getCartTotal, getCartSavings } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const total = getCartTotal();
  const savings = getCartSavings();

  return (
    <>
      {/* Backdrop */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
          onClick={toggleCart}
        />
      )}

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-[#0a0a0a] shadow-2xl z-50 transform transition-transform duration-300 ease-in-out border-l border-[#333333] flex flex-col ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-[#333333] flex justify-between items-center bg-[#121212]">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <ShoppingBag className="text-[#d4af37]" />
            Your Cart
          </h2>
          <button 
            onClick={toggleCart}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <ShoppingBag size={64} className="text-[#333333]" />
              <p className="text-gray-400">Your cart is empty</p>
              <button 
                onClick={toggleCart}
                className="mt-4 bg-[#333333] hover:bg-white text-white hover:text-black px-6 py-2 rounded-lg transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 border-b border-[#222222] pb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={item.product.imageUrl || '/placeholder.jpg'} 
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-md border border-[#333333]"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-medium line-clamp-1">{item.product.name}</h3>
                    <p className="text-gray-400 text-sm mb-2">{item.variant.name}</p>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3 bg-[#1e1e1e] rounded-md px-2 py-1 border border-[#333333]">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="text-gray-400 hover:text-white"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm text-white w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="text-gray-400 hover:text-white"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-bold">₹{(item.variant.price * item.quantity).toLocaleString('en-IN')}</div>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="text-gray-500 hover:text-red-500 transition-colors h-fit p-1"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[#333333] bg-[#121212]">
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-400 text-sm">
                <span>Subtotal</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-green-400 text-sm font-medium">
                  <span>PMD Savings</span>
                  <span>- ₹{savings.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-white font-bold text-lg pt-3 border-t border-[#333333]">
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <Link href="/checkout" onClick={toggleCart} className="w-full">
              <button className="w-full bg-gradient-to-r from-[#d4af37] to-[#f1c40f] hover:from-[#c29e30] hover:to-[#dfab00] text-black font-bold py-4 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(212,175,55,0.39)]">
                Secure Checkout
              </button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
