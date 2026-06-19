"use client";

import { motion } from "framer-motion";
import { ProductCard } from "../ui/ProductCard";

export function FeaturedProducts() {
  const products = [
    {
      id: "coconut-oil",
      name: "Cold Pressed Coconut Oil",
      price: 18.99,
      rating: 4.8,
      imageUrl: "https://images.unsplash.com/photo-1610423000676-1bba29cbf5fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "castor-oil",
      name: "Pure Castor Oil",
      price: 15.50,
      rating: 4.6,
      imageUrl: "https://images.unsplash.com/photo-1571556106659-1e34551717db?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "olive-oil",
      name: "Extra Virgin Olive Oil",
      price: 24.00,
      rating: 4.9,
      imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "almond-oil",
      name: "Sweet Almond Oil",
      price: 22.99,
      rating: 4.7,
      imageUrl: "https://images.unsplash.com/photo-1608674515591-9e7f722aebcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "sandalwood-powder",
      name: "Organic Sandalwood Powder",
      price: 35.00,
      rating: 5.0,
      imageUrl: "https://images.unsplash.com/photo-1594913217430-c3dcf8c0fb28?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "neem-powder",
      name: "Pure Neem Powder",
      price: 12.99,
      rating: 4.5,
      imageUrl: "https://images.unsplash.com/photo-1596541223130-5d56441567bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
  ];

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
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
