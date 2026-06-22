import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

function stripJsonFences(text: string): string {
  return text.replace(/```json|```/g, "").trim();
}

export async function generateWithGemini<T>(prompt: string, fallback: T): Promise<T> {
  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const clean = stripJsonFences(text);
    return JSON.parse(clean) as T;
  } catch (error) {
    console.error("Gemini error:", error);
    return fallback;
  }
}