"use client";

import { MapPin, Video, ChevronLeft, ChevronRight, Check, Info, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function MentorshipPage() {
  const [alumniList, setAlumniList] = useState([]);
  const [selectedAlumni, setSelectedAlumni] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedTime, setSelectedTime] = useState("10:00 AM");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function fetchDirectory() {
      try {
        const res = await fetch("/api/directory");
        const data = await res.json();
        // Filter only those who are available for mentorship
        const mentors = data.filter(a => a.mentorshipAvailable);
        setAlumniList(mentors);
        if (mentors.length > 0) {
          setSelectedAlumni(mentors[0]);
        }
      } catch (err) {
        console.error("Failed to fetch alumni", err);
      } finally {
        setLoading(false);
      }
    }
    fetchDirectory();
  }, []);

  const handleBooking = async () => {
    if (!selectedAlumni || !topic) {
      alert("Please select a mentor and enter a topic.");
      return;
    }

    setSubmitting(true);
    try {
      // Create a JS Date from selectedDate and selectedTime
      const dateStr = `${selectedDate} ${selectedTime}`;
      const parsedDate = new Date(dateStr);

      const res = await fetch("/api/mentorship", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          alumniId: selectedAlumni.user._id,
          scheduledDate: parsedDate.toISOString(),
          topic,
          message
        })
      });

      if (res.ok) {
        setSuccess(true);
      } else {
        const err = await res.json();
        alert("Booking failed: " + err.error);
      }
    } catch (error) {
      console.error("Error booking session", error);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
          <Check size={40} />
        </div>
        <h2 className="text-display-sm font-display-sm text-on-surface mb-4">Request Sent!</h2>
        <p className="text-body-lg text-on-surface-variant max-w-md">Your mentorship request has been sent. You will be notified once the alumni approves your session.</p>
        <Link href="/student/dashboard" className="mt-8 bg-primary text-on-primary px-8 py-3 rounded-lg font-bold">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8 flex items-center gap-3">
        <Link href="/student/dashboard" className="w-10 h-10 rounded-full bg-surface border border-outline-variant/50 flex items-center justify-center hover:bg-surface-container-high transition-colors text-on-surface-variant">
          <ChevronLeft size={24} />
        </Link>
        <div>
          <h2 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg font-bold text-on-surface">Book a Session</h2>
          <p className="text-body-md font-body-md text-on-surface-variant mt-1">Schedule a 1:1 mentorship meeting</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Left Column: Mentor Details */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white rounded-xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] p-6">
            <h3 className="text-title-md font-bold mb-4">Select a Mentor</h3>
            {loading ? (
              <div className="flex justify-center p-4 text-primary"><Loader2 className="animate-spin" /></div>
            ) : alumniList.length === 0 ? (
              <p className="text-on-surface-variant">No mentors available at the moment.</p>
            ) : (
              <select 
                className="w-full p-3 border border-outline-variant rounded-lg outline-none focus:ring-2 focus:ring-primary/20 text-body-md"
                onChange={e => setSelectedAlumni(alumniList.find(a => a._id === e.target.value))}
                value={selectedAlumni?._id || ""}
              >
                {alumniList.map(a => (
                  <option key={a._id} value={a._id}>{a.user?.name} - {a.jobTitle} @ {a.company}</option>
                ))}
              </select>
            )}
          </div>

          {selectedAlumni && (
            <div className="glass-panel bg-white/70 backdrop-blur-xl border border-outline-variant/30 shadow-[0px_10px_30px_rgba(0,0,0,0.08)] rounded-xl p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-10 -mt-10"></div>
              
              <div className="flex flex-col items-center text-center relative z-10">
                <div className="relative">
                  <div className="w-28 h-28 rounded-full border-4 border-surface p-1 shadow-md bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-3xl">
                    {selectedAlumni.user?.name?.substring(0, 2).toUpperCase() || "AM"}
                  </div>
                </div>
                <h3 className="text-title-md font-title-md font-bold text-on-surface mt-4">{selectedAlumni.user?.name}</h3>
                <p className="text-body-md font-body-md text-primary font-medium mt-1">{selectedAlumni.jobTitle} at {selectedAlumni.company}</p>
              </div>

              <hr className="border-t border-outline-variant/20 my-6" />

              <div>
                <h4 className="text-label-md font-label-md font-semibold text-on-surface-variant uppercase tracking-wider mb-3">Expertise</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedAlumni.skills?.map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-surface border border-outline-variant/30 rounded-full text-label-md font-label-md text-on-surface">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Booking Form */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-outline-variant/20 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] flex flex-col h-full min-h-[600px]">
          <div className="p-6 border-b border-outline-variant/20 bg-surface/30">
            <h3 className="text-title-md font-title-md font-semibold text-on-surface">Session Details</h3>
            <p className="text-body-md font-body-md text-on-surface-variant mt-1">Provide information about what you'd like to discuss.</p>
          </div>

          <div className="p-6 flex-1 flex flex-col gap-6">
            <div>
              <label className="block text-label-md font-bold text-on-surface mb-2">Topic / Subject *</label>
              <input 
                type="text" 
                value={topic}
                onChange={e => setTopic(e.target.value)}
                placeholder="e.g. Resume Review, Career Advice, Mock Interview"
                className="w-full p-3 border border-outline-variant rounded-lg outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-label-md font-bold text-on-surface mb-2">Message (Optional)</label>
              <textarea 
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows="3"
                placeholder="Briefly describe what you'd like to achieve in this session..."
                className="w-full p-3 border border-outline-variant rounded-lg outline-none focus:ring-2 focus:ring-primary/20 resize-none"
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-label-md font-bold text-on-surface mb-2">Select Date</label>
                <input 
                  type="date" 
                  value={selectedDate}
                  onChange={e => setSelectedDate(e.target.value)}
                  className="w-full p-3 border border-outline-variant rounded-lg outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="block text-label-md font-bold text-on-surface mb-2">Select Time</label>
                <select 
                  value={selectedTime}
                  onChange={e => setSelectedTime(e.target.value)}
                  className="w-full p-3 border border-outline-variant rounded-lg outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="01:00 PM">01:00 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                </select>
              </div>
            </div>
            
            <div className="bg-surface-container-low rounded-lg p-4 mt-4 flex items-center gap-4">
              <Video className="text-primary" size={24} />
              <div>
                <p className="font-bold text-body-md">Virtual Meeting</p>
                <p className="text-label-md text-on-surface-variant">Link will be generated upon approval</p>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="p-6 border-t border-outline-variant/20 bg-surface/30 mt-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-body-md font-body-md text-on-surface-variant flex items-center gap-2">
              <Info size={20} className="text-primary" />
              <span>30 minute session • Free for Students</span>
            </div>
            <button 
              onClick={handleBooking}
              disabled={submitting || !selectedAlumni || !topic}
              className="w-full md:w-auto px-8 py-3 bg-primary text-white rounded-lg text-body-md font-body-md font-bold shadow-md hover:shadow-lg hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
            >
              {submitting ? "Sending Request..." : "Confirm Booking"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
