"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ShoppingCart, Eye } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  rating: number;
  imageUrl: string;
}

export function ProductCard({ id, name, price, rating, imageUrl }: ProductCardProps) {
  const { addItem } = useCartStore();
  
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 relative flex flex-col h-full"
    >
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        {/* Main invisible link that covers the whole image area */}
        <Link href={`/product/${id}`} className="absolute inset-0 z-10">
          <span className="sr-only">View {name}</span>
        </Link>
        
        <Image
          src={imageUrl}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Quick actions overlay - z-20 so it's clickable above the main link */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20 pointer-events-none">
          {/* We make the container pointer-events-none so it doesn't block clicks to the main image link, but we restore pointer-events-auto on the buttons themselves */}
          
          <Link href={`/product/${id}`} className="pointer-events-auto">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-white text-[var(--color-primary)] p-3 rounded-full shadow-lg"
            >
              <Eye className="w-5 h-5" />
            </motion.button>
          </Link>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-[var(--color-primary)] text-white p-3 rounded-full shadow-lg pointer-events-auto"
            onClick={(e) => {
              e.preventDefault(); 
              addItem({
                id,
                name,
                price,
                imageUrl: imageUrl || "/images/products/placeholder.jpg",
                quantity: 1
              });
            }}
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
            <span className="text-xs text-gray-500 ml-1">({rating})</span>
          </div>
          
          <Link href={`/product/${id}`} className="block relative z-10">
            <h3 className="font-serif text-lg font-semibold text-[var(--color-charcoal)] mb-1 group-hover:text-[var(--color-secondary)] transition-colors">
              {name}
            </h3>
          </Link>
        </div>
        <p className="text-[var(--color-primary)] font-medium text-lg mt-2">
          Rs. {price.toFixed(2)}
        </p>
      </div>
    </motion.div>
  );
}
