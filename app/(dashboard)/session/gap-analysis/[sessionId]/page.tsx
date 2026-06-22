import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import GapAnalysisCard from "@/components/features/session/GapAnalysisCard";
import Link from "next/link";

interface GapAnalysis {
  matches: string[];
  gaps: string[];
  suggestions: string[];
}

export default async function GapAnalysisPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { userId: clerkId } = await auth();
  if (!clerkId) redirect("/sign-in");

  const { sessionId } = await params;

  const session = await db.session.findUnique({
    where: { id: sessionId },
    include: { user: true },
  });

  if (!session || session.user.clerkId !== clerkId) redirect("/dashboard");
  if (!session.gapAnalysis) redirect("/dashboard");

  const gapAnalysis = session.gapAnalysis as unknown as GapAnalysis;

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-8">
        <div
          style={{
            background: "rgba(99,102,241,0.1)",
            border: "1px solid rgba(99,102,241,0.2)",
            color: "#818cf8",
          }}
          className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium mb-4"
        >
          📊 Gap Analysis Complete
        </div>
        <h1 className="text-3xl font-bold mb-1">Your Readiness Report</h1>
        <p style={{ color: "var(--muted)" }} className="text-sm">
          {session.role} at {session.company}
        </p>
      </div>

      <GapAnalysisCard
        matches={gapAnalysis.matches}
        gaps={gapAnalysis.gaps}
        suggestions={gapAnalysis.suggestions}
      />

      {/* CTA */}
      <div
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
        }}
        className="mt-8 rounded-2xl p-6 flex items-center justify-between"
      >
        <div>
          <p className="font-semibold">Ready to practice?</p>
          <p style={{ color: "var(--muted)" }} className="text-sm mt-0.5">
            8 questions tailored to your profile
          </p>
        </div>
        <Link
          href={`/session/interview/${sessionId}`}
          style={{ background: "var(--accent)" }}
          className="rounded-xl px-6 py-3 text-white font-semibold hover:opacity-90 transition whitespace-nowrap"
        >
          Start Interview →
        </Link>
      </div>
    </div>
  );
}