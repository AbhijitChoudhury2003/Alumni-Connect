"use client";

import { useState, useEffect } from "react";
import { Search, MapPin, Bookmark, Briefcase, Plus, Code, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";

export default function JobBoardPage() {
  const { data: session } = useSession();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("my-jobs"); // 'my-jobs' or 'post-job'

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    requirements: ""
  });
  const [isPosting, setIsPosting] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, [activeTab]);

  async function fetchJobs() {
    if (activeTab !== "my-jobs") return;
    setLoading(true);
    try {
      const res = await fetch("/api/jobs");
      const data = await res.json();
      // For alumni, filter only jobs posted by them
      const myJobs = data.filter(job => job.postedBy?._id === session?.user?.id || job.postedBy === session?.user?.id);
      setJobs(myJobs);
    } catch (err) {
      console.error("Failed to load jobs", err);
    } finally {
      setLoading(false);
    }
  }

  const handlePostJob = async (e) => {
    e.preventDefault();
    setIsPosting(true);
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          company: formData.company,
          location: formData.location,
          description: formData.description,
          requirements: formData.requirements.split(',').map(r => r.trim()).filter(r => r)
        })
      });

      if (res.ok) {
        setFormData({ title: "", company: "", location: "", description: "", requirements: "" });
        setActiveTab("my-jobs");
      } else {
        alert("Failed to post job");
      }
    } catch (err) {
      console.error("Error posting job", err);
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <>
      <div className="mb-8">
        <h2 className="text-display-lg font-display-lg text-on-surface lg:text-[40px] leading-tight mb-2">Job Management</h2>
        <p className="text-body-lg font-body-lg text-on-surface-variant mb-6">Post opportunities and find talent from the student network.</p>
      </div>

      <div className="w-full">
        {/* Tabs */}
        <div className="flex border-b border-outline-variant/30 mb-6">
          <button 
            onClick={() => setActiveTab("my-jobs")}
            className={`px-6 py-3 text-label-md font-label-md font-semibold transition-colors ${activeTab === 'my-jobs' ? 'text-primary border-b-2 border-primary' : 'text-on-surface-variant hover:text-primary'}`}>
            My Posted Jobs
          </button>
          <button 
            onClick={() => setActiveTab("post-job")}
            className={`px-6 py-3 text-label-md font-label-md font-semibold transition-colors flex items-center gap-2 ${activeTab === 'post-job' ? 'text-primary border-b-2 border-primary' : 'text-on-surface-variant hover:text-primary'}`}>
            <Plus size={16} /> Post a New Job
          </button>
        </div>

        {activeTab === "my-jobs" && (
          <div className="flex flex-col gap-4">
            {loading ? (
              <div className="flex justify-center items-center py-12 text-primary">
                <Loader2 className="animate-spin" size={32} />
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-outline-variant/30">
                <Briefcase size={48} className="mx-auto text-outline mb-4" />
                <h3 className="text-title-md font-bold mb-2">No Jobs Posted Yet</h3>
                <p className="text-body-md text-on-surface-variant mb-4">You haven't posted any opportunities yet.</p>
                <button onClick={() => setActiveTab("post-job")} className="bg-primary text-on-primary px-6 py-2 rounded-lg font-medium">Post your first job</button>
              </div>
            ) : (
              jobs.map((job) => (
                <div key={job._id} className="bg-white border border-gray-200 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] rounded-xl p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                  <div className="w-16 h-16 rounded-lg bg-surface flex items-center justify-center border border-outline-variant/30 text-primary">
                    <Briefcase size={30} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-title-md font-title-md text-on-surface mb-1">{job.title}</h3>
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
                    </div>
                  </div>
                  <div className="w-full sm:w-auto flex flex-col gap-2 items-center">
                    <span className="text-label-md text-on-surface-variant">0 Applicants</span>
                    <button className="text-primary hover:underline text-label-md font-medium">Manage Listing</button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "post-job" && (
          <div className="bg-white rounded-xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] p-6 md:p-8 max-w-3xl">
            <h3 className="text-title-lg font-bold mb-6">Create Job Listing</h3>
            <form onSubmit={handlePostJob} className="space-y-5">
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-2">Job Title</label>
                <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} type="text" className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 outline-none" placeholder="e.g. Software Engineer" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-label-md font-semibold text-on-surface mb-2">Company</label>
                  <input required value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} type="text" className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Company Name" />
                </div>
                <div>
                  <label className="block text-label-md font-semibold text-on-surface mb-2">Location</label>
                  <input required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} type="text" className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 outline-none" placeholder="e.g. New York, NY or Remote" />
                </div>
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-2">Requirements (comma-separated)</label>
                <input value={formData.requirements} onChange={e => setFormData({...formData, requirements: e.target.value})} type="text" className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 outline-none" placeholder="e.g. React, Node.js, 3+ years experience" />
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-2">Job Description</label>
                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows="5" className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 outline-none resize-none" placeholder="Describe the role and responsibilities..."></textarea>
              </div>
              <div className="pt-4 border-t border-outline-variant/30 flex justify-end gap-3">
                <button type="button" onClick={() => setActiveTab("my-jobs")} className="px-6 py-2 rounded-lg font-medium border border-outline-variant hover:bg-surface-container-low transition-colors">Cancel</button>
                <button type="submit" disabled={isPosting} className="bg-primary text-on-primary px-8 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-sm disabled:opacity-50">
                  {isPosting ? "Posting..." : "Post Job"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
