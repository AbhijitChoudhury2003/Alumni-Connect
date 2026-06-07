"use client";

import { useState } from "react";
import { signIn, getSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, EyeOff, Eye, Briefcase, UserCircle } from "lucide-react";
import Logo from "@/components/ui/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState("Alumni");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (res.error) {
      setError(res.error);
    } else {
      // Redirect based on actual role from session
      const session = await getSession();
      const userRole = session?.user?.role || "Student";
      
      if (userRole === "Admin") router.push("/admin/dashboard");
      else if (userRole === "Alumni") router.push("/alumni/dashboard");
      else router.push("/student/dashboard");
    }
  };

  return (
    <main className="flex-1 flex items-center justify-center p-margin-mobile md:p-margin-desktop z-10 relative bg-surface-bright min-h-[calc(100vh-64px)]">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] rounded-full bg-gradient-radial from-primary/10 to-transparent blur-3xl opacity-60"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-radial from-secondary/10 to-transparent blur-3xl opacity-60"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo Header */}
        <div className="flex flex-col items-center justify-center mb-8 gap-4">
          <Logo width={48} height={48} className="scale-125 mb-2" />
          <p className="text-body-lg font-medium text-muted-foreground mt-2 text-center">Welcome back. Please log in to your account.</p>
        </div>
        
        {/* Login Card */}
        <div className="glass-panel rounded-xl overflow-hidden p-6 md:p-8">
          {error && (
            <div className="bg-error-container text-on-error-container p-3 rounded-md mb-4 text-sm">
              {error}
            </div>
          )}
          
          {/* Role Tabs */}
          <div className="flex bg-surface-container-low rounded-lg p-1 mb-8">
            {["Alumni", "Student", "Admin"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRole(tab)}
                className={`flex-1 text-label-md font-label-md py-2 px-4 rounded transition-all ${
                  role === tab
                    ? "bg-surface shadow-sm text-primary font-semibold"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          {/* Form */}
          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="block text-label-md font-label-md text-on-surface-variant mb-1" htmlFor="email">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
                  <Mail size={20} />
                </span>
                <input
                  className="w-full pl-10 pr-4 py-2 border border-outline-variant rounded bg-surface text-body-md focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-label-md font-label-md text-on-surface-variant mb-1" htmlFor="password">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
                  <Lock size={20} />
                </span>
                <input
                  className="w-full pl-10 pr-10 py-2 border border-outline-variant rounded bg-surface text-body-md focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-outline hover:text-on-surface transition-colors"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center">
                <input className="h-4 w-4 text-primary focus:ring-primary border-outline-variant rounded cursor-pointer" id="remember-me" name="remember-me" type="checkbox" />
                <label className="ml-2 block text-label-md font-label-md text-on-surface-variant cursor-pointer" htmlFor="remember-me">
                  Remember me
                </label>
              </div>
              <div className="text-label-md font-label-md">
                <Link href="#" className="font-semibold text-primary hover:text-on-primary-fixed-variant transition-colors">Forgot password?</Link>
              </div>
            </div>
            
            <div className="pt-2">
              <button
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg text-body-md font-semibold text-on-primary bg-primary-container hover:bg-on-primary-fixed-variant hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all active:scale-[0.98]"
                type="submit"
              >
                Sign In
              </button>
            </div>
          </form>
          
          {/* Divider */}
          <div className="mt-8 mb-6 relative">
            <div aria-hidden="true" className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-outline-variant/30"></div>
            </div>
            <div className="relative flex justify-center text-label-md font-label-md">
              <span className="px-2 bg-surface-bright text-outline">Or continue with</span>
            </div>
          </div>
          
          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center px-4 py-2 border border-outline-variant rounded-lg shadow-sm bg-surface text-body-md font-semibold text-on-surface hover:bg-surface-container-low transition-colors active:scale-[0.98]" type="button">
              <Briefcase size={20} className="text-[#0A66C2] mr-2" />
              LinkedIn
            </button>
            <button className="flex items-center justify-center px-4 py-2 border border-outline-variant rounded-lg shadow-sm bg-surface text-body-md font-semibold text-on-surface hover:bg-surface-container-low transition-colors active:scale-[0.98]" type="button">
              <UserCircle size={20} className="text-[#EA4335] mr-2" />
              Google
            </button>
          </div>
        </div>
        
        <p className="text-center text-label-md font-label-md text-on-surface-variant mt-8">
          Don't have an account? <Link className="font-semibold text-primary hover:underline" href="/register">Request access</Link>
        </p>
      </div>
    </main>
  );
}
