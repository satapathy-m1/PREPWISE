import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { generateWithGemini } from "@/lib/ai";
import { gapAnalysisPrompt } from "@/lib/prompts";

interface GapAnalysisResult {
  matches: string[];
  gaps: string[];
  suggestions: string[];
}

const fallbackGapAnalysis: GapAnalysisResult = {
  matches: [],
  gaps: [],
  suggestions: [],
};

export async function POST(req: Request) {
  const { userId: clerkId } = await auth();
  if (!clerkId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { sessionId } = await req.json();

    const session = await db.session.findUnique({
      where: { id: sessionId },
      include: { user: true },
    });

    if (!session || session.user.clerkId !== clerkId) {
      return Response.json({ error: "Session not found" }, { status: 404 });
    }

    const prompt = gapAnalysisPrompt(
      session.resumeText,
      session.jdText,
      session.company
    );

    const result = await generateWithGemini<GapAnalysisResult>(
      prompt,
      fallbackGapAnalysis
    );

    // If Gemini failed and returned empty fallback, return error
    if (
      result.matches.length === 0 &&
      result.gaps.length === 0 &&
      result.suggestions.length === 0
    ) {
      return Response.json(
        { error: "AI is currently busy. Please try again in a moment." },
        { status: 503 }
      );
    }

    await db.session.update({
      where: { id: sessionId },
      data: {
        gapAnalysis: JSON.parse(JSON.stringify(result)),
      },
    });

    return Response.json(result);
  } catch (error) {
    console.error("Gap analysis error:", error);
    return Response.json({ error: "Failed to generate gap analysis" }, { status: 500 });
  }
}