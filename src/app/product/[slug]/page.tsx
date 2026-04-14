import React from 'react';
import { getProductBySlug, mockProducts } from '@/lib/mockData';
import { notFound } from 'next/navigation';
import ProductDetailClient from '@/components/product/ProductDetailClient';
import { BookOpen } from 'lucide-react';

export function generateStaticParams() {
  return mockProducts.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Commerce Section */}
        <ProductDetailClient product={product} />
        
        {/* Education Section */}
        {(product.educationTitle || product.educationContent) && (
          <div className="mt-24 border-t border-[#333333] pt-16">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#1e1e1e] border border-[#333333] mb-6 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                <BookOpen className="text-[#d4af37]" size={24} />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">{product.educationTitle}</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-[#d4af37] to-[#f1c40f] mx-auto rounded-full mb-8" />
              <p className="text-xl text-gray-400 leading-relaxed">
                {product.educationContent}
              </p>
            </div>
            
            {/* Extended mock content for visual fidelity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="glass-panel p-8 rounded-2xl border border-[#333333]">
                <h3 className="text-xl font-bold text-white mb-3">Durability Metrics</h3>
                <ul className="space-y-4 text-gray-400">
                  <li className="flex justify-between border-b border-[#222222] pb-2">
                    <span>Expected Lifespan</span>
                    <span className="text-white font-medium">Up to 10 Years</span>
                  </li>
                  <li className="flex justify-between border-b border-[#222222] pb-2">
                    <span>Chemical Resistance</span>
                    <span className="text-white font-medium">Professional Grade</span>
                  </li>
                  <li className="flex justify-between border-b border-[#222222] pb-2">
                    <span>Hydrophobicity</span>
                    <span className="text-white font-medium">Extreme (110°+ Contact Angle)</span>
                  </li>
                </ul>
              </div>
              <div className="glass-panel p-8 rounded-2xl border border-[#333333]">
                 <h3 className="text-xl font-bold text-white mb-3">Installation Process</h3>
                 <p className="text-gray-400 leading-relaxed">
                   This product requires meticulous preparation. Our certified network follows a strict 
                   decontamination and paint correction protocol before application, ensuring maximum 
                   bond strength and flawless optical clarity.
                 </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
