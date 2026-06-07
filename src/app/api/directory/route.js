import { NextResponse } from "next/server";
export const dynamic = 'force-dynamic';
import connectDB from "@/lib/db";
import AlumniProfile from "@/models/AlumniProfile";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();
    
    // Fetch all AlumniProfiles, populate the 'user' field to get name and email
    const directory = await AlumniProfile.find({})
      .populate({ path: "user", select: "name email role" })
      .sort({ createdAt: -1 });

    return NextResponse.json(directory, { status: 200 });
  } catch (error) {
    console.error("Directory fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch directory" }, { status: 500 });
  }
}
