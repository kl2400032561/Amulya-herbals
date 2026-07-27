"use client";

import { useState, useEffect } from "react";
import { Search, X, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string;
  description: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("products")
          .select("id, name, price, image_url, description")
          .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
          .order("name", { ascending: true })
          .limit(8);

        if (error) throw error;
        setResults(data || []);
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        />

        {/* Modal content */}
        <div className="flex min-h-full items-start justify-center p-4 pt-16 sm:pt-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-gray-100"
          >
            {/* Input Bar */}
            <div className="flex items-center px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <Search className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search herbal oils, shampoos, skin care..."
                autoFocus
                className="w-full bg-transparent text-gray-900 placeholder-gray-400 outline-none text-lg font-medium"
              />
              {loading ? (
                <Loader2 className="w-5 h-5 text-gray-400 animate-spin ml-2 shrink-0" />
              ) : query ? (
                <button
                  onClick={() => setQuery("")}
                  className="p-1 hover:bg-gray-200 rounded-full text-gray-400 hover:text-gray-600 transition-colors ml-2"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}
              <button
                onClick={onClose}
                className="ml-4 px-3 py-1.5 text-xs font-semibold text-gray-500 hover:text-gray-800 bg-gray-200/60 hover:bg-gray-200 rounded-md transition-colors shrink-0"
              >
                ESC
              </button>
            </div>

            {/* Results Area */}
            <div className="max-h-[60vh] overflow-y-auto p-6">
              {!query.trim() ? (
                <div className="text-center py-8 text-gray-400">
                  <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Type a product name, category, or benefit to search.</p>
                </div>
              ) : loading ? (
                <div className="py-12 text-center text-gray-400">
                  <p className="text-sm">Searching inventory...</p>
                </div>
              ) : results.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p className="text-base font-medium">No products found for "{query}"</p>
                  <p className="text-xs text-gray-400 mt-1">Try searching for "hair", "oil", "face", or "powder"</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Found {results.length} product{results.length > 1 ? "s" : ""}
                  </p>
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/shop`}
                      onClick={onClose}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group border border-transparent hover:border-gray-100"
                    >
                      <div className="w-14 h-14 relative rounded-lg overflow-hidden bg-gray-100 shrink-0">
                        <Image
                          src={product.image_url || "/images/products/placeholder.jpg"}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="flex-grow min-w-0">
                        <h4 className="font-semibold text-gray-900 truncate group-hover:text-[var(--color-primary)] transition-colors">
                          {product.name}
                        </h4>
                        <p className="text-xs text-gray-500 line-clamp-1">{product.description}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-bold text-[var(--color-primary)]">
                          Rs. {product.price.toFixed(2)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            {query.trim() && results.length > 0 && (
              <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 text-center">
                <Link
                  href="/shop"
                  onClick={onClose}
                  className="text-xs font-medium text-[var(--color-primary)] hover:underline"
                >
                  View all products in Shop →
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
