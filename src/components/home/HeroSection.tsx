"use client";

import { motion } from "framer-motion";
import { Button } from "../ui/Button";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 z-10" />
        <img
          src="https://images.unsplash.com/photo-1608280731043-c90a120059c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Ayurvedic herbs and oils"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-[var(--color-accent)] font-semibold tracking-wider uppercase text-sm mb-4 block">
              Premium Ayurvedic Wellness
            </span>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Ancient Ayurvedic Wisdom Crafted For Modern Living
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              Premium herbal oils, Ayurvedic powders, and wellness essentials sourced with care and prepared with tradition.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" className="text-lg px-8 py-4">
                Shop Collection
              </Button>
              <Button variant="outline" className="text-lg px-8 py-4 bg-white/10 hover:bg-white text-white border-white hover:text-[var(--color-primary)]">
                Explore Categories
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
