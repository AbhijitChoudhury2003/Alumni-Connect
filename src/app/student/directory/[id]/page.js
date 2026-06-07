"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft, MapPin, Briefcase, Mail, CheckCircle2, Loader2, Calendar } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { io } from "socket.io-client";

export default function ProfileDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [messageOpen, setMessageOpen] = useState(false);
  const [messageContent, setMessageContent] = useState("");
  const [sending, setSending] = useState(false);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await fetch("/api/directory");
        const data = await res.json();
        const found = data.find(p => p._id === id);
        if (found) setProfile(found);
      } catch (err) {
        console.error("Failed to fetch profile", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [id]);

  useEffect(() => {
    if (session?.user?.id) {
      const newSocket = io("http://localhost:3001");
      newSocket.on("connect", () => {
        newSocket.emit("register", session.user.id);
      });
      setSocket(newSocket);
      return () => newSocket.disconnect();
    }
  }, [session]);

  const handleSendMessage = async () => {
    if (!messageContent.trim() || !session?.user?.id) return;
    setSending(true);
    try {
      const newMsg = {
        senderId: session.user.id,
        receiverId: profile.user._id,
        content: messageContent,
        timestamp: new Date().toISOString()
      };

      if (socket) {
        socket.emit("send_message", newMsg);
      }

      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMsg),
      });
      if (res.ok) {
        setMessageOpen(false);
        setMessageContent("");
        alert("Message sent! You can continue the conversation in your Messages tab.");
      } else {
        alert("Failed to send message.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={40} /></div>;
  }

  if (!profile) {
    return (
      <div className="text-center py-20">
        <h2 className="text-display-sm text-on-surface">Profile Not Found</h2>
        <button onClick={() => router.back()} className="mt-4 text-primary hover:underline">Go Back</button>
      </div>
    );
  }

  return (
    <>
      <button onClick={() => router.back()} className="mb-6 flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors">
        <ChevronLeft size={20} /> Back to Directory
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Core Profile */}
        <div className="lg:col-span-1 glass-panel bg-white/70 backdrop-blur-xl border border-outline-variant/30 shadow-[0px_10px_30px_rgba(0,0,0,0.08)] rounded-xl overflow-hidden relative">
          <div className="h-32 bg-primary/10"></div>
          <div className="px-6 pb-6 relative flex flex-col items-center text-center">
            <div className="w-28 h-28 rounded-full border-4 border-surface shadow-md bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-3xl -mt-14 relative z-10">
              {profile.user?.name?.substring(0, 2).toUpperCase()}
            </div>
            
            <h2 className="text-headline-md font-bold text-on-surface mt-4 flex items-center gap-1 justify-center">
              {profile.user?.name}
              {profile.isVerified && <CheckCircle2 size={20} className="text-secondary" fill="currentColor" stroke="white" />}
            </h2>
            <p className="text-label-lg text-primary font-semibold uppercase tracking-wide mt-1">{profile.user?.role}</p>

            <div className="w-full mt-6 space-y-4">
              <div className="flex items-center gap-3 text-body-md text-on-surface">
                <Briefcase size={18} className="text-outline" />
                <span className="flex-1 text-left">{profile.jobTitle} at {profile.company}</span>
              </div>
              <div className="flex items-center gap-3 text-body-md text-on-surface">
                <MapPin size={18} className="text-outline" />
                <span className="flex-1 text-left">Global</span>
              </div>
            </div>

            <div className="w-full mt-8 flex flex-col gap-3">
              <button 
                onClick={() => setMessageOpen(true)}
                className="w-full py-3 rounded-lg bg-primary text-on-primary font-bold shadow-md hover:bg-primary/90 flex items-center justify-center gap-2 transition-all"
              >
                <Mail size={18} /> Send Message
              </button>
              {profile.mentorshipAvailable && (
                <Link href="/student/mentorship" className="w-full py-3 rounded-lg border border-primary text-primary font-bold hover:bg-primary/5 flex items-center justify-center gap-2 transition-all">
                  <Calendar size={18} /> Request Mentorship
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Details */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-white rounded-xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] p-8">
            <h3 className="text-title-lg font-bold text-on-surface mb-4">About Me</h3>
            <p className="text-body-lg text-on-surface-variant leading-relaxed whitespace-pre-line">
              {profile.bio || "No bio provided."}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] p-8">
            <h3 className="text-title-lg font-bold text-on-surface mb-4">Experience & Skills</h3>
            <div className="mb-6 flex items-center gap-2">
              <span className="text-display-sm font-bold text-primary">{profile.experienceYears}</span>
              <span className="text-body-md text-on-surface-variant font-medium">Years of Experience</span>
            </div>

            <h4 className="text-label-lg font-bold text-on-surface uppercase tracking-wider mb-3">Key Skills</h4>
            <div className="flex flex-wrap gap-2">
              {profile.skills?.length > 0 ? (
                profile.skills.map((s, i) => (
                  <span key={i} className="px-4 py-2 bg-surface border border-outline-variant/30 rounded-lg text-body-md text-on-surface font-medium">{s}</span>
                ))
              ) : (
                <span className="text-body-md text-on-surface-variant">No skills listed.</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Message Modal */}
      {messageOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden">
            <div className="p-4 border-b border-outline-variant/30 bg-surface/50 flex justify-between items-center">
              <h3 className="text-title-md font-bold">Message {profile.user?.name}</h3>
              <button onClick={() => setMessageOpen(false)} className="text-outline hover:text-on-surface transition-colors">✕</button>
            </div>
            <div className="p-6">
              <textarea 
                className="w-full p-3 border border-outline-variant rounded-lg outline-none focus:ring-2 focus:ring-primary/20 resize-none mb-4" 
                rows="4"
                placeholder="Hi, I'd love to connect..."
                value={messageContent}
                onChange={e => setMessageContent(e.target.value)}
              ></textarea>
              <button 
                onClick={handleSendMessage}
                disabled={sending || !messageContent.trim()}
                className="w-full py-2.5 bg-primary text-on-primary font-bold rounded-lg disabled:opacity-50"
              >
                {sending ? "Sending..." : "Send Message"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
