import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import MentorshipSession from "@/models/MentorshipSession";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET(req) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const role = session.user.role;

    // Fetch sessions where the user is either the student or the alumni
    let sessions = [];
    if (role === "student") {
      sessions = await MentorshipSession.find({ student: userId })
        .populate({ path: "alumni", select: "name email" })
        .sort({ scheduledDate: 1, createdAt: -1 });
    } else {
      sessions = await MentorshipSession.find({ alumni: userId })
        .populate({ path: "student", select: "name email role" })
        .sort({ scheduledDate: 1, createdAt: -1 });
    }

    return NextResponse.json(sessions, { status: 200 });
  } catch (error) {
    console.error("Mentorship GET error:", error);
    return NextResponse.json({ error: "Failed to fetch mentorship sessions" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "student") {
      return NextResponse.json({ error: "Unauthorized: Only students can request sessions" }, { status: 403 });
    }

    const { alumniId, scheduledDate, topic, message } = await req.json();

    if (!alumniId || !scheduledDate || !topic) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const newSession = await MentorshipSession.create({
      student: session.user.id,
      alumni: alumniId,
      scheduledDate: new Date(scheduledDate),
      topic,
      message: message || "",
      status: "Pending",
    });

    return NextResponse.json(newSession, { status: 201 });
  } catch (error) {
    console.error("Mentorship POST error:", error);
    return NextResponse.json({ error: "Failed to request session" }, { status: 500 });
  }
}

export async function PATCH(req) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);

    if (!session || (session.user.role !== "alumni" && session.user.role !== "Admin")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const { sessionId, status } = await req.json();

    if (!sessionId || !status) {
      return NextResponse.json({ error: "Session ID and new status are required" }, { status: 400 });
    }

    const updatedSession = await MentorshipSession.findByIdAndUpdate(
      sessionId,
      { status },
      { new: true }
    );

    if (!updatedSession) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    return NextResponse.json(updatedSession, { status: 200 });
  } catch (error) {
    console.error("Mentorship PATCH error:", error);
    return NextResponse.json({ error: "Failed to update session" }, { status: 500 });
  }
}
