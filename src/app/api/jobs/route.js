import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Job from "@/models/Job";
import User from "@/models/User"; // Need this registered to populate
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET() {
  try {
    await connectDB();
    
    // Fetch all active jobs, populate the 'postedBy' field to get the Alumni's name
    const jobs = await Job.find({ isActive: true })
      .populate({ path: "postedBy", select: "name email" })
      .sort({ createdAt: -1 });

    return NextResponse.json(jobs, { status: 200 });
  } catch (error) {
    console.error("Jobs fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectDB();
    
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.user.role !== "alumni" && session.user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden: Only alumni can post jobs" }, { status: 403 });
    }

    const data = await req.json();

    if (!data.title || !data.company || !data.location) {
      return NextResponse.json({ error: "Title, company, and location are required" }, { status: 400 });
    }

    const newJob = await Job.create({
      title: data.title,
      company: data.company,
      location: data.location,
      description: data.description || "",
      requirements: data.requirements || [],
      postedBy: session.user.id,
      isActive: true,
    });

    return NextResponse.json(newJob, { status: 201 });
  } catch (error) {
    console.error("Job post error:", error);
    return NextResponse.json({ error: "Failed to post job" }, { status: 500 });
  }
}
