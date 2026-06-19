"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ShieldCheck, CheckCircle } from "lucide-react";

export default function CheckoutPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[var(--color-ivory)] flex items-center justify-center">
        <div className="bg-white p-12 rounded-2xl shadow-xl max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-[var(--color-charcoal)] mb-4">Order Confirmed!</h2>
          <p className="text-gray-600 mb-8">
            Thank you for your purchase. Your order #AH-84729 has been received and is being processed.
          </p>
          <Link href="/">
            <Button fullWidth>Return to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[var(--color-ivory)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-10">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-[var(--color-charcoal)] mb-6">Contact Information</h2>
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">Email address</label>
                <input required type="email" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" placeholder="you@example.com" />
              </div>

              <h2 className="font-serif text-2xl font-bold text-[var(--color-charcoal)] mb-6">Shipping Address</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
                </div>
              </div>

              <h2 className="font-serif text-2xl font-bold text-[var(--color-charcoal)] mb-6">Payment</h2>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-8">
                <p className="text-gray-600 text-sm italic mb-4">This is a prototype. No real payment is processed.</p>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                  <input required type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                    <input required type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CVC</label>
                    <input required type="text" placeholder="123" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
                  </div>
                </div>
              </div>

              <Button type="submit" fullWidth className="py-4 text-lg">
                Place Order
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-8 shadow-sm sticky top-32">
              <h2 className="font-serif text-xl font-bold text-[var(--color-charcoal)] mb-6">Order Summary</h2>
              
              <div className="flex flex-col gap-4 mb-6 border-b border-gray-100 pb-6">
                {/* Mock Items */}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Cold Pressed Coconut Oil x 1</span>
                  <span className="font-medium">$18.99</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Organic Sandalwood Powder x 2</span>
                  <span className="font-medium">$70.00</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600 text-sm">
                  <span>Subtotal</span>
                  <span>$88.99</span>
                </div>
                <div className="flex justify-between text-gray-600 text-sm">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between text-[var(--color-charcoal)] font-bold text-lg">
                    <span>Total</span>
                    <span>$88.99</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 mt-8 bg-[var(--color-ivory)] p-4 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-[var(--color-secondary)] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600 leading-relaxed">
                  Your transaction is secure and encrypted. We do not store your credit card information.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
