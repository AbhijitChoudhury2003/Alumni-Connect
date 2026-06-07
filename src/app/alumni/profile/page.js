"use client";

import { useState, useEffect } from "react";
import { User, Briefcase, MapPin, Code, Save, CheckCircle2, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    jobTitle: "",
    location: "Global",
    skills: "",
    bio: ""
  });

  useEffect(() => {
    async function fetchProfile() {
      if (!session?.user) return;
      try {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const data = await res.json();
          setFormData({
            name: data.user?.name || session.user.name || "",
            company: data.company || "",
            jobTitle: data.jobTitle || "",
            location: data.location || "Global",
            skills: data.skills ? data.skills.join(", ") : "",
            bio: data.bio || ""
          });
        }
      } catch (err) {
        console.error("Failed to fetch profile", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [session]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSaved(true);
        // Force session update if name changed so layout reflects it
        if (session?.user?.name !== formData.name) {
          await update({ name: formData.name });
        }
      }
    } catch (err) {
      console.error("Failed to update profile", err);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={40} /></div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-headline-lg font-headline-lg text-on-surface mb-2">My Profile</h1>
        <p className="text-body-lg text-on-surface-variant">Manage your directory presence and networking details.</p>
      </div>

      <div className="bg-white rounded-2xl border border-outline-variant/30 shadow-sm p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="flex items-center gap-6 pb-6 border-b border-outline-variant/30">
            <div className="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-3xl shrink-0">
              {formData.name.substring(0, 2).toUpperCase() || "ME"}
            </div>
            <div>
              <h3 className="text-title-lg font-bold text-on-surface">Profile Picture</h3>
              <p className="text-body-sm text-on-surface-variant mb-3">Your initials will be shown by default.</p>
              <button type="button" className="px-4 py-2 bg-surface-container hover:bg-surface-container-high rounded-lg text-label-md font-semibold transition-colors">
                Upload Photo
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-label-md font-bold text-on-surface flex items-center gap-2">
                <User size={16} className="text-primary" /> Full Name
              </label>
              <input 
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl py-3 px-4 text-body-lg text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-label-md font-bold text-on-surface flex items-center gap-2">
                <MapPin size={16} className="text-primary" /> Location
              </label>
              <input 
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl py-3 px-4 text-body-lg text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-label-md font-bold text-on-surface flex items-center gap-2">
                <Briefcase size={16} className="text-primary" /> Company
              </label>
              <input 
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. Acme Corp"
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl py-3 px-4 text-body-lg text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-label-md font-bold text-on-surface flex items-center gap-2">
                <Briefcase size={16} className="text-primary" /> Job Title
              </label>
              <input 
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                placeholder="e.g. Senior Software Engineer"
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl py-3 px-4 text-body-lg text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-label-md font-bold text-on-surface flex items-center gap-2">
              <Code size={16} className="text-primary" /> Key Skills (Comma separated)
            </label>
            <input 
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g. React, Python, Product Management"
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl py-3 px-4 text-body-lg text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-label-md font-bold text-on-surface">About Me / Bio</label>
            <textarea 
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="4"
              placeholder="Share a brief overview of your professional background..."
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl py-3 px-4 text-body-lg text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all custom-scrollbar"
            ></textarea>
          </div>

          <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between">
            <div>
              {saved && (
                <span className="flex items-center gap-2 text-secondary font-medium text-body-md animate-in fade-in">
                  <CheckCircle2 size={18} /> Profile updated successfully
                </span>
              )}
            </div>
            <button 
              type="submit"
              disabled={isSaving}
              className="flex items-center gap-2 bg-primary text-on-primary px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-sm active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <Save size={18} /> {isSaving ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
