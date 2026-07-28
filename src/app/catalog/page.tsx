"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { 
  Sparkles, 
  Printer, 
  ShoppingCart, 
  Check, 
  Filter, 
  Star, 
  Leaf, 
  ShieldCheck, 
  BookOpen, 
  ArrowRight,
  Heart
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useCartStore } from "@/store/cartStore";

interface Product {
  id: string;
  category_id: string;
  name: string;
  price: number;
  image_url: string;
  description: string;
  categories?: {
    name: string;
  };
}

interface Category {
  id: string;
  name: string;
}

export default function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<string>("All");
  const [loading, setLoading] = useState(true);
  const [addedItems, setAddedItems] = useState<{ [key: string]: boolean }>({});
  const { addItem, openDrawer } = useCartStore();

  useEffect(() => {
    async function fetchCatalogData() {
      try {
        setLoading(true);
        // Fetch Categories
        const { data: catData } = await supabase
          .from("categories")
          .select("id, name");
        if (catData) setCategories(catData);

        // Fetch Products with category names
        const { data: prodData, error } = await supabase
          .from("products")
          .select(`
            id, category_id, name, price, image_url, description,
            categories ( name )
          `)
          .order("name", { ascending: true });

        if (error) throw error;
        if (prodData) {
          setProducts(prodData as unknown as Product[]);
        }
      } catch (err) {
        console.error("Error fetching catalog data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchCatalogData();
  }, []);

  const filteredProducts = activeCategoryId === "All"
    ? products
    : products.filter(p => p.category_id === activeCategoryId);

  const handleQuickAdd = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.image_url || "/images/products/placeholder.jpg",
      quantity: 1,
    });

    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  const handlePrintCatalog = () => {
    window.print();
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[var(--color-ivory)] print:pt-0 print:pb-0 print:bg-white">
      
      {/* Catalog Hero Banner */}
      <section className="bg-gradient-to-r from-[var(--color-primary)] via-[#22441f] to-[var(--color-primary)] text-white py-16 px-4 sm:px-6 lg:px-8 mb-12 shadow-md print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)] mb-4 border border-white/10"
            >
              <BookOpen className="w-4 h-4" /> Official 2026 Collection
            </motion.div>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
              Amulya Herbals Product Catalog
            </h1>
            <p className="text-gray-200 text-base sm:text-lg leading-relaxed">
              Explore our complete collection of 100% pure Ayurvedic formulations, herbal hair oils, skincare treatments, and wellness powders. Sourced ethically for modern holistic living.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <button
              onClick={handlePrintCatalog}
              className="flex items-center gap-2 bg-[var(--color-accent)] hover:bg-amber-400 text-gray-900 font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <Printer className="w-5 h-5" />
              <span>Print / Save Catalog</span>
            </button>
            <button
              onClick={openDrawer}
              className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold px-6 py-3.5 rounded-xl border border-white/20 transition-all backdrop-blur-md"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>View Cart</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Catalog Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Navigation Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-6 border-b border-gray-200/80 print:hidden">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveCategoryId("All")}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                activeCategoryId === "All"
                  ? "bg-[var(--color-primary)] text-white shadow-md scale-105"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              All Products ({products.length})
            </button>

            {categories.map((category) => {
              const count = products.filter(p => p.category_id === category.id).length;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategoryId(category.id)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                    activeCategoryId === category.id
                      ? "bg-[var(--color-primary)] text-white shadow-md scale-105"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  {category.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="text-xs text-gray-500 font-medium self-end sm:self-center">
            Showing {filteredProducts.length} items • Alphabetical (A-Z)
          </div>
        </div>

        {/* Print Only Header */}
        <div className="hidden print:block text-center py-6 border-b border-gray-300 mb-8">
          <h1 className="text-3xl font-bold font-serif text-[var(--color-primary)]">Amulya Herbals Product Catalog</h1>
          <p className="text-sm text-gray-600">Pure Ayurvedic Wellness • www.amulyaherbals.com</p>
        </div>

        {/* Catalog Grid Showcase */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse h-96">
                <div className="bg-gray-200 h-52 rounded-xl mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-10 bg-gray-200 rounded w-full"></div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-gray-100 max-w-lg mx-auto">
            <Leaf className="w-12 h-12 text-[var(--color-accent)] mx-auto mb-4 opacity-50" />
            <h3 className="font-serif text-2xl font-bold text-gray-800 mb-2">No Products in this Category</h3>
            <p className="text-gray-500 text-sm mb-6">Explore all items in our master catalog.</p>
            <button
              onClick={() => setActiveCategoryId("All")}
              className="bg-[var(--color-primary)] text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-opacity-95"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col justify-between group print:border-gray-300 print:shadow-none"
                >
                  {/* Card Header & Image */}
                  <div>
                    <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
                      <Image
                        src={product.image_url || "/images/products/placeholder.jpg"}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-[var(--color-primary)] border border-gray-200/50 shadow-sm">
                        {product.categories?.name || "Ayurvedic"}
                      </div>
                      <div className="absolute top-3 right-3 bg-green-50/90 text-green-800 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
                        100% Organic
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                          <Star className="w-4 h-4 fill-amber-400" />
                          <span>5.0</span>
                          <span className="text-gray-400 font-normal ml-1">(48 reviews)</span>
                        </div>
                        <span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded">In Stock</span>
                      </div>

                      <h3 className="font-serif text-2xl font-bold text-[var(--color-charcoal)] group-hover:text-[var(--color-primary)] transition-colors mb-2">
                        {product.name}
                      </h3>

                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                        {product.description || "Authentic Ayurvedic formulation crafted with natural botanical extracts for therapeutic health and wellness benefits."}
                      </p>

                      {/* Ingredients & Benefits Badge */}
                      <div className="bg-[var(--color-ivory)] p-3.5 rounded-xl border border-amber-100/60 mb-4 text-xs space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[var(--color-primary)] font-bold">
                          <Leaf className="w-3.5 h-3.5" />
                          <span>Key Benefits & Features:</span>
                        </div>
                        <p className="text-gray-600 font-medium">
                          • Chemical-Free • Pure Cold-Pressed • Traditional Recipe
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Price & Quick Action */}
                  <div className="px-6 pb-6 pt-2 border-t border-gray-100 flex items-center justify-between gap-4 mt-auto">
                    <div>
                      <span className="text-xs text-gray-400 block font-medium uppercase">Price</span>
                      <span className="text-2xl font-bold text-[var(--color-primary)]">
                        Rs. {product.price.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 print:hidden">
                      <Link
                        href={`/product/${product.id}`}
                        className="p-3 text-gray-500 hover:text-[var(--color-primary)] hover:bg-gray-100 rounded-xl transition-colors"
                        title="View Details"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </Link>

                      <button
                        onClick={() => handleQuickAdd(product)}
                        className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-md active:scale-95 ${
                          addedItems[product.id]
                            ? "bg-green-600 text-white"
                            : "bg-[var(--color-primary)] text-white hover:bg-opacity-90"
                        }`}
                      >
                        {addedItems[product.id] ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-4 h-4" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Bottom Catalog Features */}
        <section className="mt-20 bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm print:hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-3 p-4">
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mx-auto text-[var(--color-primary)]">
                <Leaf className="w-7 h-7" />
              </div>
              <h4 className="font-serif text-xl font-bold text-gray-900">100% Pure & Authentic</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Hand-picked herbs processed according to classical Ayurvedic scriptures.
              </p>
            </div>

            <div className="space-y-3 p-4 border-y md:border-y-0 md:border-x border-gray-100">
              <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto text-amber-600">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h4 className="font-serif text-xl font-bold text-gray-900">Quality Certified</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Rigorous quality control and zero harmful chemicals, parabens, or sulfates.
              </p>
            </div>

            <div className="space-y-3 p-4">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto text-emerald-600">
                <Sparkles className="w-7 h-7" />
              </div>
              <h4 className="font-serif text-xl font-bold text-gray-900">Direct From Source</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Ethically harvested herbs supporting sustainable farming & fair trade.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
