import Link from "next/link";
import { Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <Leaf className="w-8 h-8 text-[var(--color-accent)]" />
              <span className="font-serif text-2xl font-bold">
                Amulya Herbals
              </span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Ancient Ayurvedic Wisdom Crafted For Modern Living. Premium herbal oils, Ayurvedic powders, and wellness essentials sourced with care.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-[var(--color-accent)] transition-colors font-medium">
                Facebook
              </a>
              <span className="text-gray-500">|</span>
              <a href="#" className="text-gray-300 hover:text-[var(--color-accent)] transition-colors font-medium">
                Twitter
              </a>
              <span className="text-gray-500">|</span>
              <a href="#" className="text-gray-300 hover:text-[var(--color-accent)] transition-colors font-medium">
                Instagram
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-[var(--color-accent)]">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/shop" className="hover:text-white transition-colors">Shop</Link></li>
              <li><Link href="/catalog" className="hover:text-white transition-colors">Product Catalog</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-[var(--color-accent)]">Categories</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li><Link href="/shop?category=oils" className="hover:text-white transition-colors">Herbal Oils</Link></li>
              <li><Link href="/shop?category=powders" className="hover:text-white transition-colors">Ayurvedic Powders</Link></li>
              <li><Link href="/shop?category=wellness" className="hover:text-white transition-colors">Wellness Essentials</Link></li>
              <li><Link href="/shop?category=daily" className="hover:text-white transition-colors">Daily Needs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-[var(--color-accent)]">Policies</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link href="/returns" className="hover:text-white transition-colors">Return Policy</Link></li>
            </ul>
          </div>
          
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Amulya Herbals. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 text-gray-400 text-sm">
            Designed for Investor Presentation
          </div>
        </div>
      </div>
    </footer>
  );
}
