import React from 'react';
import { mockCategories, getProductsByCategorySlug } from '@/lib/mockData';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/product/ProductCard';

// This would usually be generated statically for production
export function generateStaticParams() {
  return mockCategories.map((c) => ({
    categorySlug: c.slug,
  }));
}

export default async function CategoryPage({ params }: { params: Promise<{ categorySlug: string }> }) {
  const resolvedParams = await params;
  const categorySlug = resolvedParams.categorySlug;
  const category = mockCategories.find((c) => c.slug === categorySlug);
  
  if (!category) {
    notFound();
  }

  const products = getProductsByCategorySlug(categorySlug);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Header */}
        <div className="mb-12 border-b border-[#333333] pb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{category.name}</h1>
          <p className="text-xl text-gray-400 max-w-3xl">{category.description}</p>
        </div>
        
        {/* Toolbar (Filters / Sort placeholder) */}
        <div className="flex justify-between items-center mb-8 bg-[#121212] p-4 rounded-xl border border-[#333333]">
          <div className="text-gray-400">
            Showing <span className="text-white font-medium">{products.length}</span> products
          </div>
          <div className="flex gap-4">
            <select className="bg-[#1e1e1e] border border-[#333333] text-white text-sm rounded-lg focus:ring-[#d4af37] focus:border-[#d4af37] block p-2.5">
              <option>Sort by Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {products.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-500">
              No products found in this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
