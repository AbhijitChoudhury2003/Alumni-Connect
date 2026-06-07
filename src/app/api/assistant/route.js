import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  try {
    const { messages } = await req.json();

    if (!messages || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages are required" },
        { status: 400 }
      );
    }

    // Initialize the model
    // Using gemini-1.5-flash for fast chat responses
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Filter out the initial greeting if it's the very first message
    const filteredMessages = messages.length > 0 && messages[0].role === "assistant" 
      ? messages.slice(1) 
      : messages;

    if (filteredMessages.length === 0) {
      return NextResponse.json({ error: "No user messages provided" }, { status: 400 });
    }

    // Format previous messages for Gemini context
    const history = filteredMessages.slice(0, -1).map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const currentMessage = filteredMessages[filteredMessages.length - 1].content;

    // We add a system prompt via the first message or context if possible
    // Alternatively, we can prepend a system prompt to the user's first message
    let promptToSend = currentMessage;
    if (messages.length === 1) {
      promptToSend = `You are an expert AI Career Assistant for Alumni Connect. Your job is to help students with career advice, resume reviews, mock interviews, and professional networking tips. Keep your responses concise, professional, and highly actionable.\n\nUser: ${currentMessage}`;
    }

    const chat = model.startChat({
      history,
    });

    const result = await chat.sendMessage(promptToSend);
    const responseText = result.response.text();

    return NextResponse.json({
      role: "assistant",
      content: responseText,
    });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "Failed to process the request" },
      { status: 500 }
    );
  }
}
