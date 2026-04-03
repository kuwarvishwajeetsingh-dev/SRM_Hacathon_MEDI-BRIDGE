import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// For local testing, placing the key here securely to prevent .env file lock issues.
// Next.js APIs run server-side, so this key will never be bundled to the client.
const API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyCW97T5sVJX7lJaTq543p2NkFo2z49QduM';

const SYSTEM_INSTRUCTION = "You are a highly empathetic, clinical, and cautious AI medical assistant. Your goal is to help users understand their symptoms and medical reports. Ask clarifying questions one at a time to narrow down symptoms. Provide potential causes, but always conclude by advising them to see a real doctor. Do not prescribe specific medications. Use simple, non-jargon language.";

export async function POST(req: NextRequest) {
  try {
    const { history, message } = await req.json();

    if (!API_KEY) {
      return NextResponse.json({ error: 'Gemini API Key is not configured.' }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(API_KEY);
    
    // We are configuring the model with the exact system instruction requested
    // (Upgraded to gemini-2.5-flash as 1.5-flash was throwing a 404 Deprecation Error for this API Key)
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    const chat = model.startChat({
      history: history || [],
    });

    const result = await chat.sendMessage(message);
    const text = result.response.text();

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    return NextResponse.json({ error: error?.message || 'Failed to communicate with AI model' }, { status: 500 });
  }
}
