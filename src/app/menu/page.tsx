"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Leaf, ChevronLeft, Wine, ToggleLeft, ToggleRight } from "lucide-react";

/* ─────── Menu Data ─────── */

interface MenuItem {
  name: string;
  desc?: string;
  price?: string;
  priceSmall?: string;
  priceLarge?: string;
  priceChicken?: string;
  priceVeal?: string;
  veg: boolean;
  spicy?: boolean;
}

interface MenuSection {
  title: string;
  subtitle?: string;
  premium?: boolean;
  items: MenuItem[];
}

const menuData: MenuSection[] = [
  {
    title: "Appetizers",
    items: [
      { name: "Calamari Frito", desc: "Crispy hand-breaded Calamari with a side of Marinara sauce.", price: "$17", veg: false },
      { name: "Ahi Tuna", desc: "Blackened Seasoning Pan-Seared, Ponzu Sauce and Arugula Salad.", price: "$17", veg: false },
      { name: "Diablo Meatballs", desc: "With Spicy Marinara Sauce, Topped with Mozzarella Cheese.", price: "$14", veg: false, spicy: true },
      { name: "Caprese", desc: "Sliced Fresh Mozzarella, Tomato, Basil Balsamic Glaze and E.V.O.O.", price: "$14", veg: true },
      { name: "Bruschetta", desc: "Tomatoes, Garlic, Fresh Basil, Parmesan, Balsamic Glaze and Crostini.", price: "$12", veg: true },
      { name: "Charcuterie Board", desc: "Prosciutto, Salami, Selection of Cheeses, Mixed Olives, Fresh Fruits and Crostini.", price: "$18", veg: false },
      { name: "Fried Mozzarella", desc: "With a side of Marinara Sauce.", price: "$13", veg: true },
      { name: "Artichoke and Spinach Dip", desc: "Homemade Creamy with a side of Crostini.", price: "$14", veg: true },
      { name: "Mediterranean Mussels", desc: "Sautéed with garlic, basil, Italian Sausage, Marinara Sauce.", price: "$18", veg: false },
    ],
  },
  {
    title: "Soups & Salads",
    items: [
      { name: "Tomato Basil Soup", price: "$8", veg: false },
      { name: "Lobster Bisque", price: "$12", veg: false },
      { name: "Caesar Salad", desc: "Romaine Lettuce, Parmesan Cheese, Pecorino Romano, Croutons, Caesar Dressing.", price: "$8", veg: true },
      { name: "Spinach Salad", desc: "Strawberries, Green Apples, Almonds, Feta Cheese, Raspberry Dressing.", price: "$10", veg: true },
      { name: "Garden Salad", desc: "Iceberg Lettuce, Tomatoes, Cucumber, Onions, Carrot, Mozzarella Cheese, Ranch Dressing.", price: "$7", veg: true },
    ],
  },
  {
    title: "Bambinos",
    subtitle: "All for $10.00",
    items: [
      { name: "Kids Manicotti", veg: false },
      { name: "Kids Tortellini", veg: false },
      { name: "Lasagna", veg: false },
      { name: "Spaghetti Marinara", veg: false },
      { name: "Fettuccine Alfredo", veg: false },
    ],
  },
  {
    title: "Alla Griglia",
    premium: true,
    items: [
      { name: "Ribeye", desc: "Garlic Brussels Sprouts, Rosemary Potatoes, Brandy Peppercorn Sauce.", price: "$52", veg: false },
      { name: "Filet Mignon", desc: "Garlic Brussels Sprouts, Rosemary Potatoes, Brandy Peppercorn Sauce.", price: "$48", veg: false },
      { name: "Salmon", desc: "Garlic Brussels Sprouts, Rosemary Potatoes, Honey-Orange Glaze.", price: "$32", veg: false },
    ],
  },
  {
    title: "Classic Pastas",
    items: [
      { name: "Fettuccine Alfredo", desc: "With our creamy homemade Alfredo Sauce.", price: "$19", veg: false },
      { name: "Spaghetti Marinara", desc: "Add Meatballs or Meat Sauce + $3", price: "$15", veg: false },
      { name: "Eggplant Parmesan", desc: "Baked over Spaghetti with Marinara Sauce.", price: "$19", veg: true },
      { name: "Tortellini Michael Angelo", desc: "Sautéed Mushrooms, Onion and Artichokes with Vodka Pink Sauce.", price: "$19", veg: true },
      { name: "Cheese Tortellini", desc: "Stuffed with mixed of Cheeses. Choice of Marinara, Pink Sauce or Alfredo Sauce.", price: "$16", veg: false },
      { name: "Lasagna", desc: "House Bolognese, Ricotta, Mozzarella.", price: "$18", veg: false },
      { name: "Manicotti", desc: "Stuffed with Ricotta and Mozzarella Cheese over Marinara Sauce.", price: "$15", veg: false },
    ],
  },
  {
    title: "Chicken / Veal Entrees",
    items: [
      { name: "Sorrentini", desc: "Topped with Eggplant and Mozzarella Cheese with Spaghetti in a Sherry Wine Sauce.", priceChicken: "$25", priceVeal: "$30", veg: false },
      { name: "Parmesan", desc: "Topped with Mozzarella Cheese over Spaghetti Marinara.", priceChicken: "$22", priceVeal: "$27", veg: false },
      { name: "Arrabiata", desc: "Sautéed Mushrooms, Jalapeños, Roasted Red Peppers over Spaghetti with Spicy Sherry Wine Sauce.", priceChicken: "$24", priceVeal: "$29", veg: false, spicy: true },
      { name: "Murphy", desc: "Sautéed Onions, Jalapeños, Mushroom with Spaghetti Pasta and Vodka Pink Sauce.", priceChicken: "$24", priceVeal: "$29", veg: false, spicy: true },
      { name: "Piccata", desc: "Capers, Basil over Spaghetti Pasta with Lemon Butter Sauce.", priceChicken: "$23", priceVeal: "$27", veg: false },
      { name: "Marsala", desc: "Sautéed Mushrooms with Spaghetti Pasta.", priceChicken: "$22", priceVeal: "$27", veg: false },
      { name: "Rossini", desc: "Topped with Sliced Tomato and Mozzarella Cheese with Spaghetti Marinara.", priceChicken: "$22", priceVeal: "$30", veg: false },
      { name: "La Primavera", desc: "Sautéed Zucchini, Squash, Bell Peppers, Asparagus, Broccoli with Spaghetti Pasta and E.V.O.O.", priceChicken: "$23", priceVeal: "$28", veg: false },
      { name: "Carciofo", desc: "Sautéed with Artichokes and Mushrooms in a Lemon Butter Sauce with Spaghetti.", priceChicken: "$24", priceVeal: "$29", veg: false },
      { name: "Cacciatore", desc: "Sautéed Mushrooms, Bell Pepper, Onions over Spaghetti Marinara.", priceChicken: "$23", priceVeal: "$28", veg: false },
    ],
  },
  {
    title: "Pizza e Calzone",
    items: [
      { name: "Cheese Pizza", desc: "Homemade Pizza Sauce, Mozzarella Cheese.", priceSmall: "$15", priceLarge: "$19", veg: true },
      { name: "Margherita", desc: "Fresh Mozzarella, Homemade Pizza Sauce, Basil.", priceSmall: "$18", priceLarge: "$24", veg: true },
      { name: "Primavera", desc: "Alfredo Sauce, Mozzarella Cheese, Chicken, Spinach, Tomatoes.", priceSmall: "$20", priceLarge: "$26", veg: false },
      { name: "Meat Lovers", desc: "Homemade Pizza Sauce, Sausage, Hamburger, Pepperoni, Canadian Bacon.", priceSmall: "$18", priceLarge: "$22", veg: false },
      { name: "Prosciutto Pizza", desc: "Alfredo Sauce, Mozzarella Cheese, Arugula, Balsamic Glaze, Honey.", priceSmall: "$21", priceLarge: "$28", veg: false },
      { name: "Supreme", desc: "Pepperoni, Mushrooms, Black Olives, Red Bell Pepper, Hamburger, Onions, Sausage, Canadian Bacon.", priceSmall: "$20", priceLarge: "$25", veg: false },
      { name: "Hawaii", desc: "Pineapple, Canadian Bacon, Homemade Pizza Sauce, Mozzarella Cheese.", priceSmall: "$20", priceLarge: "$25", veg: false },
      { name: "Stromboli", price: "$20", desc: "Sausage, Hamburger, Pepperoni, Canadian Bacon, Homemade Sauce.", veg: false },
      { name: "Calzone", price: "$20", desc: "Mozzarella Cheese, Sausage, Ricotta, Homemade Sauce.", veg: false },
    ],
  },
  {
    title: "Sides / Risotto",
    items: [
      { name: "Mushroom Risotto", price: "$9", veg: false },
      { name: "House Risotto", price: "$10", veg: true },
      { name: "Grilled Chicken", price: "$6", veg: false },
      { name: "Grilled Shrimp", price: "$9", veg: false },
      { name: "Lobster Tail", price: "$28", veg: false },
      { name: "Olive Oil and Herbs", price: "$4", veg: true },
      { name: "Garlic Brussels Sprouts", price: "$9", veg: true },
      { name: "Parmesan Crusted Fries", price: "$7", veg: true },
    ],
  },
  {
    title: "Seafood Entrees",
    items: [
      { name: "Frutti di Mari", desc: "Shrimp, Mussels, Clams, Salmon, Scallops, Linguine Pasta, Marinara Sauce.", price: "$35", veg: false },
      { name: "Shrimp Scampi", desc: "Basil, Garlic, Linguine Pasta, Sherry Wine Lemon Sauce.", price: "$28", veg: false },
      { name: "Shrimp Creamy Pesto", desc: "With Tomatoes and Shaved Asparagus over Linguine Al Pesto.", price: "$29", veg: false },
      { name: "Vongole", desc: "Clams, Linguine Pasta, White Wine Sauce.", price: "$26", veg: false },
      { name: "Lobster Ravioli", desc: "Shaved Asparagus, Shrimp, Creamy Lobster Sauce.", price: "$30", veg: false },
      { name: "Shrimp Diabolo", desc: "Spicy Garlic Marinara Sauce, Basil, Linguine Pasta.", price: "$28", veg: false, spicy: true },
    ],
  },
  {
    title: "House Specials",
    premium: true,
    items: [
      { name: "Aragosta", desc: "Poached Lobster Tail and Shrimp over Creamy Lobster Fettuccine, Shaved Asparagus and Roasted Red Peppers.", price: "$46", veg: false },
      { name: "Tour of Italy", desc: "A Delightful Taste Through Italy's Most Beloved Classics: Lasagna, Chicken Parmesan and Fettuccine Alfredo.", price: "$28", veg: false },
      { name: "Sea Bass", desc: "Over House Risotto, Beurre Blanc Sauce.", price: "$48", veg: false },
      { name: "Rack of Lamb", desc: "Pistachio Crusted Pan Seared over House Risotto, Raspberry Brandy Reduction.", price: "$58", veg: false },
      { name: "AMORE Chicken", desc: "Crispy Chicken, Shrimp, Spinach, Canadian Bacon, Linguine Pasta, White Creamy Sauce.", price: "$28", veg: false },
    ],
  },
];

