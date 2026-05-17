import Link from "next/link";
import { UtensilsCrossed, Leaf, Wine } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#2D2926] text-[#FFFBF0]">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="text-center md:text-left">
            <Link href="/" className="inline-flex items-center gap-2 mb-4 justify-center md:justify-start">
              <UtensilsCrossed className="h-5 w-5 text-[#C5A059]" />
              <span
                className="text-lg font-bold tracking-[0.12em] text-[#FFFBF0]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                AMORE
              </span>
            </Link>
            <p className="text-[#C5A059]/60 text-xs uppercase tracking-[0.2em] mb-2">Est. 2025</p>
            <p className="text-sm text-[#C5A059]/70 leading-relaxed max-w-xs">
              Traditional Italian cuisine crafted with passion. Est. 2025.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h3 className="text-sm uppercase tracking-[0.12em] text-[#C5A059] mb-4 font-semibold">
              Navigation
            </h3>
            <div className="space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "Menu", href: "/menu" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-[#FFFBF0]/70 hover:text-[#C5A059] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Hours & Legend */}
          <div className="text-center md:text-left">
            <h3 className="text-sm uppercase tracking-[0.12em] text-[#C5A059] mb-4 font-semibold">
              Hours
            </h3>
            <div className="text-sm text-[#FFFBF0]/70 space-y-1 mb-6">
              <p>Mon–Thu: 11am – 9pm</p>
              <p>Fri–Sat: 11am – 10pm</p>
              <p>Sun: 11am – 9pm</p>
            </div>

            <div className="border-t border-[#C5A059]/20 pt-4">
              <div className="flex items-center gap-2 justify-center md:justify-start text-xs text-[#FFFBF0]/60">
                <Leaf className="h-3.5 w-3.5 text-[#2E7D32]" />
                <span>Vegetarian & Vegan friendly options</span>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-start mt-2 text-xs text-[#FFFBF0]/60">
                <Wine className="h-3.5 w-3.5 text-[#C5A059]" />
                <span>Full bar & wine list available</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#C5A059]/20">
        <div className="mx-auto max-w-6xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#FFFBF0]/40">
          <p>&copy; {new Date().getFullYear()} AMORE Italian Restaurant & Bar. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span>Springfield, MO</span>
            <span className="text-[#C5A059]/40">|</span>
            <span>Est. 2025</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
