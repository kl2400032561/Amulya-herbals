"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Star, CheckCircle, Leaf, ShieldCheck, HeartPulse, Minus, Plus } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useCartStore } from "@/store/cartStore";

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image_url: string;
}

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      if (!params.id) return;

      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("id", params.id as string)
          .single();

        if (error) throw error;
        
        if (data) {
          setProduct(data);
        } else {
          // No data found, might want to redirect to 404 or show error state
          setProduct(null);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [params.id]);

  // Mock static data for tabs since it's not in the DB yet
  const benefits = [
    "Deeply moisturizes and nourishes", 
    "Rich in traditional Ayurvedic herbs", 
    "Promotes overall wellness and vitality", 
    "Ethically sourced and 100% natural"
  ];
  const ingredients = "Proprietary Ayurvedic Blend. Contains 100% natural extracts without any synthetic additives or preservatives.";
  const usage = "Use as directed. For best results, follow the traditional Ayurvedic guidelines for application or consumption.";

  if (loading) {
    return (
      <div className="pt-24 pb-16 min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-20">
            <div className="aspect-square relative rounded-2xl overflow-hidden bg-gray-100 animate-pulse"></div>
            <div className="flex flex-col justify-center">
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-4 animate-pulse"></div>
              <div className="h-10 bg-gray-200 rounded w-3/4 mb-4 animate-pulse"></div>
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-8 animate-pulse"></div>
              <div className="h-24 bg-gray-200 rounded w-full mb-8 animate-pulse"></div>
              <div className="h-14 bg-gray-200 rounded w-full mb-8 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-32 pb-16 min-h-screen bg-white flex flex-col items-center text-center px-4">
        <div className="bg-[var(--color-ivory)] p-8 rounded-full mb-6">
          <Leaf className="w-16 h-16 text-[var(--color-primary)]" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-[var(--color-charcoal)] mb-4">
          Product Not Found
        </h1>
        <p className="text-gray-600 mb-8 max-w-md">
          We couldn't find the Ayurvedic product you were looking for. It may have been removed or the link might be incorrect.
        </p>
        <Button onClick={() => router.push('/shop')} className="px-8">
          Return to Shop
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Product Overview Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-20">
          
          {/* Image Gallery */}
          <div className="aspect-square relative rounded-2xl overflow-hidden bg-[var(--color-ivory)] shadow-sm">
            <Image
              src={product.image_url || "/images/products/placeholder.jpg"}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <div className="mb-2 text-sm text-[var(--color-secondary)] font-semibold tracking-wider uppercase">
              Amulya Herbals
            </div>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-charcoal)] mb-4 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <span className="text-gray-500 text-sm">124 Reviews</span>
            </div>
            
            <p className="text-3xl font-medium text-[var(--color-primary)] mb-8">
              Rs. {product.price.toFixed(2)}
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
              
              <Button 
                onClick={() => {
                  useCartStore.getState().addItem({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    imageUrl: product.image_url || "/images/products/placeholder.jpg",
                    quantity: quantity
                  });
                }}
                className="flex-grow py-4 text-lg"
              >
                Add to Cart - Rs. {(product.price * quantity).toFixed(2)}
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
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-[var(--color-secondary)] flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            )}
            {activeTab === "ingredients" && (
              <p className="text-gray-600 leading-relaxed text-lg">{ingredients}</p>
            )}
            {activeTab === "usage" && (
              <p className="text-gray-600 leading-relaxed text-lg">{usage}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
