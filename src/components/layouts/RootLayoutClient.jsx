"use client";

import { usePathname } from "next/navigation";
import TopNavBar from "./TopNavBar";
import Footer from "./Footer";

export default function RootLayoutClient({ children }) {
  const pathname = usePathname();
  
  // Dashboard routes should NOT have TopNavBar and Footer
  const isDashboardRoute = pathname.startsWith("/student") || 
                           pathname.startsWith("/alumni") || 
                           pathname.startsWith("/admin");

  return (
    <>
      {!isDashboardRoute && <TopNavBar />}
      <main className={!isDashboardRoute ? "flex-grow pt-20 w-full" : "flex-grow flex w-full h-full"}>
        {children}
      </main>
      {!isDashboardRoute && <Footer />}
    </>
  );
}
