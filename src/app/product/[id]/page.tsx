"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Star, CheckCircle, Leaf, ShieldCheck, HeartPulse, Minus, Plus } from "lucide-react";
import { useParams } from "next/navigation";

export default function ProductDetailPage() {
  const params = useParams();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  
  // Mock product data (in a real app, this would be fetched based on params.id)
  const product = {
    name: "Cold Pressed Coconut Oil",
    price: 18.99,
    rating: 4.8,
    reviews: 124,
    description: "Our extra virgin cold-pressed coconut oil is extracted from fresh, mature coconuts sourced from the tropical farms of Kerala. It retains all its natural nutrients, aroma, and flavor, making it a versatile addition to your beauty and wellness regimen.",
    benefits: ["Deeply moisturizes skin and hair", "Rich in healthy fatty acids", "Promotes scalp health", "Can be used for oil pulling"],
    ingredients: "100% Pure Organic Cold-Pressed Coconut (Cocos nucifera) Oil",
    usage: "Apply directly to skin or hair as needed. For cooking, use as a healthier alternative to refined oils.",
    imageUrl: "https://images.unsplash.com/photo-1610423000676-1bba29cbf5fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Product Overview Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-20">
          
          {/* Image Gallery (Simplified for prototype) */}
          <div className="aspect-square relative rounded-2xl overflow-hidden bg-[var(--color-ivory)] shadow-sm">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <div className="mb-2 text-sm text-[var(--color-secondary)] font-semibold tracking-wider uppercase">
              Herbal Oils
            </div>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-charcoal)] mb-4 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-500 text-sm">{product.reviews} Reviews</span>
            </div>
            
            <p className="text-3xl font-medium text-[var(--color-primary)] mb-8">
              ${product.price.toFixed(2)}
            </p>
            
            <p className="text-gray-600 leading-relaxed mb-8">
              {product.description}
            </p>
            
            <div className="flex items-center gap-6 mb-8 border-y border-gray-100 py-6">
              <div className="flex items-center border border-gray-300 rounded-md">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-gray-500 hover:text-[var(--color-primary)] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-medium text-gray-800">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-gray-500 hover:text-[var(--color-primary)] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              
              <Button className="flex-grow py-4 text-lg">
                Add to Cart - ${(product.price * quantity).toFixed(2)}
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <ShieldCheck className="w-5 h-5 text-[var(--color-secondary)]" />
                Secure Checkout
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Leaf className="w-5 h-5 text-[var(--color-secondary)]" />
                100% Organic
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <HeartPulse className="w-5 h-5 text-[var(--color-secondary)]" />
                Ayurvedic Certified
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-gray-200 mb-8 overflow-x-auto hide-scrollbar">
            {["description", "benefits", "ingredients", "usage"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-8 font-medium text-sm sm:text-base whitespace-nowrap transition-colors relative ${
                  activeTab === tab
                    ? "text-[var(--color-primary)]"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--color-primary)]" />
                )}
              </button>
            ))}
          </div>
          
          <div className="py-6 max-w-4xl min-h-[200px]">
            {activeTab === "description" && (
              <p className="text-gray-600 leading-relaxed text-lg">{product.description}</p>
            )}
            {activeTab === "benefits" && (
              <ul className="space-y-4">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-[var(--color-secondary)] flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            )}
            {activeTab === "ingredients" && (
              <p className="text-gray-600 leading-relaxed text-lg">{product.ingredients}</p>
            )}
            {activeTab === "usage" && (
              <p className="text-gray-600 leading-relaxed text-lg">{product.usage}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
