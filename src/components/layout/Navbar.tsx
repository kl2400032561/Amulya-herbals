"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart, Search, User, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cartStore";
import { logout } from "@/app/login/actions";
import { SearchModal } from "@/components/ui/SearchModal";

export function Navbar({ user, isAdmin }: { user: any, isAdmin?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const { items, openDrawer } = useCartStore();
  
  // Hydration mismatch fix
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Catalog", href: "/catalog" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-[var(--color-ivory)] shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-serif text-2xl font-bold text-[var(--color-primary)]">
              Amulya Herbals
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[var(--color-charcoal)] hover:text-[var(--color-secondary)] transition-colors text-sm font-medium tracking-wide uppercase"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setSearchModalOpen(true)}
              aria-label="Search products"
              className="text-[var(--color-charcoal)] hover:text-[var(--color-secondary)] transition-colors p-1"
            >
              <Search className="w-5 h-5" />
            </button>
            
            {user ? (
              <div className="relative group">
                <button className="text-[var(--color-charcoal)] hover:text-[var(--color-secondary)] transition-colors flex items-center">
                  <User className="w-5 h-5" />
                </button>
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="px-4 py-2 border-b border-gray-100 mb-1">
                    <p className="text-sm font-semibold text-gray-900 truncate capitalize">
                      {user.user_metadata?.first_name 
                        ? `${user.user_metadata.first_name} ${user.user_metadata.last_name || ''}`.trim()
                        : user.user_metadata?.full_name || user.email?.split('@')[0]}
                    </p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                  {isAdmin && (
                    <Link href="/admin" className="block px-4 py-2 text-sm text-[var(--color-primary)] font-bold hover:bg-gray-50 border-b border-gray-100" onClick={() => setMobileMenuOpen(false)}>
                      Admin Dashboard
                    </Link>
                  )}
                  <Link href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    Profile Settings
                  </Link>
                  <Link href="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    Order History
                  </Link>
                  <form action={logout}>
                    <button type="submit" className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <Link href="/login" className="text-sm font-medium tracking-wide text-[var(--color-charcoal)] hover:text-[var(--color-secondary)] uppercase transition-colors hidden md:block">
                Log In
              </Link>
            )}

            <button onClick={openDrawer} className="text-[var(--color-charcoal)] hover:text-[var(--color-secondary)] transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              {mounted && itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--color-accent)] text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            
            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-[var(--color-charcoal)] hover:text-[var(--color-secondary)] transition-colors ml-4"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 right-0 w-full max-w-sm bg-[var(--color-ivory)] shadow-2xl z-50 p-6 flex flex-col"
          >
            <div className="flex justify-between items-center mb-8">
              <span className="font-serif text-xl font-bold text-[var(--color-primary)]">
                Amulya Herbals
              </span>
              <button
                className="text-[var(--color-charcoal)] hover:text-[var(--color-secondary)] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <nav className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[var(--color-charcoal)] hover:text-[var(--color-secondary)] transition-colors text-lg font-medium tracking-wide"
                >
                  {link.name}
                </Link>
              ))}
              {user && isAdmin && (
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors text-lg font-bold tracking-wide"
                >
                  Admin Dashboard
                </Link>
              )}
              {!user && (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors text-lg font-bold tracking-wide"
                >
                  Log In
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchModal 
        isOpen={searchModalOpen} 
        onClose={() => setSearchModalOpen(false)} 
      />
    </header>
  );
}
