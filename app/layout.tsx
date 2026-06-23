import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import SplashScreen from "@/components/SplashScreen";
import Navigation from "@/components/Navigation";
import AgeGate from "@/components/AgeGate";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tabacalera Alfambra — Cigarros Premium",
  description:
    "No fabricamos puros; custodiamos una tradición artesanal donde la tierra, el fuego y el tiempo se alían para dar vida a piezas únicas.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="min-h-screen bg-brand-dark text-brand-ivory antialiased">
        <AgeGate />
        <SplashScreen />
        <Navigation />
        {children}
      </body>
    </html>
  );
}
