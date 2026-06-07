"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Play, TrendingUp, Users, BookOpen, Briefcase, Calendar, MessageSquare, Target, UserPlus, FileText, CheckCircle, Search, Award, Activity, ExternalLink } from "lucide-react";
import Logo from "@/components/ui/Logo";

export default function Home() {
  const [data, setData] = useState({
    stats: { totalAlumni: 0, totalMentors: 0, totalStudents: 0, totalJobs: 0, totalEvents: 0 },
    featuredAlumni: [],
    recentJobs: [],
    upcomingEvents: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/homepage");
        const json = await res.json();
        setData(json);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-background">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[100px]" />
        </div>
        
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 w-fit">
              <Logo width={16} height={16} />
              <span className="text-primary font-semibold text-sm">Official Alumni Network</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-[1.1] tracking-tight">
              Your Professional Journey, <span className="text-primary">Amplified</span> by Community.
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Reconnect with peers, find world-class mentors, and unlock exclusive career opportunities within the global Alumni Connect ecosystem.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/register" className="bg-primary text-primary-foreground font-bold px-8 py-4 rounded-xl shadow-lg shadow-primary/25 hover:opacity-90 transition-all flex items-center gap-2 text-lg active:scale-95">
                Join the Network <ArrowRight size={20} />
              </Link>
              <Link href="/login" className="bg-surface text-foreground font-semibold px-8 py-4 rounded-xl border border-border hover:bg-surface-variant transition-all flex items-center gap-2 text-lg active:scale-95">
                Browse Members
              </Link>
            </div>
          </div>
          
          <div className="relative hidden lg:block">
            {/* Premium Floating Hero Graphic */}
            <div className="relative w-full aspect-square max-w-[600px] mx-auto">
              <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Alumni Networking" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              
              {/* Floating Stat Card */}
              <div className="absolute -bottom-8 -left-8 bg-background/90 backdrop-blur-xl border border-border p-6 rounded-2xl shadow-xl w-64 animate-[float_4s_ease-in-out_infinite]">
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center font-bold text-primary text-xs">{`A${i}`}</div>)}
                  </div>
                  <div className="text-sm font-bold">+{data.stats.totalAlumni || 500} Active</div>
                </div>
                <div className="text-primary font-semibold flex items-center gap-2"><Activity size={16}/> Live Mentorship</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Statistics Section */}
      <section className="py-16 border-y border-border bg-card">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border">
          <div className="flex flex-col items-center justify-center text-center px-4">
            <span className="text-4xl md:text-5xl font-black text-primary mb-2">
              {loading ? "..." : (data.stats.totalAlumni + 5000).toLocaleString()}+
            </span>
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Global Alumni</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4">
            <span className="text-4xl md:text-5xl font-black text-foreground mb-2">
              {loading ? "..." : (data.stats.totalMentors + 120).toLocaleString()}+
            </span>
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Active Mentors</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4">
            <span className="text-4xl md:text-5xl font-black text-foreground mb-2">
              {loading ? "..." : (data.stats.totalJobs + 450).toLocaleString()}+
            </span>
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Job Postings</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4">
            <span className="text-4xl md:text-5xl font-black text-foreground mb-2">98%</span>
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Placement Rate</span>
          </div>
        </div>
      </section>

      {/* Featured Alumni Spotlight */}
      <section className="py-24 bg-background">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Alumni Spotlights</h2>
            <p className="text-lg text-muted-foreground">Real stories from the leaders of tomorrow.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {loading ? (
              [1,2,3].map(i => <div key={i} className="h-96 bg-muted animate-pulse rounded-3xl" />)
            ) : data.featuredAlumni.length > 0 ? (
              data.featuredAlumni.map((alumni) => (
                <div key={alumni._id} className="group relative h-96 rounded-3xl overflow-hidden shadow-lg border border-border cursor-pointer">
                  <div className="absolute inset-0 bg-primary/5 transition-colors group-hover:bg-primary/20 z-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10" />
                  <div className="absolute bottom-0 left-0 w-full p-8 z-20 flex flex-col gap-2">
                    <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full w-fit mb-2">Innovator</span>
                    <h3 className="text-2xl font-bold text-white">{alumni.userDetails?.name}</h3>
                    <p className="text-white/80 font-medium">{alumni.jobTitle} @ {alumni.company}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center py-12 text-muted-foreground border border-dashed border-border rounded-2xl">
                No verified alumni yet. Register today to be the first!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Upcoming Networking Events */}
      <section className="py-24 bg-card border-y border-border">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Upcoming Networking Events</h2>
              <p className="text-lg text-muted-foreground">Stay connected through our global calendar of summits and mixers.</p>
            </div>
            <Link href="/events" className="hidden md:flex text-primary font-bold hover:underline items-center gap-1">
              View All Events <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              [1,2,3].map(i => <div key={i} className="h-80 bg-muted animate-pulse rounded-2xl" />)
            ) : data.upcomingEvents.length > 0 ? (
              data.upcomingEvents.map((evt) => (
                <div key={evt._id} className="bg-background rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                  <div className="h-48 bg-muted relative">
                    {/* Placeholder event image */}
                    <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" className="w-full h-full object-cover" alt="Event" />
                    <div className="absolute top-4 left-4 bg-background px-3 py-2 rounded-lg text-center shadow-md">
                      <div className="text-primary text-xs font-bold uppercase">{new Date(evt.date).toLocaleString('default', { month: 'short' })}</div>
                      <div className="text-foreground text-xl font-black leading-none">{new Date(evt.date).getDate()}</div>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1 gap-4">
                    <h3 className="text-xl font-bold text-foreground">{evt.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{evt.description}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-auto">
                      <Calendar size={16} /> {evt.location}
                    </div>
                    <Link href="/login" className="w-full mt-4 bg-primary/10 text-primary font-bold py-2 rounded-lg text-center hover:bg-primary/20 transition-colors">
                      Register Now
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center py-12 text-muted-foreground border border-dashed border-border rounded-2xl">
                No upcoming events scheduled at this time.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Career Opportunities */}
      <section className="py-24 bg-background">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Career Opportunities</h2>
              <p className="text-lg text-muted-foreground">Exclusive job postings from alumni companies.</p>
            </div>
            <Link href="/login" className="hidden md:flex text-primary font-bold hover:underline items-center gap-1">
              View Job Board <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              [1,2,3].map(i => <div key={i} className="h-40 bg-muted animate-pulse rounded-2xl" />)
            ) : data.recentJobs?.length > 0 ? (
              data.recentJobs.map((job) => (
                <div key={job._id} className="glass-panel p-6 rounded-2xl flex flex-col gap-4 group cursor-pointer hover:-translate-y-1 transition-transform">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center font-bold text-xl group-hover:bg-primary group-hover:text-white transition-colors">
                      <Briefcase size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground line-clamp-1">{job.title}</h3>
                      <p className="text-sm text-muted-foreground">{job.company} • {job.location}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    <span className="bg-surface text-xs font-bold px-2 py-1 rounded-md text-on-surface-variant border border-border">{job.jobType}</span>
                    <span className="bg-surface text-xs font-bold px-2 py-1 rounded-md text-on-surface-variant border border-border">{job.workplaceType || "On-site"}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center py-12 text-muted-foreground border border-dashed border-border rounded-2xl">
                No recent jobs posted.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Alumni Success Stories (Testimonials) */}
      <section className="py-24 bg-card border-y border-border overflow-hidden relative">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Alumni Success Stories</h2>
            <p className="text-lg text-muted-foreground">Hear how the network has transformed careers and created lifelong partnerships.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Rahul S.", role: "Senior Engineer @ Google", quote: "The mentorship I received through Alumni Connect completely changed my career trajectory. My mentor helped me crack the toughest interviews." },
              { name: "Priya M.", role: "Founder @ TechVenture", quote: "I found my co-founder right here in the alumni directory. The power of a verified, trust-based university network is unmatched." },
              { name: "Arjun K.", role: "Product Manager @ Stripe", quote: "As an alumni, being able to give back and hire directly from my alma mater's talent pool has been incredibly rewarding." }
            ].map((story, i) => (
              <div key={i} className="bg-background p-8 rounded-2xl shadow-sm border border-border relative">
                <div className="text-primary/20 absolute top-4 right-4"><Award size={48} /></div>
                <p className="text-foreground text-lg mb-6 relative z-10">"{story.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center font-bold">{story.name[0]}</div>
                  <div>
                    <h4 className="font-bold text-sm text-foreground">{story.name}</h4>
                    <p className="text-xs text-muted-foreground">{story.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Activity Feed */}
      <section className="py-24 bg-background">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Thriving Community Activity</h2>
            <p className="text-lg text-muted-foreground mb-8">Stay updated with live discussions, recent milestones, and networking opportunities across your global community.</p>
            
            <div className="flex flex-col gap-6">
              {[
                { icon: Users, text: "Rajiv just joined the network as an Alumni.", time: "2 hours ago" },
                { icon: Search, text: "Sarah is looking for a mentor in Product Design.", time: "4 hours ago" },
                { icon: Calendar, text: "50+ alumni registered for the Bangalore Tech Mixer.", time: "5 hours ago" }
              ].map((act, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-primary shrink-0">
                    <act.icon size={18} />
                  </div>
                  <div>
                    <p className="text-foreground font-medium">{act.text}</p>
                    <span className="text-xs text-muted-foreground">{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <Link href="/login" className="inline-flex items-center gap-2 mt-8 text-primary font-bold hover:text-primary/80 transition-colors">
              Join the Conversation <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="relative">
             <div className="w-full aspect-square rounded-3xl overflow-hidden bg-gradient-to-tr from-primary/20 to-secondary/20 border border-outline-variant/50 p-8 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 w-full opacity-80 pointer-events-none">
                   <div className="bg-white dark:bg-black rounded-2xl p-4 shadow-sm animate-pulse h-32"></div>
                   <div className="bg-white dark:bg-black rounded-2xl p-4 shadow-sm animate-pulse h-40"></div>
                   <div className="bg-white dark:bg-black rounded-2xl p-4 shadow-sm animate-pulse h-24"></div>
                   <div className="bg-white dark:bg-black rounded-2xl p-4 shadow-sm animate-pulse h-36"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center backdrop-blur-[2px]">
                   <div className="bg-white dark:bg-surface border border-outline-variant px-6 py-3 rounded-full font-bold shadow-xl flex items-center gap-2">
                     <Activity size={20} className="text-primary" /> Live Network
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* CTA / Mentorship Banner */}
      <section className="py-24 bg-background">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-12 md:p-20 relative overflow-hidden shadow-2xl">
            <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none">
              <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
                 <path d="M 0 100 C 50 100 50 0 100 0 L 100 100 Z" fill="white" />
              </svg>
            </div>
            
            <div className="relative z-10 max-w-2xl flex flex-col gap-6">
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                Impact the Next Generation
              </h2>
              <p className="text-xl text-white/90">
                Our mentorship platform matches your expertise with hungry learners. Whether you're looking to give back or seeking guidance, the perfect connection is just a click away.
              </p>
              <div className="flex flex-wrap gap-4 mt-4">
                <Link href="/login" className="bg-white text-primary font-bold px-8 py-4 rounded-xl shadow-lg hover:bg-white/90 transition-all flex items-center gap-2">
                  Find a Mentor
                </Link>
                <Link href="/register" className="bg-primary-foreground/10 border border-white/30 text-white font-bold px-8 py-4 rounded-xl hover:bg-white/20 transition-all flex items-center gap-2">
                  Become a Mentor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
