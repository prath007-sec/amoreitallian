"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { UtensilsCrossed, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-[#FFFBF0]/95 backdrop-blur-md shadow-sm"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-center justify-between h-20">
          {/* Desktop nav left */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm uppercase tracking-[0.12em] text-[#2D2926] hover:text-[#C5A059] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <UtensilsCrossed className="h-5 w-5 text-[#C5A059]" />
            <span
              className="text-xl font-bold tracking-[0.12em] text-[#2D2926]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              AMORE
            </span>
          </Link>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="tel:+14174292527"
              className="inline-block px-6 py-2.5 text-sm uppercase tracking-[0.1em] border border-[#C5A059] text-[#2D2926] hover:bg-[#B22222] hover:text-white hover:border-[#B22222] transition-all duration-300"
            >
              Book a Table
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[#2D2926]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#FFFBF0] border-t border-[#C5A059]/20 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm uppercase tracking-[0.12em] text-[#2D2926] hover:text-[#C5A059] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+14174292527"
                className="block text-center px-6 py-2.5 text-sm uppercase tracking-[0.1em] border border-[#C5A059] text-[#2D2926] hover:bg-[#B22222] hover:text-white hover:border-[#B22222] transition-all duration-300"
              >
                Book a Table
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
