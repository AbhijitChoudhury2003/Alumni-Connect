"use client";

import { useState, useEffect } from "react";
import { Search, MapPin, Briefcase, Mail, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";

export default function DirectoryPage() {
  const [alumni, setAlumni] = useState([]);
  const [filteredAlumni, setFilteredAlumni] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDirectory() {
      try {
        const res = await fetch("/api/directory");
        const data = await res.json();
        setAlumni(data);
        setFilteredAlumni(data);
      } catch (err) {
        console.error("Failed to fetch directory:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchDirectory();
  }, []);

  // Real-time search filtering
  useEffect(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) {
      setFilteredAlumni(alumni);
      return;
    }
    
    const results = alumni.filter(profile => {
      const name = profile.user?.name?.toLowerCase() || "";
      const company = profile.company?.toLowerCase() || "";
      const jobTitle = profile.jobTitle?.toLowerCase() || "";
      const skills = profile.skills?.join(" ").toLowerCase() || "";
      const bio = profile.bio?.toLowerCase() || "";
      
      return (
        name.includes(query) ||
        company.includes(query) ||
        jobTitle.includes(query) ||
        skills.includes(query) ||
        bio.includes(query)
      );
    });
    
    setFilteredAlumni(results);
  }, [searchQuery, alumni]);

  return (
    <>
      <div className="mb-8">
        <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface mb-2">Alumni Directory</h1>
        <p className="text-body-lg font-body-lg text-on-surface-variant">Connect, collaborate, and grow with the global alumni network.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-gutter items-start">
        {/* Main Grid Area */}
        <div className="flex-1 w-full">
          {/* Toolbar */}
          <div className="mb-8 space-y-6">
            <div className="relative w-full shadow-sm rounded-xl overflow-hidden border border-outline-variant/30 bg-white p-1 flex items-center">
              <Search className="ml-4 text-outline" size={20} />
              <input 
                className="flex-1 border-none focus:ring-0 bg-transparent py-3 px-4 text-body-lg outline-none" 
                placeholder="Search by name, company, skills, or job title..." 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                onClick={() => {}} // Search is real-time via useEffect
                className="bg-primary text-on-primary px-8 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors mr-1">
                Search Directory
              </button>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-body-md text-on-surface-variant">Showing <span className="font-bold text-on-surface">{filteredAlumni.length}</span> alumni results</p>
              <div className="flex items-center gap-2">
                <span className="text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Sort by</span>
                <select className="bg-surface-container-low border border-outline-variant/30 rounded-lg py-1.5 px-3 text-body-md outline-none focus:ring-2 focus:ring-primary/20">
                  <option>Relevance</option>
                  <option>Newest Members</option>
                  <option>Class Year</option>
                </select>
              </div>
            </div>
          </div>

          {/* Alumni Cards Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {loading ? (
              <div className="col-span-1 xl:col-span-2 flex justify-center py-12">
                <Loader2 className="animate-spin text-primary" size={32} />
              </div>
            ) : filteredAlumni.length === 0 ? (
              <p className="col-span-1 xl:col-span-2 text-center text-on-surface-variant py-8">No alumni found matching "{searchQuery}".</p>
            ) : (
              filteredAlumni.map((profile) => (
                <div key={profile._id} className="bg-white rounded-xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0px_10px_30px_rgba(0,0,0,0.08)] hover:-translate-y-[2px] transition-all p-6 flex flex-col gap-4 relative overflow-hidden">
                  {profile.isVerified && <div className="absolute top-0 left-0 w-1 h-full bg-secondary"></div>}
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-xl bg-gray-200 flex items-center justify-center font-bold text-gray-500 shadow-sm">
                      {profile.user?.name?.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div>
                        <h3 className="text-title-md font-bold text-on-surface flex items-center gap-1">
                          {profile.user?.name} 
                          {profile.isVerified && <CheckCircle2 size={18} className="text-secondary" fill="currentColor" stroke="white" />}
                        </h3>
                        <p className="text-label-md font-semibold text-primary uppercase">{profile.user?.role || "Alumni"}</p>
                      </div>
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center gap-2 text-body-md text-on-surface">
                          <Briefcase size={16} className="text-outline" /> {profile.jobTitle} @ {profile.company}
                        </div>
                        <div className="flex items-center gap-2 text-body-md text-on-surface-variant">
                          <MapPin size={16} className="text-outline" /> {profile.location || "Global"}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="text-label-md font-bold text-on-surface-variant uppercase tracking-tighter">Key Skills</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {profile.skills?.map((skill, i) => (
                          <span key={i} className="px-2 py-0.5 bg-surface-container-high rounded text-label-md text-on-surface-variant">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-outline-variant/20 flex gap-3">
                    <Link href={`/student/directory/${profile._id}`} className="flex-1 bg-primary text-on-primary py-2 rounded-lg font-medium hover:bg-primary/90 transition-all text-center">
                      View Profile
                    </Link>
                    <Link href={`/student/messages`} className="px-3 border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all flex items-center justify-center">
                      <Mail size={20} />
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}
