"use client";

import React, { useEffect, useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';
import { CreditCard, MapPin, Lock, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { items, getCartTotal, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const total = getCartTotal();

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#0a0a0a] text-center px-4">
        <h1 className="text-3xl font-bold text-white mb-4">Your cart is empty</h1>
        <p className="text-gray-400 mb-8">Add items to your cart to proceed with checkout.</p>
        <Link href="/">
          <button className="bg-[#333333] hover:bg-white text-white hover:text-black px-6 py-3 rounded-lg transition-colors font-medium">
            Browse Products
          </button>
        </Link>
      </div>
    );
  }

  const handleSimulatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    router.push('/order-success');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white">Secure Checkout</h1>
          <p className="text-gray-400 mt-2 flex items-center gap-2">
            <Lock size={16} className="text-green-500" />
            Your payment and information are securely encrypted.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Checkout Form */}
          <div className="w-full lg:w-2/3">
            <form onSubmit={handleSimulatePayment} className="space-y-8">
              {/* Shipping Address */}
              <div className="bg-[#121212] p-8 rounded-2xl border border-[#333333]">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <MapPin className="text-[#d4af37]" />
                  Shipping Address
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                    <input required type="text" className="w-full bg-[#1e1e1e] border border-[#333333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4af37]" placeholder="John Doe" />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                    <input required type="email" className="w-full bg-[#1e1e1e] border border-[#333333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4af37]" placeholder="john@example.com" />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Address Line 1</label>
                    <input required type="text" className="w-full bg-[#1e1e1e] border border-[#333333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4af37]" placeholder="123 Main St" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">City</label>
                    <input required type="text" className="w-full bg-[#1e1e1e] border border-[#333333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4af37]" placeholder="Mumbai" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Postal Code</label>
                    <input required type="text" className="w-full bg-[#1e1e1e] border border-[#333333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4af37]" placeholder="400001" />
                  </div>
                </div>
              </div>

              {/* Payment Info Placehodler */}
              <div className="bg-[#121212] p-8 rounded-2xl border border-[#333333]">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <CreditCard className="text-[#d4af37]" />
                  Payment Integration Placeholder
                </h2>
                <div className="p-6 bg-[#1e1e1e] border border-[#d4af37]/30 rounded-xl">
                  <p className="text-gray-400 text-sm mb-4">
                    In a production environment, this area will integrate with Razorpay or Stripe to handle secure card, UPI, and net banking interactions.
                  </p>
                  <button type="submit" className="w-full relative group overflow-hidden bg-gradient-to-r from-[#d4af37] to-[#f1c40f] hover:from-[#c29e30] hover:to-[#dfab00] text-black font-bold py-4 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(212,175,55,0.39)] flex justify-center items-center gap-2">
                    <span>Pay ₹{total.toLocaleString('en-IN')} Now</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-24 bg-[#121212] p-8 rounded-2xl border border-[#333333]">
              <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between items-start">
                    <div className="flex-1 pr-4">
                      <p className="text-white text-sm font-medium line-clamp-1">{item.product.name}</p>
                      <p className="text-gray-500 text-xs mt-1">Qty: {item.quantity} × {item.variant.name}</p>
                    </div>
                    <div className="text-white text-sm font-medium">
                      ₹{(item.variant.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-[#333333] pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-gray-400 text-sm">
                  <span>Subtotal</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-400 text-sm">
                  <span>Shipping</span>
                  <span className="text-green-500">Free</span>
                </div>
              </div>

              <div className="border-t border-[#333333] pt-4 flex justify-between items-center text-white">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-2xl text-[#d4af37]">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
