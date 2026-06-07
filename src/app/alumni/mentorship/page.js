"use client";

import { Calendar, Clock, Video, Check, X, CalendarDays, MoreHorizontal, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function MentorshipManagementPage() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions();
  }, []);

  async function fetchSessions() {
    setLoading(true);
    try {
      const res = await fetch("/api/mentorship");
      const data = await res.json();
      setSessions(data);
    } catch (error) {
      console.error("Failed to fetch sessions", error);
    } finally {
      setLoading(false);
    }
  }

  const handleUpdateStatus = async (sessionId, status) => {
    try {
      const res = await fetch("/api/mentorship", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, status })
      });
      if (res.ok) {
        fetchSessions(); // Refresh data
      }
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const pendingRequests = sessions.filter(s => s.status === "Pending");
  const upcomingSessions = sessions.filter(s => s.status === "Approved");

  return (
    <>
      <div className="mb-8">
        <h2 className="text-display-lg font-display-lg text-on-surface lg:text-[40px] leading-tight">Mentorship Management</h2>
        <p className="text-body-lg font-body-lg text-on-surface-variant mt-2">Manage your availability and pending requests from students.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter items-start">
        {/* Left Column: Pending Requests & Upcoming */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-level-1 overflow-hidden">
            <div className="p-6 border-b border-outline-variant/30 flex justify-between items-center bg-surface/50">
              <h3 className="text-title-md font-title-md font-bold text-on-surface">Pending Requests</h3>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-label-md font-bold">{pendingRequests.length} New</span>
            </div>
            
            <div className="divide-y divide-outline-variant/20">
              {loading ? (
                <div className="p-6 flex justify-center text-primary"><Loader2 className="animate-spin" /></div>
              ) : pendingRequests.length === 0 ? (
                <div className="p-6 text-on-surface-variant text-center">No pending requests.</div>
              ) : (
                pendingRequests.map(req => (
                  <div key={req._id} className="p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center hover:bg-surface-container-low transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-full bg-gray-200 border border-outline-variant/30 flex items-center justify-center font-bold text-gray-500">
                        {req.student?.name?.substring(0, 2).toUpperCase() || "??"}
                      </div>
                      <div>
                        <h4 className="text-body-lg font-body-lg font-semibold text-on-surface">{req.student?.name || "Unknown Student"}</h4>
                        <p className="text-label-md font-label-md text-on-surface-variant">{req.student?.email}</p>
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <span className="bg-surface-container px-2 py-1 rounded text-[10px] text-on-surface-variant font-medium uppercase tracking-wider">{req.topic}</span>
                          {req.scheduledDate && <span className="text-[11px] text-on-surface-variant flex items-center gap-1"><Clock size={12}/> {new Date(req.scheduledDate).toLocaleString()}</span>}
                        </div>
                        {req.message && <p className="text-body-sm text-on-surface-variant mt-2 italic">"{req.message}"</p>}
                      </div>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                      <button onClick={() => handleUpdateStatus(req._id, "Approved")} className="flex-1 sm:flex-none bg-primary text-on-primary p-2 px-4 rounded-lg text-label-md font-bold shadow-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-1"><Check size={16}/> Accept</button>
                      <button onClick={() => handleUpdateStatus(req._id, "Rejected")} className="flex-1 sm:flex-none bg-error/10 text-error p-2 px-4 rounded-lg text-label-md font-bold hover:bg-error/20 transition-colors flex items-center justify-center gap-1"><X size={16}/> Decline</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          
          {/* Upcoming Sessions */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-level-1 overflow-hidden mt-2">
             <div className="p-6 border-b border-outline-variant/30 bg-surface/50">
              <h3 className="text-title-md font-title-md font-bold text-on-surface">Upcoming Sessions</h3>
            </div>
            <div className="p-6 flex flex-col gap-4">
              {loading ? (
                <div className="flex justify-center text-primary"><Loader2 className="animate-spin" /></div>
              ) : upcomingSessions.length === 0 ? (
                <div className="text-on-surface-variant text-center">No upcoming sessions.</div>
              ) : (
                upcomingSessions.map(session => {
                  const date = new Date(session.scheduledDate);
                  return (
                   <div key={session._id} className="border border-outline-variant/40 rounded-lg p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white hover:border-primary/30 transition-colors">
                      <div className="flex items-center gap-4">
                         <div className="bg-primary/10 text-primary w-14 h-14 rounded-lg flex flex-col items-center justify-center shrink-0 border border-primary/20">
                            <span className="text-[10px] font-bold uppercase">{date.toLocaleString('default', { month: 'short' })}</span>
                            <span className="text-title-md font-bold leading-none">{date.getDate()}</span>
                         </div>
                         <div>
                            <h4 className="text-body-lg font-bold text-on-surface">{session.topic} with {session.student?.name}</h4>
                            <div className="flex items-center gap-3 mt-1 text-label-md text-on-surface-variant">
                               <span className="flex items-center gap-1"><Clock size={14}/> {date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                               <span className="flex items-center gap-1"><Video size={14}/> Auto-generated Link</span>
                            </div>
                         </div>
                      </div>
                      <button className="bg-surface-container hover:bg-surface-container-high px-4 py-2 rounded-lg text-label-md font-medium text-on-surface transition-colors w-full sm:w-auto">
                         Join Call
                      </button>
                   </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Availability */}
        <div className="lg:col-span-1 bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-level-1 p-6">
          <div className="flex items-center gap-2 mb-6 text-title-md font-title-md font-bold text-on-surface">
            <CalendarDays size={20} className="text-primary" />
            Availability Settings
          </div>
          
          <div className="space-y-6">
             <div>
                <label className="flex items-center justify-between mb-2">
                   <span className="text-body-md font-medium text-on-surface">Accepting New Mentees</span>
                   <div className="w-10 h-5 bg-primary rounded-full relative cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5"></div>
                   </div>
                </label>
                <p className="text-label-md text-on-surface-variant">Turn off to temporarily hide your profile from the mentorship list.</p>
             </div>
             
             <div className="border-t border-outline-variant/30 pt-4">
                <h4 className="text-label-md font-bold uppercase tracking-wider text-on-surface-variant mb-3">Weekly Hours</h4>
                <div className="space-y-3">
                   <div className="flex justify-between items-center">
                      <span className="text-body-md font-medium text-on-surface w-20">Monday</span>
                      <span className="text-label-md bg-surface-container px-2 py-1 rounded text-on-surface-variant">9 AM - 5 PM</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-body-md font-medium text-on-surface w-20">Tuesday</span>
                      <span className="text-label-md bg-surface-container px-2 py-1 rounded text-on-surface-variant">9 AM - 5 PM</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-body-md font-medium text-on-surface w-20">Wednesday</span>
                      <span className="text-label-md bg-surface-container px-2 py-1 rounded text-on-surface-variant">10 AM - 4 PM</span>
                   </div>
                   <div className="flex justify-between items-center text-outline">
                      <span className="text-body-md font-medium w-20">Thursday</span>
                      <span className="text-label-md bg-surface-container/50 px-2 py-1 rounded">Unavailable</span>
                   </div>
                   <div className="flex justify-between items-center text-outline">
                      <span className="text-body-md font-medium w-20">Friday</span>
                      <span className="text-label-md bg-surface-container/50 px-2 py-1 rounded">Unavailable</span>
                   </div>
                </div>
                <button className="w-full mt-5 bg-surface-container text-on-surface font-label-md font-medium py-2 rounded-lg hover:bg-surface-container-high transition-colors">
                   Edit Schedule
                </button>
             </div>
          </div>
        </div>
      </div>
    </>
  );
}
