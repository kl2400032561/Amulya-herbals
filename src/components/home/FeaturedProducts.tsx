"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "../ui/ProductCard";
import { supabase } from "@/lib/supabase";

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string;
}

export function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("id, name, price, image_url")
          .order("name", { ascending: true })
          .limit(6);
        
        if (error) throw error;
        
        if (data) {
          setProducts(data);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[var(--color-accent)] font-semibold tracking-wider uppercase text-sm mb-4 block">
              Bestsellers
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              Featured Products
            </h2>
            <div className="w-24 h-1 bg-[var(--color-secondary)] mx-auto rounded-full"></div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            // Skeleton Loading UI
            [...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-50 rounded-xl overflow-hidden shadow-sm h-96">
                <div className="bg-gray-200 aspect-square w-full"></div>
                <div className="p-5">
                  <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-5 bg-gray-200 rounded w-1/4"></div>
                </div>
              </div>
            ))
          ) : (
            products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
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
        </div>
      </div>
    </section>
  );
}

