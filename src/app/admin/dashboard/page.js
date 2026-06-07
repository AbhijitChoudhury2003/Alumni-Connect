import connectDB from "@/lib/db";
import User from "@/models/User";
import Job from "@/models/Job";
import { Users, GraduationCap, Briefcase } from "lucide-react";

export const metadata = {
  title: "Admin Dashboard | Alumni Connect",
  description: "Platform statistics and overview",
};

export default async function AdminDashboard() {
  await connectDB();

  // Fetch counts
  const studentCount = await User.countDocuments({ role: "Student" });
  const alumniCount = await User.countDocuments({ role: "Alumni" });
  const jobPostCount = await Job.countDocuments();

  const stats = [
    {
      title: "Total Students",
      value: studentCount,
      icon: Users,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      title: "Total Alumni",
      value: alumniCount,
      icon: GraduationCap,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      title: "Active Job Posts",
      value: jobPostCount,
      icon: Briefcase,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard Overview</h1>
          <p className="mt-2 text-gray-500">
            A quick glance at the platform's key metrics and current activity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className={`relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-md ${stat.border}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${stat.bg}`}>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                    <p className="text-3xl font-bold tracking-tight text-gray-900 mt-1">
                      {stat.value.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
