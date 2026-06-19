"use client";

import { motion } from "framer-motion";
import { CategoryCard } from "../ui/CategoryCard";

export function FeaturedCategories() {
  const categories = [
    {
      title: "Herbal Oils",
      count: 24,
      imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      href: "/shop?category=herbal-oils",
    },
    {
      title: "Hair Care",
      count: 18,
      imageUrl: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      href: "/shop?category=hair-care",
    },
    {
      title: "Ayurvedic Powders",
      count: 15,
      imageUrl: "https://images.unsplash.com/photo-1616400619175-5beda3a17896?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      href: "/shop?category=powders",
    },
    {
      title: "Wellness Essentials",
      count: 32,
      imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      href: "/shop?category=wellness",
    },
    {
      title: "Daily Needs",
      count: 45,
      imageUrl: "https://images.unsplash.com/photo-1506459225024-1428097a7e18?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      href: "/shop?category=daily",
    },
  ];

  return (
    <section id="categories" className="py-24 bg-[var(--color-ivory)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              Shop by Category
            </h2>
            <p className="text-gray-600 max-w-2xl">
              Explore our wide range of authentic Ayurvedic products tailored for your specific wellness needs.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={index === 0 || index === 1 ? "lg:col-span-2" : "lg:col-span-1"}
            >
              <CategoryCard {...category} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
