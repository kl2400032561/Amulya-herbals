"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import { Filter, ChevronDown, Search } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";

interface Product {
  id: string;
  category_id: string;
  name: string;
  price: number;
  image_url: string;
  description?: string;
}

interface Category {
  id: string;
  name: string;
}

export default function ShopPage() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        // Fetch Categories
        const { data: catData, error: catError } = await supabase
          .from("categories")
          .select("id, name");
        
        if (catError) throw catError;
        if (catData) setCategories(catData);

        // Fetch Products
        const { data: prodData, error: prodError } = await supabase
          .from("products")
          .select("id, category_id, name, price, image_url, description")
          .order("name", { ascending: true });
        
        if (prodError) throw prodError;
        if (prodData) setAllProducts(prodData);
        
      } catch (error) {
        console.error("Error fetching shop data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const filteredProducts = allProducts.filter(p => {
    const matchesCategory = activeCategoryId === "All" || p.category_id === activeCategoryId;
    const matchesSearch = !searchQuery.trim() || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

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
                  <li>
                    <button
                      onClick={() => setActiveCategoryId("All")}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors text-sm ${
                        activeCategoryId === "All" 
                          ? "bg-[var(--color-ivory)] text-[var(--color-primary)] font-medium" 
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      All Products
                    </button>
                  </li>
                  {loading ? (
                    // Category Loading Skeleton
                    [...Array(3)].map((_, i) => (
                      <li key={i}>
                        <div className="h-8 bg-gray-100 rounded-md animate-pulse mb-1"></div>
                      </li>
                    ))
                  ) : (
                    categories.map((category) => (
                      <li key={category.id}>
                        <button
                          onClick={() => setActiveCategoryId(category.id)}
                          className={`w-full text-left px-3 py-2 rounded-md transition-colors text-sm ${
                            activeCategoryId === category.id 
                              ? "bg-[var(--color-ivory)] text-[var(--color-primary)] font-medium" 
                              : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          {category.name}
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-grow">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <p className="text-gray-600 font-medium text-sm">
                Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
              </p>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-grow sm:flex-grow-0 sm:w-64">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full bg-white pl-9 pr-4 py-2 rounded-md shadow-sm border border-gray-100 text-sm outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all"
                  />
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer bg-white px-4 py-2 rounded-md shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors">
                  <span>Sort A-Z</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {loading ? (
                // Product Loading Skeleton
                [...Array(6)].map((_, i) => (
                  <div key={i} className="animate-pulse bg-white rounded-xl overflow-hidden shadow-sm h-96 border border-gray-100">
                    <div className="bg-gray-200 aspect-square w-full"></div>
                    <div className="p-5">
                      <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
                      <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-5 bg-gray-200 rounded w-1/4"></div>
                    </div>
                  </div>
                ))
              ) : (
                filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <ProductCard 
                      id={product.id}
                      name={product.name}
                      price={product.price}
                      rating={5.0}
                      imageUrl={product.image_url || "/images/products/placeholder.jpg"}
                    />
                  </motion.div>
                ))
              )}
              
              {!loading && filteredProducts.length === 0 && (
                <div className="col-span-full py-12 text-center">
                  <p className="text-gray-500 text-lg">No products found in this category.</p>
                  <button 
                    onClick={() => setActiveCategoryId("All")}
                    className="mt-4 text-[var(--color-primary)] font-medium hover:underline"
                  >
                    View all products
                  </button>
                </div>
              )}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
