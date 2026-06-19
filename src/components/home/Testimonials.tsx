"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useState } from "react";

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Yoga Instructor",
      text: "Amulya Herbals' oils have completely transformed my skincare routine. The purity is unmatched, and I love that they use traditional methods. It feels like a spa treatment every day.",
      rating: 5,
    },
    {
      name: "Rajesh Kumar",
      role: "Ayurvedic Practitioner",
      text: "As a practitioner, I am very particular about the herbs I recommend. Amulya Herbals exceeds my expectations every time. Their powders are potent and authentic.",
      rating: 5,
    },
    {
      name: "Sarah Jenkins",
      role: "Wellness Blogger",
      text: "I was looking for an authentic Ayurvedic brand and finally found Amulya. Their commitment to sustainability and quality is evident in every product. Highly recommended!",
      rating: 4.5,
    },
  ];

  return (
    <section className="py-24 bg-[var(--color-ivory)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              What Our Customers Say
            </h2>
            <div className="w-24 h-1 bg-[var(--color-accent)] mx-auto rounded-full"></div>
          </motion.div>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <Quote className="absolute -top-10 -left-10 w-24 h-24 text-[var(--color-accent)] opacity-20 z-0" />
          
          <div className="relative z-10 bg-white rounded-3xl p-8 md:p-12 shadow-xl">
            <div className="flex items-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(testimonials[activeIndex].rating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            
            <motion.p
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="text-xl md:text-2xl text-gray-700 italic mb-8 leading-relaxed font-serif"
            >
              "{testimonials[activeIndex].text}"
            </motion.p>
            
            <div className="flex items-center justify-between mt-8 border-t border-gray-100 pt-8">
              <div>
                <p className="font-bold text-[var(--color-charcoal)] text-lg">
                  {testimonials[activeIndex].name}
                </p>
                <p className="text-sm text-gray-500">
                  {testimonials[activeIndex].role}
                </p>
              </div>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                      index === activeIndex ? "bg-[var(--color-primary)]" : "bg-gray-300"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
