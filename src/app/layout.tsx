import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";

export const metadata: Metadata = {
  title: {
    default: "Lumière Estate — Exceptional Properties in Europe",
    template: "%s | Lumière Estate",
  },
  description:
    "Curated selection of ultra-prime villas, penthouses and palaces across the Côte d'Azur, Monaco, Switzerland and beyond. Private viewings by appointment.",
  openGraph: {
    type: "website",
    siteName: "Lumière Estate",
    title: "Lumière Estate — Exceptional Properties in Europe",
    description:
      "Curated selection of ultra-prime villas, penthouses and palaces across Europe's most prestigious addresses.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=90",
        width: 1200,
        height: 630,
        alt: "Lumière Estate — luxury villa",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
