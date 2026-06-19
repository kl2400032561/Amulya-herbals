"use client";

import { motion } from "framer-motion";
import { Button } from "../ui/Button";

export function BrandStory() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-col-reverse lg:flex-row-reverse">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <span className="text-[var(--color-secondary)] font-semibold tracking-wider uppercase text-sm mb-4 block">
              Our Heritage
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-[var(--color-charcoal)] mb-6 leading-tight">
              Preserving Traditions, Empowering Lives.
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Amulya Herbals was born out of a deep-rooted passion for Ayurveda and a desire to make its miraculous benefits accessible to the modern world. Our journey began decades ago in the lush green valleys of Kerala, India.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Today, we combine age-old recipes with state-of-the-art technology to bring you products that are not only effective but also sustainably sourced and ethically produced.
            </p>
            
            <Button variant="outline" className="px-8 py-3">
              Read Full Story
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Ayurvedic traditions"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/10"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
