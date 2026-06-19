"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function WhyChooseUs() {
  const reasons = [
    "Authentic Ayurvedic Ingredients",
    "Traditional Extraction Methods",
    "Cruelty-Free & Vegan Options",
    "Sustainable Packaging",
    "Expert Formulations",
    "Global Quality Standards",
  ];

  return (
    <section className="py-24 bg-[var(--color-primary)] text-white overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transform translate-x-1/4 -translate-y-1/4">
          <path fill="#FFFFFF" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.3,-46.3C90.8,-33.5,96.8,-18.1,97.1,-2.5C97.4,13.1,92,29,82.5,41.7C73,54.4,59.4,63.9,44.7,71.4C30,78.9,15,84.4,0.1,84.2C-14.8,84,-29.6,78.2,-43.3,70.5C-57,62.8,-69.6,53.2,-78.4,40.6C-87.2,28,-92.2,12.4,-91.1,-2.6C-90,-17.6,-82.8,-32,-73.4,-44C-64,-56,-52.4,-65.6,-39.3,-73.3C-26.2,-81,-13.1,-86.8,1.1,-88.7C15.3,-90.6,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[var(--color-accent)] font-semibold tracking-wider uppercase text-sm mb-4 block">
              The Amulya Promise
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Why Choose Amulya Herbals?
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              We believe in the power of nature to heal and rejuvenate. Our commitment to purity ensures that every product you use is a testament to the ancient wisdom of Ayurveda, bringing true balance to your mind, body, and spirit.
            </p>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reasons.map((reason, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0" />
                  <span className="text-gray-200 font-medium">{reason}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-full overflow-hidden border-8 border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1540552823902-399c9c30f406?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Ayurvedic herbs preparation"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-[var(--color-secondary)] flex items-center justify-center text-white font-bold text-2xl">
                  50+
                </div>
                <div>
                  <p className="font-bold text-[var(--color-charcoal)]">Years of</p>
                  <p className="text-gray-600">Ayurvedic Legacy</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
