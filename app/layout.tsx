import type { Metadata } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import PageLoader from "@/components/PageLoader";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Casa & Tierra · Portal Inmobiliario",
  description:
    "Selección curada de propiedades residenciales y comerciales en la Ciudad de México y destinos seleccionados de la República.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={cn(syne.variable, inter.variable, jetbrainsMono.variable)}>
      <body className="antialiased font-body bg-[#FAFAF7]">
        <PageLoader>{children}</PageLoader>
      </body>
    </html>
  );
}
