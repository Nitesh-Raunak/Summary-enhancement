import { GoogleGenAI } from "@google/genai";

// Initialize the GoogleGenAI client.
// It will automatically use the GEMINI_API_KEY from your environment variables.
// NOTE: For Next.js API routes, the variable does NOT need NEXT_PUBLIC_ prefix
const ai = new GoogleGenAI({});

export async function POST(request) {
  try {
    // 1. Parse JSON body
    // Expects: { message: "Your prompt here" }
    const { message } = await request.json();

    if (!message) {
      return Response.json(
        { error: "Message content is required" },
        { status: 400 }
      );
    }

    // 2. Call the Gemini API to generate content
    const response = await ai.models.generateContent({
      // Use a fast and capable model for chat
      model: "gemini-2.5-flash",
      // The contents field takes the user's message
      contents: message,
    });

    // 3. Extract the response text
    const geminiResponseText = response.text;

    // 4. Return success response
    return Response.json({
      response: geminiResponseText,
    });
    
  } catch (error) {
    console.error("Error in Gemini API route:", error);

    // Return error response
    return Response.json(
      { error: "Failed to process request due to a server error." },
      { status: 500 }
    );
  }
}
