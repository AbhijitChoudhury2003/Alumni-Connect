"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, LogOut, LayoutDashboard, Search, Briefcase, Users, MessageSquare } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import Logo from "@/components/ui/Logo";

export default function TopNavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: session, status } = useSession();

  const getLinks = () => {
    return [];
  };

  const navLinks = getLinks();

  return (
    <nav className="bg-white/80 dark:bg-background/80 backdrop-blur-xl fixed top-0 w-full z-50 border-b border-outline-variant/30 shadow-sm transition-all duration-300">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-20 w-full max-w-container-max mx-auto">
        
        {/* Logo */}
        <Link href="/" className="hover:opacity-90 transition-opacity">
          <Logo width={36} height={36} />
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <Link 
              key={idx} 
              href={link.href} 
              className="text-on-surface-variant hover:text-primary font-medium text-sm transition-colors cursor-pointer active:scale-95 duration-200 flex items-center gap-2"
            >
              {link.icon && <link.icon size={16} />}
              {link.label}
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          {status === "authenticated" ? (
            <>
              <Link href={`/${session.user.role.toLowerCase()}/dashboard`} className="hidden md:flex bg-primary/10 text-primary font-bold text-sm px-4 py-2 rounded-lg hover:bg-primary/20 transition-colors items-center gap-2">
                <LayoutDashboard size={18} /> Dashboard
              </Link>
              <button onClick={() => signOut({ callbackUrl: '/' })} className="text-on-surface-variant hover:bg-surface-variant px-3 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium">
                <LogOut size={18} /> <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hidden md:flex text-on-surface-variant hover:text-primary font-semibold text-sm transition-colors">
                Log In
              </Link>
              <Link href="/register" className="bg-primary text-primary-foreground text-sm font-bold px-6 py-2.5 rounded-lg hover:opacity-90 shadow-md transition-all active:scale-95">
                Join Network
              </Link>
            </>
          )}
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-on-surface p-2 hover:bg-surface-variant rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-background border-b border-outline-variant/30 py-4 px-4 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link, idx) => (
             <Link key={idx} href={link.href} className="text-on-surface text-base font-medium flex items-center gap-3 p-2 hover:bg-surface-variant rounded-lg">
               {link.icon && <link.icon size={20} className="text-primary" />}
               {link.label}
             </Link>
          ))}
          {status !== "authenticated" && (
            <Link href="/login" className="text-primary text-base font-bold p-2 mt-2 border-t border-outline-variant/30">Log In</Link>
          )}
        </div>
      )}
    </nav>
  );
}
