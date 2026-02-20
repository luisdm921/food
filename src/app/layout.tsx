import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingCart from "@/components/layout/FloatingCart";
import Providers from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Don Luis Burgers | Las Mejores Hamburguesas de México 🍔",
  description:
    "Hamburguesas artesanales, hot dogs, papas y más. Pide por WhatsApp y recibe en tu casa. Ingredientes frescos y sabor inigualable.",
  keywords:
    "hamburguesas, burgers, hot dogs, comida rápida, fast food, Don Luis, México, delivery, WhatsApp",
  authors: [{ name: "Don Luis Burgers" }],
  creator: "Don Luis Burgers",
  publisher: "Don Luis Burgers",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://www.donluisburgers.mx",
    siteName: "Don Luis Burgers",
    title: "Don Luis Burgers | Las Mejores Hamburguesas 🍔",
    description:
      "Hamburguesas artesanales con ingredientes frescos. Pide por WhatsApp.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": "https://www.donluisburgers.mx",
    name: "Don Luis Burgers",
    description: "Hamburguesas artesanales y comida rápida de calidad",
    url: "https://www.donluisburgers.mx",
    telephone: "+52-844-584-1876",
    servesCuisine: "American, Fast Food",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "México",
      addressCountry: "MX",
    },
  };

  return (
    <html lang="es" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans">
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingCart />
        </Providers>
      </body>
    </html>
  );
}
