import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/app/components/StoreProvider";
import SiteShell from "@/app/components/SiteShell";
import CustomCursor from "@/app/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aurea Studio | Alta Joyería & Oro de Inversión",
  description: "Fabricantes de joyería en Oro Sólido 18K/24K y Plata 925. Diseño de autor, metales eternos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-black selection:bg-black selection:text-white">
        <CustomCursor />
        <StoreProvider>
          <SiteShell>
            {children}
          </SiteShell>
        </StoreProvider>
      </body>
    </html>
  );
}
