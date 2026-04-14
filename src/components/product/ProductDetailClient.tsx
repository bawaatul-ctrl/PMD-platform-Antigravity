"use client";

import React, { useState } from 'react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { ShieldCheck, Info, Check, Plus, Minus, ShoppingCart } from 'lucide-react';

export default function ProductDetailClient({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();

  const isVerified = product.isVerified;
  const savings = product.mrpPrice ? product.mrpPrice - selectedVariant.price : 0;

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-12">
      {/* Product Image Section */}
      <div className="w-full lg:w-1/2">
        <div className="relative aspect-square rounded-2xl overflow-hidden glass-panel border border-[#333333]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={product.imageUrl || '/placeholder.jpg'} 
            alt={product.name}
            className="object-cover w-full h-full"
          />
          {isVerified && (
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg flex items-center gap-2 border border-[#333333]">
              <ShieldCheck size={18} className="text-[#d4af37]" />
              <span className="text-white font-medium text-sm">PMD Verified Authentic</span>
            </div>
          )}
        </div>
        
        {product.sourceTransparency && (
          <div className="mt-6 flex items-start gap-3 p-4 bg-[#121212] rounded-xl border border-[#333333]">
            <Info className="text-gray-400 mt-0.5" size={20} />
            <div>
              <h4 className="text-sm font-semibold text-white mb-1">Source Transparency</h4>
              <p className="text-sm text-gray-400">{product.sourceTransparency}</p>
            </div>
          </div>
        )}
      </div>

      {/* Product Info & Commerce Section */}
      <div className="w-full lg:w-1/2 flex flex-col">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{product.name}</h1>
        
        {/* Ratings Placeholder */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex text-[#d4af37]">
            {'★'.repeat(Math.round(product.ratings))}
            {'☆'.repeat(5 - Math.round(product.ratings))}
          </div>
          <span className="text-gray-400 text-sm">{product.ratings} ({product.reviewsCount} reviews)</span>
        </div>
        
        <p className="text-lg text-gray-300 mb-8 leading-relaxed">
          {product.description}
        </p>

        {/* Variant Selection */}
        <div className="mb-8">
          <h3 className="text-sm font-medium uppercase tracking-wider text-gray-400 mb-4">Select Option</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariant(v)}
                className={`relative px-4 py-3 rounded-xl border text-left transition-all ${
                  selectedVariant.id === v.id 
                    ? 'border-[#d4af37] bg-[#d4af37]/10' 
                    : 'border-[#333333] hover:border-gray-500 bg-[#121212]'
                }`}
              >
                {selectedVariant.id === v.id && (
                  <Check size={16} className="absolute top-3 right-3 text-[#d4af37]" />
                )}
                <div className={`font-medium ${selectedVariant.id === v.id ? 'text-white' : 'text-gray-300'}`}>
                  {v.name}
                </div>
                <div className={`text-sm mt-1 ${selectedVariant.id === v.id ? 'text-[#d4af37]' : 'text-gray-500'}`}>
                  ₹{v.price.toLocaleString('en-IN')}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Pricing & Add to Cart */}
        <div className="mt-auto p-6 bg-[#121212] rounded-2xl border border-[#333333]">
          <div className="flex items-end gap-3 mb-2">
            <span className="text-4xl font-bold text-white">
              ₹{selectedVariant.price.toLocaleString('en-IN')}
            </span>
            {product.mrpPrice && (
              <span className="text-lg text-gray-500 line-through pb-1">
                ₹{product.mrpPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          
          {savings > 0 && (
            <div className="text-sm text-green-400 mb-6 font-medium">
              You save ₹{savings.toLocaleString('en-IN')} choosing PMD
            </div>
          )}

          <div className="flex gap-4">
            {/* Quantity Selector */}
            <div className="flex items-center gap-4 bg-[#0a0a0a] rounded-xl px-4 border border-[#333333]">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-gray-400 hover:text-white transition-colors py-4"
              >
                <Minus size={18} />
              </button>
              <span className="w-6 text-center text-white font-medium">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="text-gray-400 hover:text-white transition-colors py-4"
              >
                <Plus size={18} />
              </button>
            </div>
            
            {/* CTA */}
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-gradient-to-r from-[#d4af37] to-[#f1c40f] hover:from-[#c29e30] hover:to-[#dfab00] text-black font-bold rounded-xl transition-all shadow-[0_4px_14px_0_rgba(212,175,55,0.39)] flex items-center justify-center gap-2"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
