"use client";

import { Calendar, MapPin, Clock, Users, ArrowRight, Video, Tag } from "lucide-react";
import Image from "next/image";

export default function EventsPage() {
  const events = [
    {
      id: 1,
      title: "Annual Tech Symposium 2026",
      type: "Conference",
      date: "Oct 15, 2026",
      time: "09:00 AM - 05:00 PM",
      location: "Main Campus Auditorium",
      mode: "In-Person",
      attendees: 450,
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
      description: "Join us for the biggest technology conference of the year. Featuring keynote speakers from top tech giants, networking sessions, and hands-on workshops.",
    },
    {
      id: 2,
      title: "Global Alumni Networking Night",
      type: "Networking",
      date: "Nov 02, 2026",
      time: "06:00 PM - 09:00 PM",
      location: "Virtual Meeting (Zoom)",
      mode: "Online",
      attendees: 1200,
      image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=2070&auto=format&fit=crop",
      description: "Connect with alumni from over 50 countries. Breakout rooms will be organized by industry and graduation year. Don't miss this opportunity to expand your global network.",
    },
    {
      id: 3,
      title: "Startup Pitch & Demo Day",
      type: "Workshop",
      date: "Dec 10, 2026",
      time: "10:00 AM - 02:00 PM",
      location: "Innovation Hub",
      mode: "Hybrid",
      attendees: 200,
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=2061&auto=format&fit=crop",
      description: "Watch the latest student and alumni startups pitch their innovative ideas to a panel of venture capitalists and angel investors.",
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-display-sm font-display-sm font-bold text-on-surface mb-2">Events & Webinars</h1>
          <p className="text-body-lg font-body-lg text-on-surface-variant">Discover and register for upcoming university events.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-surface-container-high hover:bg-surface-container-highest text-on-surface rounded-lg font-label-lg transition-colors">
            My Tickets
          </button>
          <button className="px-4 py-2 bg-primary text-on-primary hover:bg-primary/90 rounded-lg font-label-lg shadow-sm transition-all active:scale-95">
            Host an Event
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-4 border-b border-outline-variant/30 pb-4 overflow-x-auto custom-scrollbar">
            <button className="px-4 py-1.5 bg-primary/10 text-primary rounded-full font-label-md font-bold whitespace-nowrap">All Events</button>
            <button className="px-4 py-1.5 hover:bg-surface-container text-on-surface-variant rounded-full font-label-md whitespace-nowrap transition-colors">Networking</button>
            <button className="px-4 py-1.5 hover:bg-surface-container text-on-surface-variant rounded-full font-label-md whitespace-nowrap transition-colors">Workshops</button>
            <button className="px-4 py-1.5 hover:bg-surface-container text-on-surface-variant rounded-full font-label-md whitespace-nowrap transition-colors">Career Fairs</button>
          </div>

          <div className="space-y-6">
            {events.map((event) => (
              <div key={event.id} className="bg-surface rounded-2xl border border-outline-variant/30 overflow-hidden hover:shadow-md transition-all group flex flex-col sm:flex-row">
                <div className="sm:w-64 h-48 sm:h-auto relative shrink-0 overflow-hidden">
                  <Image 
                    src={event.image} 
                    alt={event.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-title-md font-bold text-primary flex flex-col items-center shadow-sm">
                    <span className="text-xs uppercase font-semibold tracking-wider text-on-surface-variant">{event.date.split(' ')[0]}</span>
                    <span>{event.date.split(' ')[1].replace(',', '')}</span>
                  </div>
                </div>
                <div className="p-5 md:p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-secondary-container text-on-secondary-container rounded-md text-[11px] font-bold uppercase tracking-wider">
                        {event.type}
                      </span>
                      <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider flex items-center gap-1
                        ${event.mode === 'Online' ? 'bg-tertiary-container text-on-tertiary-container' : 'bg-surface-variant text-on-surface-variant'}
                      `}>
                        {event.mode === 'Online' ? <Video size={12} /> : <MapPin size={12} />}
                        {event.mode}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-title-lg font-title-lg font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-body-md font-body-md text-on-surface-variant line-clamp-2 mb-4">
                    {event.description}
                  </p>
                  <div className="mt-auto grid grid-cols-2 gap-y-2 gap-x-4 text-label-md text-on-surface-variant">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-primary" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-primary" />
                      <span>{event.attendees}+ attending</span>
                    </div>
                  </div>
                  <div className="mt-5 pt-4 border-t border-outline-variant/30 flex justify-end">
                    <button className="flex items-center gap-2 text-primary font-label-lg font-semibold hover:gap-3 transition-all">
                      View Details <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {/* Calendar Widget */}
          <div className="bg-surface rounded-2xl border border-outline-variant/30 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-title-md font-title-md font-bold text-on-surface">This Month</h3>
              <button className="text-primary hover:bg-primary/10 p-2 rounded-full transition-colors">
                <Calendar size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              {[
                { d: "15", m: "Oct", title: "Tech Symposium" },
                { d: "22", m: "Oct", title: "Resume Workshop" },
                { d: "28", m: "Oct", title: "Career Fair" },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-center group cursor-pointer p-2 hover:bg-surface-container-lowest rounded-xl transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-surface-container-high group-hover:bg-primary group-hover:text-on-primary flex flex-col items-center justify-center shrink-0 transition-colors">
                    <span className="text-xs font-semibold">{item.m}</span>
                    <span className="text-title-md font-bold leading-tight">{item.d}</span>
                  </div>
                  <div>
                    <h4 className="text-label-lg font-bold text-on-surface group-hover:text-primary transition-colors">{item.title}</h4>
                    <p className="text-label-md text-on-surface-variant">09:00 AM</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Categories */}
          <div className="bg-surface rounded-2xl border border-outline-variant/30 p-6 shadow-sm">
            <h3 className="text-title-md font-title-md font-bold text-on-surface mb-4">Popular Tags</h3>
            <div className="flex flex-wrap gap-2">
              {['Technology', 'Networking', 'Career', 'Startup', 'Webinar', 'Alumni Meet', 'Workshops'].map((tag, i) => (
                <span key={i} className="px-3 py-1.5 bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/20 rounded-lg text-label-md cursor-pointer transition-colors flex items-center gap-1.5 text-on-surface-variant">
                  <Tag size={12} /> {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
