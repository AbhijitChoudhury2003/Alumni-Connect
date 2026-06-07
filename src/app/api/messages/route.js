import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Message from "@/models/Message";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function POST(req) {
  try {
    await connectDB();
    const data = await req.json();
    
    // Validate session
    const session = await getServerSession(authOptions);
    if (!session || session.user.id !== data.senderId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const newMsg = await Message.create({
      sender: data.senderId,
      receiver: data.receiverId,
      content: data.content,
    });

    return NextResponse.json({
      senderId: newMsg.sender.toString(),
      receiverId: newMsg.receiver.toString(),
      content: newMsg.content,
      timestamp: newMsg.createdAt
    }, { status: 201 });
  } catch (error) {
    console.error("Message save error:", error);
    return NextResponse.json({ error: "Failed to save message" }, { status: 500 });
  }
}

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const userId1 = searchParams.get('userId1');
    const userId2 = searchParams.get('userId2');
    
    if (!userId1 || !userId2) {
      return NextResponse.json({ error: "Missing user IDs" }, { status: 400 });
    }
    
    await connectDB();
    
    // Ensure the user requesting is one of the users
    const session = await getServerSession(authOptions);
    if (!session || (session.user.id !== userId1 && session.user.id !== userId2)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const messages = await Message.find({
      $or: [
        { sender: userId1, receiver: userId2 },
        { sender: userId2, receiver: userId1 }
      ]
    }).sort({ createdAt: 1 });
    
    // Map to frontend format
    const formattedMessages = messages.map(msg => ({
      senderId: msg.sender.toString(),
      receiverId: msg.receiver.toString(),
      content: msg.content,
      timestamp: msg.createdAt
    }));
    
    return NextResponse.json(formattedMessages, { status: 200 });
  } catch (error) {
    console.error("Messages fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
  }
}
