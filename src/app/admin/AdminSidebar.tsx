"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare, Package, ShoppingBag } from "lucide-react";

export function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/admin' && pathname === '/admin') return true;
    if (path !== '/admin' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="w-full md:w-64 bg-white border-r border-gray-200 p-6 flex-shrink-0">
      <h2 className="font-serif text-2xl font-bold text-[var(--color-charcoal)] mb-8">Admin Panel</h2>
      <nav className="space-y-2">
        <Link 
          href="/admin" 
          className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
            isActive('/admin') 
              ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' 
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          Messages
        </Link>
        
        <Link 
          href="/admin/products" 
          className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
            isActive('/admin/products') 
              ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' 
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Package className="w-5 h-5" />
          Products
        </Link>

        <Link 
          href="/admin/orders" 
          className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
            isActive('/admin/orders') 
              ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' 
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <ShoppingBag className="w-5 h-5" />
          Orders
        </Link>
      </nav>
    </div>
  );
}
