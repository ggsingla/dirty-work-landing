import type { Metadata } from "next";
import "./globals.css";
import { Figtree, Gabarito } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BRAND } from "@/constant/brand";


const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
})

const gabarito = Gabarito({
  subsets: ['latin'],
  variable: '--font-gabarito',
})

export const metadata: Metadata = {
  title: `${BRAND.name} - Fresh Laundry, 4-Hour Turnaround`,
  description: `${BRAND.tagline} Premium laundry service with 4-hour turnaround. Save with membership, service for individuals and businesses in Austin and Houston.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${figtree.variable} ${gabarito.variable} antialiased font-sans bg-background text-foreground min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