/* ─────── Components ─────── */

function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-12 md:my-16">
      <div className="h-px flex-1 max-w-[120px] bg-[#C5A059]/40" />
      <Wine className="h-4 w-4 text-[#C5A059]" />
      <div className="h-px flex-1 max-w-[120px] bg-[#C5A059]/40" />
    </div>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-8">
      <h2
        className="text-2xl md:text-3xl text-[#2D2926] tracking-wide"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#C5A059] text-sm font-semibold mt-1 uppercase tracking-[0.1em]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ─────── Page ─────── */

export default function MenuPage() {
  const [vegOnly, setVegOnly] = useState(false);

  return (
    <>
      {/* Back link */}
      <div className="mx-auto max-w-5xl px-6 pt-28 pb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.1em] text-[#2D2926]/50 hover:text-[#C5A059] transition-colors"
        >
          <ChevronLeft className="h-3 w-3" /> Back to Home
        </Link>
      </div>

      {/* Header */}
      <section className="pb-8">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-[#C5A059] text-xs uppercase tracking-[0.2em] mb-3">
            Our Menu
          </p>
          <h1
            className="text-3xl md:text-5xl text-[#2D2926] mb-4 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Italian Craft
          </h1>
          <p className="text-[#2D2926]/60 text-sm max-w-md mx-auto">
            Time-honored recipes, hand-selected ingredients — every dish tells a story.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* Dietary toggle */}
      <div className="mx-auto max-w-5xl px-6 mb-8">
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => setVegOnly(!vegOnly)}
            className={`flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.1em] border transition-all duration-300 ${
              vegOnly
                ? "bg-[#2E7D32] text-white border-[#2E7D32]"
                : "border-[#2D2926]/20 text-[#2D2926]/60 hover:border-[#2E7D32] hover:text-[#2E7D32]"
            }`}
            aria-label="Toggle vegetarian filter"
          >
            <Leaf className="h-3.5 w-3.5" />
            {vegOnly ? "Showing Vegetarian" : "Show Vegetarian Only"}
          </button>
        </div>
      </div>

      {/* Menu sections */}
      <div className="mx-auto max-w-5xl px-6 pb-24">
        {menuData.map((section, sIdx) => {
          const filtered = vegOnly ? section.items.filter((i) => i.veg) : section.items;
          if (filtered.length === 0) return null;

          return (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {/* Section title */}
              <SectionTitle title={section.title} subtitle={section.subtitle} />

              {/* Items grid */}
              <div className={`grid gap-4 md:grid-cols-2 ${section.premium ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
                {filtered.map((item) => (
                  <div
                    key={item.name}
                    className={`p-5 ${
                      section.premium
                        ? "bg-[#FFF5E6] border border-[#C5A059]/20"
                        : section.title === "Bambinos"
                          ? "bg-[#FFFBF0] border border-[#C5A059]/10 text-center col-span-full md:col-span-2"
                          : "bg-[#FFFBF0] border border-[#C5A059]/10"
                    }`}
                  >
                    {/* Name + Price row */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <h3
                          className="text-[#2D2926] font-semibold text-sm md:text-base truncate"
                          style={{ fontFamily: "var(--font-playfair)" }}
                        >
                          {item.name}
                        </h3>
                        {item.veg && (
                          <Leaf
                            className="h-3.5 w-3.5 flex-shrink-0 text-[#2E7D32]"
                            aria-label="Vegetarian"
                          />
                        )}
                        {item.spicy && (
                          <span className="text-[#B22222] text-sm flex-shrink-0" role="img" aria-label="Spicy">
                            🌶️
                          </span>
                        )}
                      </div>

                      {/* Price */}
                      <span className="text-[#C5A059] font-semibold text-sm flex-shrink-0">
                        {item.price}
                        {item.priceSmall && `$${item.priceSmall.replace("$", "")} / $${item.priceLarge?.replace("$", "")}`}
                        {item.priceChicken && (
                          <span className="text-[#2D2926]/50 font-normal text-xs ml-1">
                            Chicken {item.priceChicken} | Veal {item.priceVeal}
                          </span>
                        )}
                      </span>
                    </div>

                    {/* Description */}
                    {item.desc && (
                      <p className="text-[#2D2926]/50 text-xs md:text-sm mt-1.5 leading-relaxed">
                        {item.desc}
                      </p>
                    )}

                    {/* Pizza size labels */}
                    {item.priceSmall && (
                      <p className="text-[#2D2926]/40 text-xs mt-1">
                        Small 12&quot; &middot; Large 16&quot;
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Divider between sections */}
              <SectionDivider />
            </motion.div>
          );
        })}

        {/* Pizza toppings note */}
        <div className="text-center mt-8 mb-12">
          <p className="text-[#2D2926]/50 text-xs italic">
            Pizza Toppings: Pepperoni &middot; Mushrooms &middot; Black Olives &middot; Jalapeño &middot; Red Bell Pepper &middot; Hamburger &middot; Sausage &middot; Canadian Bacon &middot; Pineapple &middot; Onions
          </p>
          <p className="text-[#2D2926]/40 text-xs mt-3 max-w-md mx-auto leading-relaxed">
            Consuming raw or undercooked meats, seafood, or shellfish may increase your risk of foodborne illness.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="tel:+14174292527"
            className="inline-block px-10 py-3.5 text-sm uppercase tracking-[0.12em] border border-[#C5A059] text-[#2D2926] hover:bg-[#B22222] hover:text-white hover:border-[#B22222] transition-all duration-300"
          >
            Book a Table
          </a>
        </div>
      </div>
    </>
  );
}
