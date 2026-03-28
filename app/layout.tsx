import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

// Load Luxury Fonts
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair" 
});
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter" 
});

export const metadata: Metadata = {
  title: "Achin Bindlish Couture | Modern Modesty",
  description: "Bespoke high-end couture for Dubai, Qatar, and beyond. Experience Silent Luxury.",
  openGraph: {
    images: ['/og-image.jpg'], // This will show beautifully on WhatsApp/Instagram
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-brand-ivory text-brand-onyx antialiased">
        {/* Navigation could go here later */}
        {children}
      </body>
    </html>
  );
}