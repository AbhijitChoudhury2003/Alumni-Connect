"use client";

import { Calendar, Users, Eye, TrendingUp, UserRound, MapPin, Clock } from "lucide-react";
import Link from "next/link";

export default function AlumniDashboardPage() {
  return (
    <>
      {/* Page Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-display-lg font-display-lg text-on-surface lg:text-[40px] leading-tight">Welcome back, Alumni.</h2>
          <p className="text-body-lg font-body-lg text-on-surface-variant mt-2">Here's what's happening in your alumni network today.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface-container-low text-on-surface border border-outline-variant rounded-lg py-2 px-4 font-label-md text-label-md hover:bg-surface-container transition-colors shadow-sm flex items-center gap-2">
            <Calendar size={18} />
            My Calendar
          </button>
        </div>
      </div>

      {/* Metrics Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-8">
        
        {/* Metric 1 */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 shadow-level-1 hover-lift relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
          <div className="flex items-start justify-between mb-4 relative z-10">
            <div className="p-2.5 bg-[#EFF6FF] rounded-lg text-[#2563EB]">
              <Users size={24} />
            </div>
            <span className="bg-error-container text-on-error-container text-[11px] font-bold px-2 py-1 rounded-md">Action Required</span>
          </div>
          <h3 className="text-headline-lg font-headline-lg text-on-surface relative z-10">4</h3>
          <p className="text-body-md font-body-md text-on-surface-variant relative z-10">Pending Mentorship Requests</p>
        </div>

        {/* Metric 2 */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 shadow-level-1 hover-lift relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
          <div className="flex items-start justify-between mb-4 relative z-10">
            <div className="p-2.5 bg-secondary-fixed text-on-secondary-fixed rounded-lg">
              <Calendar size={24} />
            </div>
          </div>
          <h3 className="text-headline-lg font-headline-lg text-on-surface relative z-10">2</h3>
          <p className="text-body-md font-body-md text-on-surface-variant relative z-10">Upcoming Sessions this Week</p>
        </div>

        {/* Metric 3 */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 shadow-level-1 hover-lift relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
          <div className="flex items-start justify-between mb-4 relative z-10">
            <div className="p-2.5 bg-tertiary-fixed text-on-tertiary-fixed rounded-lg">
              <Eye size={24} />
            </div>
            <div className="flex items-center text-tertiary text-label-md font-label-md bg-tertiary/10 px-2 py-1 rounded-md">
              <TrendingUp size={14} className="mr-1" />
              12%
            </div>
          </div>
          <h3 className="text-headline-lg font-headline-lg text-on-surface relative z-10">142</h3>
          <p className="text-body-md font-body-md text-on-surface-variant relative z-10">Views on Posted Jobs (30d)</p>
          
          {/* Mini sparkline mockup */}
          <div className="mt-3 flex items-end gap-1 h-8 opacity-50 relative z-10">
            <div className="w-full bg-tertiary-fixed-dim rounded-t-sm h-[30%]"></div>
            <div className="w-full bg-tertiary-fixed-dim rounded-t-sm h-[40%]"></div>
            <div className="w-full bg-tertiary-fixed-dim rounded-t-sm h-[35%]"></div>
            <div className="w-full bg-tertiary-fixed-dim rounded-t-sm h-[50%]"></div>
            <div className="w-full bg-tertiary-fixed-dim rounded-t-sm h-[45%]"></div>
            <div className="w-full bg-tertiary-fixed-dim rounded-t-sm h-[70%]"></div>
            <div className="w-full bg-tertiary-fixed-dim rounded-t-sm h-[85%]"></div>
          </div>
        </div>

      </div>

      {/* Main Content & Sidebar Layout */}
      <div className="flex flex-col lg:flex-row gap-gutter">
        
        {/* Main Section: Mentorship Requests */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-title-md font-title-md text-on-surface">Mentorship Requests</h3>
            <Link href="/alumni/mentorship" className="text-primary font-label-md text-label-md hover:underline">View All</Link>
          </div>
          
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-level-1 overflow-hidden">
            <div className="bg-[#F3F4F6] px-6 py-3 border-b border-outline-variant/30 hidden sm:grid grid-cols-12 gap-4 text-label-md font-label-md text-on-surface-variant">
              <div className="col-span-5">Student</div>
              <div className="col-span-3">Topic</div>
              <div className="col-span-4 text-right">Actions</div>
            </div>
            
            <div className="divide-y divide-outline-variant/20">
              {/* Item 1 */}
              <div className="p-6 sm:px-6 sm:py-4 flex flex-col sm:grid sm:grid-cols-12 gap-4 items-start sm:items-center hover:bg-primary/5 transition-colors group">
                <div className="col-span-5 flex items-center gap-3 w-full">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full border border-outline-variant/30 bg-gray-200 flex items-center justify-center font-bold text-gray-500">SJ</div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-tertiary-fixed-dim border-2 border-surface-container-lowest rounded-full"></span>
                  </div>
                  <div>
                    <p className="text-body-md font-body-md font-medium text-on-surface">Sarah Jenkins</p>
                    <p className="text-label-md font-label-md text-on-surface-variant">CompSci, Junior</p>
                  </div>
                </div>
                <div className="col-span-3 text-body-md font-body-md text-on-surface w-full">
                  <span className="bg-surface-container px-2 py-1 rounded-md text-on-surface-variant text-label-md">Career Advice</span>
                </div>
                <div className="col-span-4 flex gap-2 w-full sm:justify-end mt-2 sm:mt-0">
                  <button className="flex-1 sm:flex-none bg-[#2563EB] text-on-primary rounded-lg py-1.5 px-3 font-label-md text-label-md hover:bg-primary/90 transition-colors shadow-sm">
                    Approve
                  </button>
                  <button className="flex-1 sm:flex-none bg-[#EFF6FF] text-[#2563EB] border border-primary/20 rounded-lg py-1.5 px-3 font-label-md text-label-md hover:bg-primary/10 transition-colors">
                    Reschedule
                  </button>
                </div>
              </div>

              {/* Item 2 */}
              <div className="p-6 sm:px-6 sm:py-4 flex flex-col sm:grid sm:grid-cols-12 gap-4 items-start sm:items-center hover:bg-primary/5 transition-colors group">
                <div className="col-span-5 flex items-center gap-3 w-full">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary font-title-md border border-outline-variant/30">MJ</div>
                  </div>
                  <div>
                    <p className="text-body-md font-body-md font-medium text-on-surface">Marcus Johnson</p>
                    <p className="text-label-md font-label-md text-on-surface-variant">Business, Senior</p>
                  </div>
                </div>
                <div className="col-span-3 text-body-md font-body-md text-on-surface w-full">
                  <span className="bg-surface-container px-2 py-1 rounded-md text-on-surface-variant text-label-md">Mock Interview</span>
                </div>
                <div className="col-span-4 flex gap-2 w-full sm:justify-end mt-2 sm:mt-0">
                  <button className="flex-1 sm:flex-none bg-[#2563EB] text-on-primary rounded-lg py-1.5 px-3 font-label-md text-label-md hover:bg-primary/90 transition-colors shadow-sm">
                    Approve
                  </button>
                  <button className="flex-1 sm:flex-none bg-[#EFF6FF] text-[#2563EB] border border-primary/20 rounded-lg py-1.5 px-3 font-label-md text-label-md hover:bg-primary/10 transition-colors">
                    Reschedule
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Right Sidebar: Upcoming Participation */}
        <div className="w-full lg:w-[320px] flex flex-col gap-6">
          <div>
            <h3 className="text-title-md font-title-md text-on-surface mb-4">Upcoming Participation</h3>
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-level-1 overflow-hidden relative">
              <div className="h-1.5 w-full bg-gradient-to-r from-primary to-secondary"></div>
              
              <div className="p-5 flex flex-col gap-4">
                <div className="flex gap-4 p-3 rounded-lg hover:bg-surface-container-low transition-colors group cursor-pointer border border-transparent hover:border-outline-variant/20">
                  <div className="flex flex-col items-center justify-center bg-primary/10 text-primary w-12 h-14 rounded-lg shrink-0 border border-primary/20">
                    <span className="text-[10px] font-bold uppercase tracking-wider">Oct</span>
                    <span className="text-title-md font-bold leading-none">12</span>
                  </div>
                  <div>
                    <h4 className="text-body-md font-body-md font-semibold text-on-surface group-hover:text-primary transition-colors">Tech Industry Panel</h4>
                    <p className="text-label-md font-label-md text-on-surface-variant mt-1">Guest Speaker</p>
                    <div className="flex items-center gap-1 text-[11px] text-on-surface-variant mt-2">
                      <Clock size={14} />
                      2:00 PM - 4:00 PM
                    </div>
                  </div>
                </div>
                
                <div className="h-px w-full bg-outline-variant/20"></div>
                
                <div className="flex gap-4 p-3 rounded-lg hover:bg-surface-container-low transition-colors group cursor-pointer border border-transparent hover:border-outline-variant/20">
                  <div className="flex flex-col items-center justify-center bg-surface-container text-on-surface-variant w-12 h-14 rounded-lg shrink-0 border border-outline-variant/30">
                    <span className="text-[10px] font-bold uppercase tracking-wider">Oct</span>
                    <span className="text-title-md font-bold leading-none">18</span>
                  </div>
                  <div>
                    <h4 className="text-body-md font-body-md font-semibold text-on-surface group-hover:text-primary transition-colors">Fall Career Fair</h4>
                    <p className="text-label-md font-label-md text-on-surface-variant mt-1">Company Rep</p>
                    <div className="flex items-center gap-1 text-[11px] text-on-surface-variant mt-2">
                      <MapPin size={14} />
                      Main Campus Center
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-surface-container-low px-5 py-3 border-t border-outline-variant/20">
                <button className="w-full text-center text-primary font-label-md text-label-md hover:underline">View Full Schedule</button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
