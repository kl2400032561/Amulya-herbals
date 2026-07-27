"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Minus, Plus, X, ArrowRight } from "lucide-react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: "coconut-oil",
      name: "Cold Pressed Coconut Oil",
      price: 18.99,
      quantity: 1,
      imageUrl: "https://images.unsplash.com/photo-1610423000676-1bba29cbf5fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "sandalwood-powder",
      name: "Organic Sandalwood Powder",
      price: 35.00,
      quantity: 2,
      imageUrl: "https://images.unsplash.com/photo-1594913217430-c3dcf8c0fb28?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    }
  ]);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(items => 
      items.map(item => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[var(--color-ivory)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-10">
          Your Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <h2 className="text-2xl font-serif text-gray-700 mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added any Ayurvedic goodness to your cart yet.</p>
            <Link href="/shop">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-center shadow-sm relative">
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                    <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                  </div>
                  
                  <div className="flex-grow text-center sm:text-left">
                    <Link href={`/product/${item.id}`}>
                      <h3 className="font-serif font-bold text-lg text-[var(--color-charcoal)] hover:text-[var(--color-secondary)] transition-colors mb-1">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-[var(--color-primary)] font-medium mb-4">Rs. {item.price.toFixed(2)}</p>
                    
                    <div className="flex items-center justify-center sm:justify-start gap-4">
                      <div className="flex items-center border border-gray-200 rounded-md">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="px-3 py-1 text-gray-500 hover:bg-gray-50 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium text-gray-800">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="px-3 py-1 text-gray-500 hover:bg-gray-50 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-gray-500 font-medium text-sm">
                        Total: Rs. {(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-8 shadow-sm sticky top-32">
                <h2 className="font-serif text-2xl font-bold text-[var(--color-charcoal)] mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>Rs. {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "Free" : `Rs. ${shipping.toFixed(2)}`}</span>
                  </div>
                  {shipping > 0 && (
                    <div className="text-xs text-[var(--color-secondary)] bg-green-50 p-2 rounded-md">
                      Add Rs. {(500 - subtotal).toFixed(2)} more to your cart for FREE shipping!
                    </div>
                  )}
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <div className="flex justify-between text-[var(--color-charcoal)] font-bold text-xl">
                      <span>Total</span>
                      <span>Rs. {total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                
                <Link href="/checkout">
                  <Button fullWidth className="py-4 text-lg flex items-center justify-center gap-2">
                    Proceed to Checkout <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                
                <div className="mt-6 text-center">
                  <Link href="/shop" className="text-[var(--color-secondary)] hover:text-[var(--color-primary)] text-sm font-medium transition-colors">
                    or Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
}
