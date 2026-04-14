import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { Product } from '@/types';

export default function ProductCard({ product }: { product: Product }) {
  const savings = product.mrpPrice ? product.mrpPrice - product.basePrice : 0;

  return (
    <div className="glass-panel rounded-xl overflow-hidden group hover:scale-[1.02] transition-transform duration-300 flex flex-col">
      <div className="relative h-48 w-full bg-carbon-light overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={product.imageUrl || '/placeholder.jpg'} 
          alt={product.name} 
          className="object-cover w-full h-full opacity-80 group-hover:opacity-100 transition-opacity"
        />
        {product.isVerified && (
          <div className="absolute top-3 left-3 bg-[#121212] px-2 py-1 rounded text-xs flex items-center gap-1 border border-[#333333]">
            <ShieldCheck size={14} className="text-[#d4af37]" />
            <span className="text-[#e5e5e5] font-medium">Verified</span>
          </div>
        )}
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{product.name}</h3>
        <p className="text-[#c0c0c0] text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="mt-auto">
          <div className="flex items-end gap-2 mb-4">
            <span className="text-2xl font-bold text-[#d4af37]">
              ₹{product.basePrice.toLocaleString('en-IN')}
            </span>
            {product.mrpPrice && (
              <span className="text-sm text-gray-500 line-through pb-1">
                ₹{product.mrpPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          
          {savings > 0 && (
            <div className="text-xs text-green-400 mb-4 bg-green-500/10 inline-block px-2 py-1 rounded">
              Save ₹{savings.toLocaleString('en-IN')}
            </div>
          )}
          
          <Link href={`/product/${product.slug}`} className="w-full">
            <button className="w-full bg-[#333333] hover:bg-[#d4af37] text-white hover:text-black py-2 rounded-lg transition-colors font-medium flex items-center justify-center gap-2">
              View Specifics
              <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
