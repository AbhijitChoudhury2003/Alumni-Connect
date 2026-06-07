import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import AlumniProfile from "@/models/AlumniProfile";

export async function POST(req) {
  try {
    const { name, email, password, role } = await req.json();

    if (!name || !email || !password || !role) {
      return NextResponse.json({ message: "All fields are required" }, { status: 400 });
    }

    await connectDB();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: "User already exists" }, { status: 400 });
    }

    // Creating user (In a real app, hash password here using bcryptjs)
    const newUser = await User.create({
      name,
      email,
      password, // Note: Not hashed for MVP simplicity as per requirements
      role,
    });

    // Auto-Approve Alumni: Automatically create a verified profile
    if (role === "alumni" || role === "Alumni") {
      await AlumniProfile.create({
        user: newUser._id,
        company: "New Member",
        jobTitle: "Alumni",
        experienceYears: 0,
        skills: ["Networking"],
        bio: "Just joined the network!",
        mentorshipAvailable: true,
        isVerified: true, // Auto-verified to appear in directory
      });
    }

    return NextResponse.json(
      { message: "User created successfully", user: { id: newUser._id, email: newUser.email, role: newUser.role } },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ message: "An error occurred during registration" }, { status: 500 });
  }
}
