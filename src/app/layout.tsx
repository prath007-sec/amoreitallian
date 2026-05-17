import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AMORE Italian Restaurant & Bar | Springfield, MO",
    template: "%s | AMORE Italian",
  },
  description:
    "Experience authentic Italian cuisine at AMORE Italian Restaurant & Bar in Springfield, Missouri. Handcrafted pastas, premium steaks, and fine wines in an elegant atmosphere.",
  metadataBase: new URL("https://amoreitalian.com"),
  openGraph: {
    title: "AMORE Italian Restaurant & Bar",
    description:
      "Experience authentic Italian cuisine in Springfield, Missouri. Handcrafted pastas, premium steaks, and fine wines.",
    siteName: "AMORE Italian Restaurant & Bar",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
