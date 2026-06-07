"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { School, Book, ArrowRight } from "lucide-react";
import Logo from "@/components/ui/Logo";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("alumni");
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleNext = () => setStep(2);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: role.charAt(0).toUpperCase() + role.slice(1), // Capitalize role
        }),
      });

      if (res.ok) {
        alert(`Registered successfully as ${role}! Please log in.`);
        router.push("/login");
      } else {
        const data = await res.json();
        setError(data.message || "Registration failed");
      }
    } catch (err) {
      setError("An error occurred during registration");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-background text-on-background min-h-[calc(100vh-64px)] flex flex-col items-center justify-center relative overflow-x-hidden">
      {/* Decorative Ambient Background Elements */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[60%] rounded-full bg-primary/5 blur-[120px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[40%] h-[50%] rounded-full bg-secondary/5 blur-[100px] pointer-events-none -z-10"></div>
      
      <div className="w-full max-w-3xl px-margin-mobile md:px-margin-desktop py-12 z-10">
        {/* Brand Header */}
        <div className="flex flex-col items-center justify-center mb-12 gap-4">
          <Logo width={48} height={48} className="scale-125 mb-2" />
          <p className="text-body-lg font-medium text-muted-foreground mt-2 text-center">Join the university portal to connect, mentor, and grow.</p>
        </div>

        {/* Registration Container */}
        <div className="glass-panel rounded-xl p-6 md:p-10 w-full relative overflow-hidden">
          
          {/* Progress Stepper */}
          <div className="flex justify-between items-center mb-10 relative">
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-outline-variant/30 -z-10 -translate-y-1/2"></div>
            
            <div className="flex flex-col items-center bg-white px-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 font-title-md text-title-md bg-white ${step >= 1 ? 'border-primary bg-primary/5 text-primary' : 'border-outline-variant text-on-surface-variant'}`}>1</div>
              <span className={`mt-2 font-label-md text-label-md ${step >= 1 ? 'text-primary' : 'text-on-surface-variant'}`}>Role</span>
            </div>
            
            <div className="flex flex-col items-center bg-white px-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 font-title-md text-title-md bg-white ${step >= 2 ? 'border-primary bg-primary/5 text-primary' : 'border-outline-variant text-on-surface-variant'}`}>2</div>
              <span className={`mt-2 font-label-md text-label-md ${step >= 2 ? 'text-primary' : 'text-on-surface-variant'}`}>Details</span>
            </div>
          </div>

          {/* Step 1 Content */}
          {step === 1 && (
            <div className="animate-in fade-in zoom-in duration-300">
              <div className="mb-8 text-center">
                <h2 className="font-title-md text-title-md text-on-surface mb-2">Select Your Role</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">Tell us how you are affiliated with the university.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="cursor-pointer group relative">
                  <input type="radio" name="role" value="alumni" className="peer sr-only" checked={role === "alumni"} onChange={() => setRole("alumni")} />
                  <div className="h-full border border-outline-variant rounded-xl p-6 hover:shadow-sm transition-all duration-300 peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:ring-1 peer-checked:ring-primary flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-4 text-primary group-hover:scale-105 transition-transform">
                      <School size={32} />
                    </div>
                    <h3 className="font-title-md text-title-md text-on-surface mb-2">Alumni</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">I have graduated and want to connect, mentor, or explore opportunities.</p>
                  </div>
                </label>
                
                <label className="cursor-pointer group relative">
                  <input type="radio" name="role" value="student" className="peer sr-only" checked={role === "student"} onChange={() => setRole("student")} />
                  <div className="h-full border border-outline-variant rounded-xl p-6 hover:shadow-sm transition-all duration-300 peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:ring-1 peer-checked:ring-primary flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-4 text-primary group-hover:scale-105 transition-transform">
                      <Book size={32} />
                    </div>
                    <h3 className="font-title-md text-title-md text-on-surface mb-2">Student</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">I am currently enrolled and seeking mentorship or career guidance.</p>
                  </div>
                </label>
              </div>
              
              <div className="mt-10 flex justify-end">
                <button 
                  onClick={handleNext}
                  className="bg-primary hover:bg-primary/90 text-on-primary font-label-md text-label-md px-6 py-3 rounded-lg transition-colors flex items-center gap-2 shadow-sm"
                >
                  Continue to Details
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* Step 2 Content */}
          {step === 2 && (
            <div className="animate-in slide-in-from-right-8 duration-300">
              <div className="mb-8 text-center">
                <h2 className="font-title-md text-title-md text-on-surface mb-2">Account Details</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">Set up your {role} profile.</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-5 max-w-md mx-auto">
                {error && (
                  <div className="bg-error-container text-on-error-container p-3 rounded-lg text-body-md font-body-md mb-4 text-center">
                    {error}
                  </div>
                )}
                
                <div>
                  <label className="block text-label-md font-label-md text-on-surface-variant mb-1">Full Name</label>
                  <input
                    className="w-full px-4 py-2 border border-outline-variant rounded bg-surface text-body-md focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-label-md font-label-md text-on-surface-variant mb-1">Email Address</label>
                  <input
                    className="w-full px-4 py-2 border border-outline-variant rounded bg-surface text-body-md focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-label-md font-label-md text-on-surface-variant mb-1">Password</label>
                  <input
                    className="w-full px-4 py-2 border border-outline-variant rounded bg-surface text-body-md focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
                
                <div className="mt-8 flex justify-between">
                  <button 
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-primary font-label-md text-label-md px-6 py-3 rounded-lg hover:bg-primary/5 transition-colors"
                  >
                    Back
                  </button>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="bg-primary hover:bg-primary/90 text-on-primary font-label-md text-label-md px-6 py-3 rounded-lg transition-colors flex items-center gap-2 shadow-sm disabled:opacity-50"
                  >
                    {loading ? "Registering..." : "Complete Registration"}
                  </button>
                </div>
              </form>
            </div>
          )}
          
        </div>
        
        {/* Login Link */}
        <div className="mt-8 text-center">
          <p className="font-body-md text-body-md text-on-surface-variant">
            Already have an account? <Link href="/login" className="text-primary hover:underline font-medium">Sign in here</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
