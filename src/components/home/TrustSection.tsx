"use client";

import { motion, Variants } from "framer-motion";
import { Leaf, ShieldCheck, HeartPulse, Award } from "lucide-react";

export function TrustSection() {
  const features = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Natural Ingredients",
      description: "100% pure and organic herbs sourced directly from nature.",
    },
    {
      icon: <HeartPulse className="w-8 h-8" />,
      title: "Traditional Formulations",
      description: "Prepared using authentic Ayurvedic recipes passed down through generations.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Quality Assured",
      description: "Rigorous testing to ensure highest purity and potency standards.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Customer Trusted",
      description: "Thousands of satisfied customers experiencing true wellness.",
    },
  ];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-[var(--color-ivory)] flex items-center justify-center text-[var(--color-secondary)] mb-6 group-hover:bg-[var(--color-secondary)] group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-[var(--color-charcoal)] mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
