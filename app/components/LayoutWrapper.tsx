"use client"; // Client component zaroori hai URL detect karne ke liye

import { usePathname } from "next/navigation";
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";


export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Wo saare paths jin par aap Navbar/Footer NAHI dikhana chahte
  const hideOnPaths = ["/signup", "/login","/forgot-password", "/reset-password"];
  
  // Check kardo ke kya maujooda path hideOnPaths mein hai?
  const shouldHide = hideOnPaths.some(path => pathname.startsWith(path));

  return (
    <>
      {!shouldHide && <Navbar/>}
      <main className="flex-grow">
        {children}
      </main>
      {!shouldHide && <Footer/>}
    </>
  );
}