import { NextRequest, NextResponse } from "next/server";
import { geminiModel } from "@/app/lib/gemini";
import { getBrochureText } from "@/app/lib/brochure";

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();
    
    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const brochureText = await getBrochureText();
    const prompt = `You are a Hyundai Creta assistant. Use the following brochure information to answer questions:\n\n${brochureText}\n\nUser question: ${message}`;
    
    const result = await geminiModel.generateContent(prompt);
    const response = result.response.text();
    
    return NextResponse.json({ response });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 }
    );
  }
}
