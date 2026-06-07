"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  MessageSquare, 
  Mail, 
  Settings,
  Menu,
  Bell,
  Bot,
  Calendar,
  Globe,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User as UserIcon
} from "lucide-react";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import Logo from "@/components/ui/Logo";

export default function DashboardLayout({ children, role = "student" }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const getLinks = () => {
    const links = [
      { name: "Dashboard", href: `/${role}/dashboard`, icon: LayoutDashboard },
      { name: "Alumni Directory", href: `/${role}/directory`, icon: Users },
      { name: "Mentorship", href: `/${role}/mentorship`, icon: MessageSquare },
      { name: "Jobs", href: `/${role}/jobs`, icon: Briefcase },
      { name: "Events", href: `/${role}/events`, icon: Calendar },
      { name: "Messages", href: `/${role}/messages`, icon: Mail },
    ];
    if (role === "student" || role === "alumni") {
      links.push({ name: "AI Assistant", href: `/${role}/assistant`, icon: Bot });
    }
    return links;
  };

  const navLinks = getLinks();

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-surface-bright dark:bg-background border-r border-outline-variant/30 shadow-sm relative">
      {/* Header */}
      <div className={`p-4 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        {!isCollapsed ? (
          <Link href="/">
             <Logo width={28} height={28} className="scale-90 origin-left" />
          </Link>
        ) : (
          <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-bold">
            AC
          </div>
        )}
      </div>

      {/* Collapse Toggle (Desktop only) */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="hidden lg:flex absolute -right-3 top-6 w-6 h-6 bg-surface border border-outline-variant rounded-full items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors z-50 shadow-sm"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-1 custom-scrollbar">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
          
          return (
            <Link 
              key={link.name} 
              href={link.href}
              title={isCollapsed ? link.name : ""}
              className={`flex items-center rounded-lg transition-all duration-200 group ${
                isCollapsed ? 'justify-center p-3' : 'px-3 py-2.5 gap-3'
              } ${
                isActive 
                  ? "bg-primary/10 text-primary font-semibold" 
                  : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
              }`}
            >
              <Icon size={isCollapsed ? 22 : 18} className={`${isActive ? 'text-primary' : 'text-on-surface-variant group-hover:text-on-surface'}`} />
              {!isCollapsed && (
                <span className="text-sm">{link.name}</span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Profile & Settings (Bottom) */}
      <div className="p-3 border-t border-outline-variant/30 flex flex-col gap-1">
        <Link 
          href={`/${role}/profile`}
          title={isCollapsed ? "My Profile" : ""}
          className={`flex items-center rounded-lg transition-all duration-200 group ${
            isCollapsed ? 'justify-center p-3' : 'px-3 py-2.5 gap-3'
          } ${
            pathname.includes('/profile')
              ? "bg-primary/10 text-primary font-semibold" 
              : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
          }`}
        >
          <UserIcon size={isCollapsed ? 22 : 18} />
          {!isCollapsed && <span className="text-sm">My Profile</span>}
        </Link>
        
        {/* User Profile Dropdown / Logout Trigger */}
        <div className={`mt-2 flex items-center rounded-xl border border-outline-variant/30 bg-surface p-2 transition-colors ${
          isCollapsed ? 'justify-center' : 'gap-3'
        }`}>
          <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
             <UserIcon size={16} />
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-on-surface truncate">
                {session?.user?.name || "User Profile"}
              </p>
              <p className="text-xs text-on-surface-variant truncate capitalize">
                {role} Account
              </p>
            </div>
          )}
          {!isCollapsed && (
            <button 
              onClick={() => signOut({ callbackUrl: '/' })}
              className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-md transition-colors"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const isMessagesPage = pathname.includes('/messages');

  return (
    <div className="bg-background text-on-background font-sans w-full min-h-screen flex h-screen overflow-hidden">
      
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:block transition-all duration-300 ease-in-out h-screen z-40 flex-shrink-0 ${
        isCollapsed ? 'w-[80px]' : 'w-[260px]'
      }`}>
        <SidebarContent />
      </aside>

      {/* Mobile Top Header (Only visible on mobile) */}
      <div className="lg:hidden fixed top-0 w-full h-16 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 z-40 flex justify-between items-center px-4">
        <div className="flex items-center gap-3">
          <button onClick={() => setIsMobileMenuOpen(true)} className="text-on-surface p-1 hover:bg-surface-variant rounded-md">
            <Menu size={24} />
          </button>
          <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-sm">
            AC
          </div>
        </div>
        <div className="flex items-center gap-3">
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="w-[280px] h-full bg-surface relative shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 flex flex-col min-w-0 h-screen bg-[#F9FAFB] dark:bg-[#0A0A0A] ${isMessagesPage ? 'overflow-hidden' : 'overflow-y-auto'}`}>
        {/* Mobile spacing */}
        <div className="h-16 lg:hidden shrink-0" />
        
        {/* Content Container */}
        <div className={`flex-1 w-full h-full ${isMessagesPage ? 'flex flex-col m-0 p-0 overflow-hidden' : 'max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8'}`}>
          {children}
        </div>
      </main>
      
    </div>
  );
}
