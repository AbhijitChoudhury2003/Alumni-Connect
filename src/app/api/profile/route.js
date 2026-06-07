import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/db";
import AlumniProfile from "@/models/AlumniProfile";
import User from "@/models/User";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const profile = await AlumniProfile.findOne({ user: session.user.id }).populate('user');
    
    if (!profile) {
      return NextResponse.json({}, { status: 200 });
    }
    
    return NextResponse.json(profile, { status: 200 });
  } catch (error) {
    console.error("Profile GET error:", error);
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await req.json();
    await connectDB();

    // Update User name
    if (data.name) {
      await User.findByIdAndUpdate(session.user.id, { name: data.name });
    }

    // Process skills string to array
    let skillsArray = [];
    if (data.skills && typeof data.skills === "string") {
      skillsArray = data.skills.split(",").map(s => s.trim()).filter(s => s);
    }

    // Upsert Profile
    const updatedProfile = await AlumniProfile.findOneAndUpdate(
      { user: session.user.id },
      {
        company: data.company || "",
        jobTitle: data.jobTitle || "",
        location: data.location || "Global",
        bio: data.bio || "",
        skills: skillsArray
      },
      { new: true, upsert: true }
    );

    return NextResponse.json({ success: true, profile: updatedProfile }, { status: 200 });
  } catch (error) {
    console.error("Profile PUT error:", error);
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
