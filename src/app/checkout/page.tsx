"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, CheckCircle, Truck, Banknote, ArrowLeft, Loader2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { createOrder } from "./actions";

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderSummary, setOrderSummary] = useState<{ orderNumber: string } | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    district: "",
    state: "",
    pinCode: "",
  });

  const [pinLoading, setPinLoading] = useState(false);
  const [pinSuccess, setPinSuccess] = useState<string | null>(null);
  const [pinError, setPinError] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-fill District & State from PIN Code using official India Postal API
  useEffect(() => {
    const cleanPin = formData.pinCode.trim();
    if (cleanPin.length === 6 && /^\d+$/.test(cleanPin)) {
      setPinLoading(true);
      setPinError(null);
      fetch(`https://api.postalpincode.in/pincode/${cleanPin}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && data[0] && data[0].Status === "Success" && data[0].PostOffice?.length > 0) {
            const po = data[0].PostOffice[0];
            const detectedDistrict = po.District || "";
            const detectedState = po.State || "";
            setFormData((prev) => ({
              ...prev,
              district: detectedDistrict,
              state: detectedState,
            }));
            setPinSuccess(`${detectedDistrict}, ${detectedState}`);
          } else {
            setPinError("Invalid PIN Code");
            setPinSuccess(null);
          }
        })
        .catch(() => {
          setPinError("Could not fetch PIN details");
          setPinSuccess(null);
        })
        .finally(() => {
          setPinLoading(false);
        });
    } else {
      setPinSuccess(null);
      setPinError(null);
    }
  }, [formData.pinCode]);

  if (!mounted) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[var(--color-ivory)] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[var(--color-primary)] animate-spin" />
      </div>
    );
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 50;
  const total = subtotal + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);
    setError(null);

    const payload = {
      ...formData,
      totalAmount: total,
      items: items.map(i => ({ id: i.id, name: i.name, quantity: i.quantity, price: i.price }))
    };

    const result = await createOrder(payload);

    if (result.error) {
      setError(result.error);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (result.success && result.orderNumber) {
      setOrderSummary({ orderNumber: result.orderNumber });
      clearCart();
      setLoading(false);
    }
  };

  // Order Confirmed View
  if (orderSummary) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[var(--color-ivory)] flex items-center justify-center px-4">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl max-w-lg w-full text-center border border-gray-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600 animate-bounce" />
          </div>
          
          <span className="text-xs font-bold text-green-800 uppercase tracking-widest bg-green-100 px-4 py-1.5 rounded-full inline-block mb-3 border border-green-200">
            ✓ YOUR ORDER HAS BEEN CONFIRMED!
          </span>
          
          <h2 className="font-serif text-3xl font-bold text-[var(--color-charcoal)] mb-2">
            Thank You for Your Purchase
          </h2>
          <p className="text-gray-600 mb-6 text-sm">
            Order ID: <span className="font-bold text-[var(--color-primary)]">{orderSummary.orderNumber}</span>
          </p>

          <div className="bg-green-50/70 border border-green-200 rounded-xl p-4 mb-6 text-xs text-green-800 text-left flex items-start gap-3">
            <span className="text-base">📩</span>
            <div>
              <p className="font-bold">Confirmation Email Sent!</p>
              <p className="text-green-700 mt-0.5">A detailed receipt and order breakdown has been emailed to <strong>{formData.email}</strong>.</p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl text-left text-xs space-y-2 mb-8 border border-gray-200">
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="text-gray-500">Payment Method:</span>
              <span className="font-semibold text-gray-800">Cash on Delivery (COD)</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="text-gray-500">Deliver To:</span>
              <span className="font-semibold text-gray-800">{formData.name}</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="text-gray-500">Mobile Phone:</span>
              <span className="font-semibold text-gray-800">{formData.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Address:</span>
              <span className="font-semibold text-gray-800 truncate max-w-[220px]">{formData.street}, {formData.city}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Link href="/shop">
              <Button fullWidth className="py-3">
                Continue Shopping
              </Button>
            </Link>
            <Link href="/" className="text-xs text-gray-500 hover:underline">
              Return to Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Empty Cart View
  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[var(--color-ivory)] flex items-center justify-center px-4">
        <div className="bg-white p-12 rounded-2xl shadow-xl max-w-md w-full text-center border border-gray-100">
          <Truck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="font-serif text-2xl font-bold text-[var(--color-charcoal)] mb-2">
            Your Cart is Empty
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Please add items to your cart before proceeding to checkout.
          </p>
          <Link href="/shop">
            <Button fullWidth>Browse Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[var(--color-ivory)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-4 mb-8">
          <Link href="/cart" className="text-gray-500 hover:text-[var(--color-primary)] transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[var(--color-charcoal)]">
            Checkout
          </h1>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-8 text-sm border border-red-200">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Shipping Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-8">
              
              {/* Contact Information */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-[var(--color-charcoal)] mb-4">
                  1. Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Full Name</label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Aditi Sharma"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Mobile Number (For COD verification)</label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 9876543210"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Email Address</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="border-t border-gray-100 pt-6">
                <h2 className="font-serif text-2xl font-bold text-[var(--color-charcoal)] mb-4">
                  2. Shipping Address
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* PIN Code FIRST */}
                  <div className="md:col-span-2">
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-semibold text-gray-600 uppercase">PIN Code (Enter 6 digits to auto-fill location)</label>
                      {pinLoading && <span className="text-xs text-[var(--color-primary)] font-medium animate-pulse">Fetching District & State...</span>}
                      {pinSuccess && <span className="text-xs text-green-600 font-semibold">✓ Auto-filled: {pinSuccess}</span>}
                      {pinError && <span className="text-xs text-red-500 font-medium">{pinError}</span>}
                    </div>
                    <input
                      required
                      type="text"
                      name="pinCode"
                      maxLength={6}
                      value={formData.pinCode}
                      onChange={handleInputChange}
                      placeholder="e.g. 500081 or 110001"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] outline-none font-semibold text-gray-900 tracking-wider text-base"
                    />
                  </div>

                  {/* District (Auto-filled) */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">District</label>
                    <input
                      type="text"
                      name="district"
                      value={formData.district}
                      onChange={handleInputChange}
                      placeholder="Auto-filled from PIN Code"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] outline-none bg-gray-50/60 font-medium text-gray-900"
                    />
                  </div>

                  {/* State (Auto-filled) */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">State</label>
                    <input
                      required
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="Auto-filled from PIN Code"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] outline-none bg-gray-50/60 font-medium text-gray-900"
                    />
                  </div>

                  {/* City / Town (Separate User Box) */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">City / Town / Area</label>
                    <input
                      required
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="e.g. Madhapur, Jubilee Hills, Connaught Place..."
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] outline-none"
                    />
                  </div>

                  {/* Street Address */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Street Address / House No. / Landmark</label>
                    <input
                      required
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleInputChange}
                      placeholder="e.g. Flat 402, Green Valley Apartments, Main Road"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="border-t border-gray-100 pt-6">
                <h2 className="font-serif text-2xl font-bold text-[var(--color-charcoal)] mb-4">
                  3. Payment Method
                </h2>
                <div className="bg-green-50/60 p-5 rounded-xl border border-green-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Banknote className="w-6 h-6 text-green-700" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">Cash on Delivery (COD)</h4>
                      <p className="text-xs text-gray-600">Pay in cash when your order arrives at your doorstep.</p>
                    </div>
                  </div>
                  <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Selected
                  </span>
                </div>
              </div>

              <Button type="submit" disabled={loading} className="w-full py-4 text-lg shadow-xl shadow-green-900/10">
                {loading ? "Placing Order..." : `Place Order • Rs. ${total.toFixed(2)}`}
              </Button>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-32">
              <h2 className="font-serif text-xl font-bold text-[var(--color-charcoal)] mb-4 border-b border-gray-100 pb-3">
                Order Summary ({items.length} item{items.length !== 1 ? "s" : ""})
              </h2>
              
              <div className="max-h-60 overflow-y-auto space-y-4 mb-6 pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 relative rounded-lg overflow-hidden bg-gray-100 shrink-0">
                      <Image
                        src={item.imageUrl || "/images/products/placeholder.jpg"}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="text-sm font-medium text-gray-900 truncate">{item.name}</h4>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-bold text-sm text-[var(--color-primary)]">
                      Rs. {(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-100 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : `Rs. ${shipping.toFixed(2)}`}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between text-[var(--color-charcoal)] font-bold text-lg">
                    <span>Total</span>
                    <span>Rs. {total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 mt-6 bg-[var(--color-ivory)] p-4 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-[var(--color-secondary)] shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600 leading-relaxed">
                  Your order is backed by Amulya Herbals quality guarantee. Cash is collected upon delivery.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
