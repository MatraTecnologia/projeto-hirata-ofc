import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Marcos Hirata — Plano Estratégico de Crescimento Digital",
  description:
    "One Page Strategy: posicionamento, aquisição de pacientes e crescimento previsível para tornar Marcos Hirata a principal referência em Performance Humana, Emagrecimento Inteligente e Longevidade.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-bg text-ink">{children}</body>
    </html>
  );
}
