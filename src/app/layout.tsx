import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "RasaTani Fresh — Orchard Supply & Neighborhood Cafés",
  description:
    "RasaTani Fresh partners directly with family orchards across Java to supply restaurants, grocers, and kitchens with sun-ripened fruit — and pours the same harvest at our neighborhood cafés.",
  keywords: [
    "RasaTani Fresh",
    "pemasok buah segar",
    "fruit supplier Indonesia",
    "kafe buah",
    "cold-pressed juice",
    "buah lokal",
    "buah impor",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="grain bg-cream font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
