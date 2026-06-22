import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const { userId: clerkId } = await auth();
  if (!clerkId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { company, role, jdText, resumeText } = await req.json();

    if (!company || !role || !jdText || !resumeText) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const user = await db.user.findUnique({ where: { clerkId } });
    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    const session = await db.session.create({
      data: {
        userId: user.id,
        company,
        role,
        jdText,
        resumeText,
      },
    });

    return Response.json({ sessionId: session.id });
  } catch (error) {
    console.error("Session create error:", error);
    return Response.json({ error: "Failed to create session" }, { status: 500 });
  }
}