import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Components Import kar rahe hain
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import LayoutWrapper from "./components/LayoutWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BigLou's Optimizer - Boost Your PC",
  description: "Ultimate PC Optimizer and FPS Booster",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
     <html lang="en">
      <body className={`${inter.className} bg-[#0a0a0a] text-white min-h-screen flex flex-col`}>
        {/* Ab hum Navbar aur Footer yahan direct nahi balkay Wrapper ke zariye manage karenge */}
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}