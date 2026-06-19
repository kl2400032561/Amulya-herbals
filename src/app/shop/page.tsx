"use client";

import { useState } from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import { Filter, ChevronDown } from "lucide-react";

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Herbal Oils", "Ayurvedic Powders", "Hair Care", "Wellness Essentials"];
  
  const allProducts = [
    {
      id: "coconut-oil",
      name: "Cold Pressed Coconut Oil",
      price: 18.99,
      rating: 4.8,
      category: "Herbal Oils",
      imageUrl: "https://images.unsplash.com/photo-1610423000676-1bba29cbf5fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "castor-oil",
      name: "Pure Castor Oil",
      price: 15.50,
      rating: 4.6,
      category: "Herbal Oils",
      imageUrl: "https://images.unsplash.com/photo-1571556106659-1e34551717db?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "olive-oil",
      name: "Extra Virgin Olive Oil",
      price: 24.00,
      rating: 4.9,
      category: "Herbal Oils",
      imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "almond-oil",
      name: "Sweet Almond Oil",
      price: 22.99,
      rating: 4.7,
      category: "Hair Care",
      imageUrl: "https://images.unsplash.com/photo-1608674515591-9e7f722aebcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "sandalwood-powder",
      name: "Organic Sandalwood Powder",
      price: 35.00,
      rating: 5.0,
      category: "Ayurvedic Powders",
      imageUrl: "https://images.unsplash.com/photo-1594913217430-c3dcf8c0fb28?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "neem-powder",
      name: "Pure Neem Powder",
      price: 12.99,
      rating: 4.5,
      category: "Ayurvedic Powders",
      imageUrl: "https://images.unsplash.com/photo-1596541223130-5d56441567bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "ashwagandha-powder",
      name: "Ashwagandha Root Powder",
      price: 19.99,
      rating: 4.9,
      category: "Wellness Essentials",
      imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "brahmi-oil",
      name: "Brahmi Hair Oil",
      price: 21.00,
      rating: 4.4,
      category: "Hair Care",
      imageUrl: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    }
  ];

  const filteredProducts = activeCategory === "All" 
    ? allProducts 
    : allProducts.filter(p => p.category === activeCategory);

  return (
    <div className="pt-24 pb-16 min-h-screen bg-[var(--color-ivory)]">
      {/* Header */}
      <div className="bg-[var(--color-primary)] py-16 text-center text-white mb-12">
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Shop Our Collection</h1>
        <p className="text-gray-300 max-w-2xl mx-auto px-4">
          Discover pure, potent, and ethically sourced Ayurvedic products to elevate your daily wellness routine.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar / Filters */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-28">
              <div className="flex items-center gap-2 mb-6 text-[var(--color-charcoal)] font-serif font-bold text-lg">
                <Filter className="w-5 h-5" />
                <h2>Filters</h2>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-700 uppercase tracking-wider text-xs">Categories</h3>
                <ul className="space-y-2">
                  {categories.map((category) => (
                    <li key={category}>
                      <button
                        onClick={() => setActiveCategory(category)}
                        className={`w-full text-left px-3 py-2 rounded-md transition-colors text-sm ${
                          activeCategory === category 
                            ? "bg-[var(--color-ivory)] text-[var(--color-primary)] font-medium" 
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600 font-medium text-sm">
                Showing {filteredProducts.length} products
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer bg-white px-4 py-2 rounded-md shadow-sm border border-gray-100">
                <span>Sort by: Featured</span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
