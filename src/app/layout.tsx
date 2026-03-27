import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Mugah Kitchen & Home Designs | Luxury Interior Solutions",
  description: "Bespoke kitchen and home designs tailored to your lifestyle. Excellence in craftsmanship and modern aesthetics.",
  icons: {
    icon: "/logo.png",
  },
};

import { WhatsappFAB } from "@/components/ui/whatsapp-fab";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <WhatsappFAB />
      </body>
    </html>
  );
}

