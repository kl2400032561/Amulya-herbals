"use client";

import { motion } from "framer-motion";
import { Button } from "../ui/Button";

export function Newsletter() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[var(--color-primary)] rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full border-[16px] border-white"></div>
            <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full border-[16px] border-white"></div>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4">
              Join Our Wellness Community
            </h2>
            <p className="text-gray-300 text-lg mb-10">
              Subscribe to our newsletter for exclusive offers, Ayurvedic tips, and new product launches directly in your inbox.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-grow px-6 py-4 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-gray-800"
                required
              />
              <Button variant="secondary" className="px-8 py-4 whitespace-nowrap">
                Subscribe Now
              </Button>
            </form>
            <p className="text-xs text-gray-400 mt-4">
              By subscribing, you agree to our Privacy Policy and consent to receive updates.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
