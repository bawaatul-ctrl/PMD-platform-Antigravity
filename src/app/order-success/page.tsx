import React from 'react';
import Link from 'next/link';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';

export default function OrderSuccessPage() {
  // Static placeholder ID
  const orderId = "PMD-" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-[#0a0a0a] px-4 pt-10">
      <div className="max-w-xl w-full bg-[#121212] p-8 md:p-12 rounded-3xl border border-[#333333] text-center shadow-2xl relative overflow-hidden">
        {/* Decorative flair */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#d4af37] to-[#f1c40f]" />
        
        <CheckCircle className="w-20 h-20 text-[#d4af37] mx-auto mb-6" strokeWidth={1.5} />
        
        <h1 className="text-3xl font-bold text-white mb-4">Order Confirmed!</h1>
        <p className="text-gray-400 mb-8 max-w-sm mx-auto">
          Thank you for trusting Plush My Drive. Your premium automotive protection journey begins here.
        </p>

        <div className="bg-[#1e1e1e] border border-[#333333] rounded-xl p-6 mb-8 text-left">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-500 text-sm font-medium uppercase tracking-wider">Order ID</span>
            <span className="text-white font-bold text-lg">{orderId}</span>
          </div>
          <div className="flex justify-between items-center pb-4 border-b border-[#333333]">
            <span className="text-gray-500 text-sm font-medium uppercase tracking-wider">Status</span>
            <span className="text-green-400 font-medium py-1 px-3 bg-green-500/10 rounded-full text-sm">Processing</span>
          </div>
          
          <div className="flex items-center gap-4 mt-6">
            <div className="w-12 h-12 bg-[#333333] rounded-full flex items-center justify-center">
              <Package className="text-[#d4af37]" size={20} />
            </div>
            <div>
              <p className="text-white font-medium">Preparing for dispatch</p>
              <p className="text-xs text-gray-500 mt-1">Updates will be sent to your email</p>
            </div>
          </div>
        </div>

        <Link href="/">
          <button className="w-full bg-[#333333] hover:bg-[#d4af37] text-white hover:text-black font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
            Continue Shopping
            <ArrowRight size={18} />
          </button>
        </Link>
      </div>
    </div>
  );
}
