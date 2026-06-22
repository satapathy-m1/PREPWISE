import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function LandingPage() {
  const { userId } = await auth();
  if (userId) redirect("/dashboard");

  return (
    <main
      style={{ background: "var(--background)", color: "var(--foreground)" }}
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <div
        style={{
          background: "rgba(99,102,241,0.15)",
          border: "1px solid rgba(99,102,241,0.3)",
          color: "#818cf8",
        }}
        className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
        AI-Powered Interview Prep
      </div>

      <h1 className="text-5xl font-bold tracking-tight mb-4 max-w-xl leading-tight">
        Ace your next{" "}
        <span style={{ color: "var(--accent)" }}>interview</span>
        <br />
        with AI coaching
      </h1>

      <p style={{ color: "var(--muted)" }} className="text-lg max-w-md mb-10">
        Upload your resume, paste a job description, and get a fully
        personalized mock interview with real-time AI feedback.
      </p>

      <div className="flex gap-4">
        <Link
          href="/sign-up"
          style={{ background: "var(--accent)" }}
          className="rounded-xl px-7 py-3 text-white font-semibold hover:opacity-90 transition"
        >
          Get Started Free
        </Link>
        <Link
          href="/sign-in"
          style={{
            border: "1px solid var(--card-border)",
            color: "var(--foreground)",
          }}
          className="rounded-xl px-7 py-3 font-semibold hover:opacity-80 transition"
        >
          Sign In
        </Link>
      </div>

      <div
        style={{ borderTop: "1px solid var(--card-border)" }}
        className="mt-20 pt-10 flex gap-10 text-sm"
      >
        {[
          { icon: "📄", label: "Resume-aware questions" },
          { icon: "🎙️", label: "Voice-based answers" },
          { icon: "📊", label: "Gap analysis" },
          { icon: "🔁", label: "Progress tracking" },
        ].map((f) => (
          <div
            key={f.label}
            style={{ color: "var(--muted)" }}
            className="flex items-center gap-2"
          >
            <span>{f.icon}</span>
            <span>{f.label}</span>
          </div>
        ))}
      </div>
    </main>
  );
}