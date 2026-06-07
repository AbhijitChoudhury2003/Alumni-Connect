import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import AlumniProfile from "@/models/AlumniProfile";
import StudentProfile from "@/models/StudentProfile";
import Job from "@/models/Job";
import Event from "@/models/Event";
import MentorshipSession from "@/models/MentorshipSession";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();

    // Fetch Stats
    const totalAlumni = await AlumniProfile.countDocuments({ isVerified: true });
    const totalStudents = await StudentProfile.countDocuments();
    const totalMentors = await AlumniProfile.countDocuments({ mentorshipAvailable: true, isVerified: true });
    const totalJobs = await Job.countDocuments();
    const totalEvents = await Event.countDocuments();

    // Fetch Featured Alumni (3 random verified)
    const featuredAlumni = await AlumniProfile.aggregate([
      { $match: { isVerified: true } },
      { $sample: { size: 3 } },
      { $lookup: { from: 'users', localField: 'user', foreignField: '_id', as: 'userDetails' } },
      { $unwind: "$userDetails" },
      { $project: { _id: 1, "userDetails.name": 1, jobTitle: 1, company: 1, bio: 1, "userDetails.image": 1 } }
    ]);

    // Fetch Recent Jobs
    const recentJobs = await Job.find().sort({ createdAt: -1 }).limit(3).lean();

    // Fetch Upcoming Events
    const upcomingEvents = await Event.find({ date: { $gte: new Date() } }).sort({ date: 1 }).limit(3).lean();

    return NextResponse.json({
      stats: {
        totalAlumni,
        totalStudents,
        totalMentors,
        totalJobs,
        totalEvents,
      },
      featuredAlumni,
      recentJobs,
      upcomingEvents
    }, { status: 200 });

  } catch (error) {
    console.error("Homepage API Error:", error);
    return NextResponse.json({ error: "Failed to fetch homepage data" }, { status: 500 });
  }
}
