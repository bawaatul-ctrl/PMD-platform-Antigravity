import React from 'react';
import { ArrowRight, Shield, Award, Droplets } from 'lucide-react';
import { mockCategories } from '@/lib/mockData';
import CategoryCard from '@/components/product/CategoryCard';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Premium Automotive Finish" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-block px-3 py-1 mb-6 border border-[#d4af37]/30 rounded-full bg-black/50 backdrop-blur-md">
            <span className="text-[#d4af37] text-sm font-medium tracking-wider uppercase">Uncompromising Protection</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
            Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f1c40f]">Drive</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover the pinnacle of automotive surface protection. From advanced nano-ceramic sun films to self-healing PPF, we protect what you love.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#categories">
              <button className="bg-gradient-to-r from-[#d4af37] to-[#f1c40f] hover:from-[#c29e30] hover:to-[#dfab00] text-black font-bold px-8 py-4 rounded-full transition-all shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2">
                Explore Products <ArrowRight size={20} />
              </button>
            </Link>
            <Link href="/education">
              <button className="bg-transparent border border-white/20 hover:border-[#d4af37] hover:bg-white/5 text-white font-medium px-8 py-4 rounded-full transition-all flex items-center justify-center">
                Learn The Science
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-[#0a0a0a] border-y border-[#333333] py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center gap-8 md:gap-0 opacity-80">
          <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
            <Shield size={24} className="text-[#d4af37]" />
            <span className="text-gray-300 font-medium">10-Year Warranty</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-[#333333]" />
          <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
            <Award size={24} className="text-[#d4af37]" />
            <span className="text-gray-300 font-medium">Certified Installers</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-[#333333]" />
          <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
            <Droplets size={24} className="text-[#d4af37]" />
            <span className="text-gray-300 font-medium">Self-Healing Tech</span>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories" className="py-24 bg-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Core <span className="text-[#d4af37]">Solutions</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Engineered for the discerning enthusiast. Choose your line of defense.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Education CTA Overlay */}
      <section className="py-24 bg-carbon-light relative overflow-hidden">
        <div className="absolute inset-0 bg-[#d4af37]/5 z-0" />
        <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
          <Shield className="w-16 h-16 text-[#d4af37] mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl font-bold text-white mb-6">Not Sure What You Need?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
            The automotive protection industry is full of buzzwords. We break down the exact differences between TPU and TPH, Ceramic vs Graphene, and Nano-Ceramic tints so you can make an educated choice.
          </p>
          <button className="bg-white hover:bg-gray-200 text-black font-bold px-8 py-4 rounded-full transition-colors inline-block mx-auto">
            Read The Buyer's Guide
          </button>
        </div>
      </section>
    </div>
  );
}
