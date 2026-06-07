"use client";

import { Search, Briefcase, Calendar, Video, Building2 } from "lucide-react";
import Link from "next/link";

export default function StudentDashboardPage() {
  return (
    <>
      {/* Greeting & Quick Actions Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h2 className="text-display-lg font-display-lg text-on-surface mb-2">Welcome back, Student!</h2>
          <p className="text-body-lg font-body-lg text-on-surface-variant">Here is what is happening in your network today.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-[#EFF6FF] text-[#2563EB] hover:bg-blue-100 px-4 py-2 rounded-lg text-label-md font-label-md font-medium transition-colors flex items-center gap-2">
            <Search size={18} />
            Find a Mentor
          </button>
          <button className="bg-primary-container text-on-primary-container hover:opacity-90 px-4 py-2 rounded-lg text-label-md font-label-md font-medium transition-colors flex items-center gap-2">
            <Briefcase size={18} />
            View Jobs
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        
        {/* Main Focus: Recommended Mentors (Span 8 cols on desktop) */}
        <section className="md:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] p-6 overflow-hidden relative">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-title-md font-title-md text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">model_training</span>
              Recommended Mentors
            </h3>
            <Link href="/student/directory" className="text-label-md font-label-md text-primary hover:underline">View All</Link>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar">
            {/* Mentor Card 1 */}
            <div className="min-w-[280px] snap-start glass-panel rounded-lg p-5 flex flex-col gap-4 card-hover cursor-pointer relative overflow-hidden group border border-outline-variant/30">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-fixed-dim/20 to-secondary-fixed-dim/20 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full border-2 border-surface bg-gray-200 flex items-center justify-center font-bold text-gray-500">SJ</div>
                <div>
                  <h4 className="font-semibold text-on-surface text-body-lg font-body-lg">Sarah Jenkins</h4>
                  <p className="text-label-md font-label-md text-on-surface-variant">Senior PM @ Google</p>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="bg-surface-container px-2 py-1 rounded text-[10px] font-medium text-on-surface-variant">Product Management</span>
                <span className="bg-surface-container px-2 py-1 rounded text-[10px] font-medium text-on-surface-variant">Tech</span>
              </div>
              <button className="mt-auto w-full border border-primary text-primary hover:bg-primary/5 py-2 rounded text-label-md font-label-md transition-colors">Connect</button>
            </div>

            {/* Mentor Card 2 */}
            <div className="min-w-[280px] snap-start glass-panel rounded-lg p-5 flex flex-col gap-4 card-hover cursor-pointer relative overflow-hidden group border border-outline-variant/30">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full border-2 border-surface bg-gray-200 flex items-center justify-center font-bold text-gray-500">DC</div>
                <div>
                  <h4 className="font-semibold text-on-surface text-body-lg font-body-lg">David Chen</h4>
                  <p className="text-label-md font-label-md text-on-surface-variant">Lead Engineer @ Stripe</p>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="bg-surface-container px-2 py-1 rounded text-[10px] font-medium text-on-surface-variant">Software Eng</span>
                <span className="bg-surface-container px-2 py-1 rounded text-[10px] font-medium text-on-surface-variant">Fintech</span>
              </div>
              <button className="mt-auto w-full border border-primary text-primary hover:bg-primary/5 py-2 rounded text-label-md font-label-md transition-colors">Connect</button>
            </div>
          </div>
        </section>

        {/* Side Widget: Upcoming Events (Span 4 cols on desktop) */}
        <section className="md:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-title-md font-title-md text-on-surface flex items-center gap-2">
              <Calendar className="text-tertiary" size={24} />
              Upcoming Events
            </h3>
          </div>
          
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex gap-4 items-start p-3 hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer">
              <div className="flex flex-col items-center justify-center bg-primary/10 text-primary rounded-lg w-12 h-12 flex-shrink-0">
                <span className="text-[10px] font-bold uppercase leading-none">Oct</span>
                <span className="text-title-md font-bold leading-none mt-1">24</span>
              </div>
              <div>
                <h4 className="font-medium text-on-surface text-body-md font-body-md line-clamp-1">Alumni Networking Mixer</h4>
                <p className="text-label-md font-label-md text-on-surface-variant flex items-center gap-1 mt-1">
                  6:00 PM EST
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-3 hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer border-t border-outline-variant/20">
              <div className="flex flex-col items-center justify-center bg-surface-container-high text-on-surface-variant rounded-lg w-12 h-12 flex-shrink-0">
                <span className="text-[10px] font-bold uppercase leading-none">Oct</span>
                <span className="text-title-md font-bold leading-none mt-1">28</span>
              </div>
              <div>
                <h4 className="font-medium text-on-surface text-body-md font-body-md line-clamp-1">Tech Industry Panel</h4>
                <p className="text-label-md font-label-md text-on-surface-variant flex items-center gap-1 mt-1">
                  <Video size={14} /> Virtual
                </p>
              </div>
            </div>
          </div>
          
          <button className="w-full mt-4 text-primary text-label-md font-label-md font-medium hover:underline py-2">See full calendar</button>
        </section>

        {/* Job Recommendations (Span 8 cols on desktop) */}
        <section className="md:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-title-md font-title-md text-on-surface flex items-center gap-2">
              <Briefcase className="text-[#2563EB]" size={24} />
              Job Matches
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-label-md text-on-surface-variant">Based on your profile</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-outline-variant/30 rounded-lg p-4 hover:border-primary/50 transition-colors bg-white relative group cursor-pointer flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 bg-surface-container rounded flex items-center justify-center">
                  <Building2 className="text-on-surface-variant" size={20} />
                </div>
              </div>
              <h4 className="font-semibold text-on-surface text-body-md font-body-md mb-1">Junior UX Designer</h4>
              <p className="text-label-md font-label-md text-on-surface-variant mb-4">TechFlow Solutions • Remote</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="bg-primary/10 text-primary px-2 py-1 rounded text-[10px] font-bold">New Alumni</span>
                <span className="text-label-md font-label-md text-on-surface-variant">2d ago</span>
              </div>
            </div>

            <div className="border border-outline-variant/30 rounded-lg p-4 hover:border-primary/50 transition-colors bg-white relative group cursor-pointer flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 bg-surface-container rounded flex items-center justify-center text-[#E11D48] font-bold">
                  AC
                </div>
              </div>
              <h4 className="font-semibold text-on-surface text-body-md font-body-md mb-1">Product Marketing Analyst</h4>
              <p className="text-label-md font-label-md text-on-surface-variant mb-4">Acme Corp • New York, NY</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="bg-surface-container text-on-surface-variant px-2 py-1 rounded text-[10px] font-bold">Entry Level</span>
                <span className="text-label-md font-label-md text-on-surface-variant">5d ago</span>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Announcements (Span 4 cols on desktop) */}
        <section className="md:col-span-4 bg-gradient-to-br from-[#2563EB] to-primary text-white rounded-xl shadow-[0px_10px_30px_rgba(0,0,0,0.15)] p-6 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white opacity-5 rounded-full blur-3xl"></div>
          
          <div className="flex justify-between items-center mb-6 relative z-10">
            <h3 className="text-title-md font-title-md font-bold flex items-center gap-2">
              Announcements
            </h3>
          </div>
          
          <div className="flex flex-col gap-4 relative z-10">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <div className="flex justify-between items-center mb-2">
                <span className="bg-error text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Urgent</span>
                <span className="text-[10px] text-white/70">Today</span>
              </div>
              <h4 className="font-medium text-body-md font-body-md mb-1">Fall Career Fair Registration Closing</h4>
              <p className="text-label-md font-label-md text-white/80 line-clamp-2">Make sure to register by 5PM today to secure your spot and upload your resume for employers.</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm p-4 rounded-lg border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] text-white/70">Yesterday</span>
              </div>
              <h4 className="font-medium text-body-md font-body-md mb-1">New Mentorship Cohort</h4>
              <p className="text-label-md font-label-md text-white/80 line-clamp-2">Applications for the Spring 2025 Alumni Mentorship program are now open.</p>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
