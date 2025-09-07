import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Achara Restaurant - Modern Thai Cuisine",
  description: "Experience authentic Northern Thai cuisine with modern techniques. Fresh ingredients, charcoal grilling, and exceptional flavors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-inter antialiased`}
      >
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
