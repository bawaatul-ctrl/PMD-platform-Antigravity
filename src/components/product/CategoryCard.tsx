import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Category } from '@/types';

export default function CategoryCard({ category }: { category: Category }) {
  // Select an image based on category for placeholder
  const bgs: Record<string, string> = {
    'sun-films': 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'ppf': 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'coatings': 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  };

  return (
    <Link href={`/${category.slug}`} className="block group">
      <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl border border-[#333333]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={bgs[category.slug] || '/placeholder.jpg'} 
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500 group-hover:scale-105"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 w-full p-6">
          <h2 className="text-3xl font-bold text-white mb-2 group-hover:text-[#d4af37] transition-colors">{category.name}</h2>
          <p className="text-[#c0c0c0] text-sm mb-4 line-clamp-2 max-w-sm">
            {category.description}
          </p>
          <div className="flex items-center text-[#d4af37] font-medium gap-2">
            Explore Collection <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
}
