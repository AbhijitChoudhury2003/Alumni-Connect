"use client";

import { useState, useEffect } from "react";
import { Search, MapPin, Bookmark, Briefcase, DollarSign, Code, GraduationCap, Loader2 } from "lucide-react";

export default function JobBoardPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchJobs() {
      try {
        const res = await fetch("/api/jobs");
        const data = await res.json();
        setJobs(data);
      } catch (err) {
        console.error("Failed to load jobs", err);
      } finally {
        setLoading(false);
      }
    }
    fetchJobs();
  }, []);

  return (
    <>
      {/* Header & Search */}
      <div className="mb-8">
        <h2 className="text-display-lg font-display-lg text-on-surface lg:text-[40px] leading-tight mb-2">Career & Job Board</h2>
        <p className="text-body-lg font-body-lg text-on-surface-variant mb-6">Discover opportunities from the alumni network and partner companies.</p>
        
        <div className="glass-panel rounded-xl p-4 md:p-6 flex flex-col md:flex-row gap-4 items-center border border-outline-variant/30 shadow-[0px_10px_30px_rgba(0,0,0,0.08)] bg-white/70 backdrop-blur-xl">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
            <input 
              type="text" 
              placeholder="Job title, keywords, or company" 
              className="w-full pl-12 pr-4 py-3 bg-white border border-outline-variant rounded-lg text-body-md font-body-md focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
            />
          </div>
          <div className="relative flex-1 w-full">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
            <input 
              type="text" 
              placeholder="City, state, or remote" 
              className="w-full pl-12 pr-4 py-3 bg-white border border-outline-variant rounded-lg text-body-md font-body-md focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
            />
          </div>
          <button className="w-full md:w-auto bg-primary-container text-on-primary px-8 py-3 rounded-lg font-label-md font-bold hover:bg-primary transition-colors whitespace-nowrap shadow-sm">
            Find Jobs
          </button>
        </div>
      </div>

      {/* Tabs & Content Area */}
      <div className="flex flex-col lg:flex-row gap-gutter">
        
        {/* Job Listings */}
        <div className="w-full">
          {/* Tabs */}
          <div className="flex border-b border-outline-variant/30 mb-6">
            <button className="px-6 py-3 text-label-md font-label-md font-semibold text-primary border-b-2 border-primary">
              All Jobs
            </button>
            <button className="px-6 py-3 text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors">
              Saved
            </button>
            <button className="px-6 py-3 text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors">
              Applications
            </button>
          </div>

          {/* Job Cards */}
          <div className="flex flex-col gap-4">
            {loading ? (
              <div className="flex justify-center items-center py-12 text-primary">
                <Loader2 className="animate-spin" size={32} />
              </div>
            ) : jobs.length === 0 ? (
              <p className="text-center text-on-surface-variant py-8">No jobs found.</p>
            ) : (
              jobs.map((job) => (
                <div key={job._id} className="bg-white border border-gray-200 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0px_10px_30px_rgba(0,0,0,0.08)] hover:border-gray-300 hover:-translate-y-[2px] transition-all duration-300 rounded-xl p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                  <div className="w-16 h-16 rounded-lg bg-surface flex items-center justify-center border border-outline-variant/30 text-primary">
                    <Briefcase size={30} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-title-md font-title-md text-on-surface hover:text-primary cursor-pointer transition-colors">{job.title}</h3>
                      <button className="text-outline hover:text-primary transition-colors">
                        <Bookmark size={20} />
                      </button>
                    </div>
                    <p className="text-body-md font-body-md text-on-surface-variant mb-3">{job.company}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.location && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-surface text-label-md font-label-md text-on-surface-variant border border-outline-variant/50">
                          <MapPin size={14} /> {job.location}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-surface text-label-md font-label-md text-on-surface-variant border border-outline-variant/50">
                        <Briefcase size={14} /> {job.isActive ? "Active" : "Closed"}
                      </span>
                      {job.requirements && job.requirements.length > 0 && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#EFF6FF] text-label-md font-label-md text-primary border border-primary/20">
                          <Code size={14} /> {job.requirements[0]}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="w-full sm:w-auto flex flex-col gap-2">
                    <button className="w-full sm:w-auto bg-primary-container text-on-primary px-6 py-2 rounded-lg font-label-md font-bold hover:bg-primary transition-colors shadow-sm">
                      Apply Now
                    </button>
                    <span className="text-label-md font-label-md text-outline text-center">
                      {new Date(job.createdAt).toLocaleDateString()}
                    </span>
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
