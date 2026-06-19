"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface CategoryCardProps {
  title: string;
  count: number;
  imageUrl: string;
  href: string;
}

export function CategoryCard({ title, count, imageUrl, href }: CategoryCardProps) {
  return (
    <Link href={href} className="block group relative overflow-hidden rounded-2xl aspect-[4/5]">
      <div className="absolute inset-0 bg-gray-200">
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
      </div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
      
      <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="font-serif text-2xl font-bold text-white mb-1">
          {title}
        </h3>
        <p className="text-gray-300 text-sm font-medium">
          {count} Products
        </p>
      </div>
    </Link>
  );
}
