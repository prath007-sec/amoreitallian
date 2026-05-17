"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Leaf, Clock, MapPin, Phone, Wine, ChevronRight } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] as const },
});

const featuredDishes = [
  {
    name: "Ribeye",
    price: "$52",
    desc: "Garlic Brussels Sprouts, Rosemary Potatoes, Brandy Peppercorn Sauce",
    img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&q=80",
  },
  {
    name: "Aragosta",
    price: "$46",
    desc: "Poached Lobster Tail & Shrimp over Creamy Lobster Fettuccine",
    img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80",
  },
  {
    name: "Rack of Lamb",
    price: "$58",
    desc: "Pistachio Crusted, House Risotto, Raspberry Brandy Reduction",
    img: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=600&q=80",
  },
];

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
          alt="Elegant restaurant interior"
          fill
          className="object-cover"
          priority
        />
        {/* Warm dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2D2926]/70 via-[#2D2926]/50 to-[#2D2926]/85 z-10" />

        <div className="relative z-20 text-center px-6 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="relative w-64 h-64 mx-auto mb-8 sm:w-80 sm:h-80">
              <Image
                src="/logo.png"
                alt="AMORE Italian Restaurant & Bar"
                fill
                className="object-contain"
                priority
              />
            </div>
          </motion.div>

          <motion.p
            className="text-[#C5A059] text-sm uppercase tracking-[0.2em] mb-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Italian Restaurant & Bar
          </motion.p>

          <motion.p
            className="text-[#FFFBF0]/60 text-xs uppercase tracking-[0.15em] mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Est. 2025 &middot; Springfield, MO
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <a
              href="tel:+14174292527"
              className="inline-block px-8 py-3 text-sm uppercase tracking-[0.12em] border border-[#C5A059] text-[#FFFBF0] hover:bg-[#B22222] hover:text-white hover:border-[#B22222] transition-all duration-300"
            >
              Book a Table
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <span className="text-[#C5A059]/50 text-[10px] uppercase tracking-[0.15em]">Scroll</span>
          <motion.svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <path d="M6 0L6 10M6 10L2 6M6 10L10 6" stroke="#C5A059" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
          </motion.svg>
        </motion.div>
      </section>

      {/* ===== OUR STORY ===== */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <motion.div {...fadeUp()}>
            <p className="text-[#C5A059] text-xs uppercase tracking-[0.2em] mb-4">
              Our Story
            </p>
            <h2
              className="text-3xl md:text-4xl text-[#2D2926] mb-6 leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              A New Tradition
            </h2>
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="h-px w-12 bg-[#C5A059]" />
              <Wine className="h-4 w-4 text-[#C5A059]" />
              <div className="h-px w-12 bg-[#C5A059]" />
            </div>
            <p className="text-[#2D2926]/70 leading-relaxed max-w-xl mx-auto text-sm md:text-base">
              At AMORE, we bring the warmth of traditional Italian dining to
              Springfield. Every dish is crafted from time-honored recipes using
              the finest ingredients — from hand-rolled pasta to premium cuts
              of steak and the freshest seafood. Est. 2025, we&apos;re building a
              new tradition of elegance, flavor, and genuine hospitality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== MENU PREVIEW ===== */}
      <section className="py-20 bg-[#FFF5E6]">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div className="text-center mb-12" {...fadeUp()}>
            <p className="text-[#C5A059] text-xs uppercase tracking-[0.2em] mb-4">
              From Our Kitchen
            </p>
            <h2
              className="text-3xl md:text-4xl text-[#2D2926] mb-4 leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Signature Dishes
            </h2>
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-[#C5A059]" />
              <Leaf className="h-4 w-4 text-[#C5A059]" />
              <div className="h-px w-12 bg-[#C5A059]" />
            </div>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredDishes.map((dish, i) => (
              <motion.div
                key={dish.name}
                className="bg-[#FFFBF0] border border-[#C5A059]/10 hover:border-[#C5A059]/30 transition-all duration-300 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={dish.img}
                    alt={dish.name}
                    fill
                    className="object-cover brightness-[1.05] contrast-[0.95]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3
                    className="text-xl text-[#2D2926] mb-2"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {dish.name}
                  </h3>
                  <p className="text-[#C5A059] font-semibold mb-2 text-sm">
                    {dish.price}
                  </p>
                  <p className="text-[#2D2926]/60 text-xs leading-relaxed">
                    {dish.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div className="text-center mt-10" {...fadeUp(0.2)}>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-8 py-3 text-sm uppercase tracking-[0.12em] border border-[#C5A059] text-[#2D2926] hover:bg-[#B22222] hover:text-white hover:border-[#B22222] transition-all duration-300"
            >
              View Full Menu <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== LOCATION & HOURS ===== */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div className="text-center mb-12" {...fadeUp()}>
            <p className="text-[#C5A059] text-xs uppercase tracking-[0.2em] mb-4">
              Visit Us
            </p>
            <h2
              className="text-3xl md:text-4xl text-[#2D2926] mb-4 leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Find Amore
            </h2>
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-[#C5A059]" />
              <Wine className="h-4 w-4 text-[#C5A059]" />
              <div className="h-px w-12 bg-[#C5A059]" />
            </div>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2">
            <motion.div
              className="bg-[#FFF5E6] p-8 text-center md:text-left"
              {...fadeUp()}
            >
              <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
                <MapPin className="h-5 w-5 text-[#C5A059]" />
                <h3
                  className="text-lg text-[#2D2926]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Location
                </h3>
              </div>
              <a
                href="https://maps.apple.com/?q=853+N+Glenstone+Ave+Springfield+MO+65802"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2D2926]/70 text-sm leading-relaxed hover:text-[#C5A059] transition-colors block"
              >
                853 N Glenstone Ave
                <br />
                Springfield, MO 65802
              </a>
              <div className="flex items-center gap-3 mt-4 justify-center md:justify-start">
                <Phone className="h-4 w-4 text-[#C5A059]" />
                <a href="tel:+14174292527" className="text-[#2D2926]/70 text-sm hover:text-[#C5A059] transition-colors">(417) 429-2527</a>
              </div>
            </motion.div>

            <motion.div
              className="bg-[#FFF5E6] p-8 text-center md:text-left"
              {...fadeUp(0.1)}
            >
              <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
                <Clock className="h-5 w-5 text-[#C5A059]" />
                <h3
                  className="text-lg text-[#2D2926]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Hours
                </h3>
              </div>
              <div className="text-[#2D2926]/70 text-sm space-y-1">
                <p>Mon–Thu: 11am – 9pm</p>
                <p>Fri–Sat: 11am – 10pm</p>
                <p>Sun: 11am – 9pm</p>
              </div>
            </motion.div>
          </div>

          {/* Google Maps Embed */}
          <motion.div className="mt-8" {...fadeUp(0.2)}>
            <div className="relative w-full h-64 md:h-80 overflow-hidden border border-[#C5A059]/10">
              <iframe
                src="https://www.google.com/maps?q=853+N+Glenstone+Ave+Springfield+MO+65802&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, position: "absolute", inset: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="AMORE Italian Restaurant location on Google Maps"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-20 bg-[#2D2926]">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <motion.div {...fadeUp()}>
            <h2
              className="text-3xl md:text-4xl text-[#FFFBF0] mb-4 leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Ready to Experience Amore?
            </h2>
            <p className="text-[#FFFBF0]/60 text-sm mb-8 max-w-md mx-auto">
              Reserve your table and discover authentic Italian cuisine in the
              heart of Springfield.
            </p>
            <a
              href="tel:+14174292527"
              className="inline-block px-10 py-3.5 text-sm uppercase tracking-[0.12em] border border-[#C5A059] text-[#FFFBF0] hover:bg-[#B22222] hover:text-white hover:border-[#B22222] transition-all duration-300"
            >
              Book a Table
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
