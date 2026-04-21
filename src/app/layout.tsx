import type { Metadata } from "next";
import { Inter, Exo_2, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import MobileNav from "@/components/MobileNav";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const exo2 = Exo_2({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["italic", "normal"],
  variable: "--font-exo2",
});

export const metadata: Metadata = {
  title: "RM7 GAMING ZONE | Premium Gaming Experience in Hyderabad",
  description: "The ultimate gaming lounge in Tolichowki, Hyderabad. High-end PC gaming, PS5, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jakarta.variable} ${exo2.variable} font-sans antialiased`}>
        {children}
        <MobileNav />
      </body>
    </html>
  );
}
