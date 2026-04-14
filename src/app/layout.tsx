import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/resort/ThemeProvider";
import { NavigationProvider } from "@/components/resort/NavigationContext";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Paradiso Bay Resort | Luxury Tropical Getaway",
  description:
    "Experience the ultimate luxury getaway at Paradiso Bay Resort. Stunning ocean views, world-class amenities, and unforgettable moments await you. Book your perfect escape today.",
  keywords: [
    "luxury resort",
    "tropical getaway",
    "beach resort",
    "ocean view",
    "spa",
    "five star hotel",
    "vacation",
    "Paradiso Bay",
  ],
  authors: [{ name: "Paradiso Bay Resort" }],
  openGraph: {
    title: "Paradiso Bay Resort | Luxury Tropical Getaway",
    description:
      "Experience the ultimate luxury getaway at Paradiso Bay Resort. Stunning ocean views, world-class amenities, and unforgettable moments await you.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <NavigationProvider>{children}</NavigationProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
