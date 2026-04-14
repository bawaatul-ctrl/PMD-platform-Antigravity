import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[#333333] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="font-bold text-2xl tracking-wide text-white">
                Plush<span className="font-light text-[#d4af37]">MyDrive</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm mb-6">
              Premium automotive enhancements engineered for protection, built for aesthetics.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wider uppercase text-sm">Products</h3>
            <ul className="space-y-3">
              <li><Link href="/sun-films" className="text-gray-400 hover:text-[#d4af37] text-sm transition-colors">Sun Films</Link></li>
              <li><Link href="/ppf" className="text-gray-400 hover:text-[#d4af37] text-sm transition-colors">Paint Protection Films</Link></li>
              <li><Link href="/coatings" className="text-gray-400 hover:text-[#d4af37] text-sm transition-colors">Ceramic Coatings</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wider uppercase text-sm">Company</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-gray-400 hover:text-[#d4af37] text-sm transition-colors">About Us</Link></li>
              <li><Link href="/education" className="text-gray-400 hover:text-[#d4af37] text-sm transition-colors">Learn & Compare</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-[#d4af37] text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wider uppercase text-sm">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="/privacy" className="text-gray-400 hover:text-[#d4af37] text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-gray-400 hover:text-[#d4af37] text-sm transition-colors">Terms of Service</Link></li>
              <li><Link href="/returns" className="text-gray-400 hover:text-[#d4af37] text-sm transition-colors">Return Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[#333333] pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Plush My Drive. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {/* Social Icons Placeholder */}
            <span className="text-gray-500 hover:text-white cursor-pointer transition-colors">Instagram</span>
            <span className="text-gray-500 hover:text-white cursor-pointer transition-colors">YouTube</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
