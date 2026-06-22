"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ResumeUploader from "@/components/features/session/ResumeUploader";
import JDInput from "@/components/features/session/JDInput";

type Step = 1 | 2 | 3;

const STEPS = ["Upload Resume", "Job Details", "Job Description"];

export default function NewSessionPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [resumeText, setResumeText] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [jdText, setJdText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const sessionRes = await fetch("/api/session/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company, role, jdText, resumeText }),
      });
      const sessionData = await sessionRes.json();
      if (!sessionRes.ok) {
        setError(sessionData.error || "Failed to create session");
        return;
      }
      const { sessionId } = sessionData;

      const gapRes = await fetch("/api/session/gap-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      });
      if (!gapRes.ok) {
        setError("Failed to generate gap analysis");
        return;
      }
      router.push(`/session/gap-analysis/${sessionId}`);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-10">
        {STEPS.map((label, i) => {
          const s = (i + 1) as Step;
          const isActive = step === s;
          const isDone = step > s;
          return (
            <div key={s} className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div
                  style={{
                    background: isDone
                      ? "#22c55e"
                      : isActive
                      ? "var(--accent)"
                      : "var(--card)",
                    border: isDone
                      ? "none"
                      : isActive
                      ? "none"
                      : "1px solid var(--card-border)",
                    color: isDone || isActive ? "white" : "var(--muted)",
                  }}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all"
                >
                  {isDone ? "✓" : s}
                </div>
                {isActive && (
                  <span
                    className="text-sm font-medium"
                    style={{ color: "var(--foreground)" }}
                  >
                    {label}
                  </span>
                )}
              </div>
              {s < 3 && (
                <div
                  style={{
                    background: isDone ? "#22c55e" : "var(--card-border)",
                  }}
                  className="h-px w-8 transition-all"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div>
          <h2 className="text-2xl font-bold mb-1">Upload your resume</h2>
          <p style={{ color: "var(--muted)" }} className="text-sm mb-6">
            We'll use this to personalize your interview questions.
          </p>
          <ResumeUploader onParsed={(text) => setResumeText(text)} />
          <button
            onClick={() => setStep(2)}
            disabled={!resumeText}
            style={{ background: "var(--accent)" }}
            className="mt-6 w-full rounded-xl py-3 text-white font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition"
          >
            Continue →
          </button>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div>
          <h2 className="text-2xl font-bold mb-1">Where are you interviewing?</h2>
          <p style={{ color: "var(--muted)" }} className="text-sm mb-6">
            Tell us the company and role you're targeting.
          </p>
          <div className="flex flex-col gap-4">
            {[
              {
                label: "Company Name",
                value: company,
                setter: setCompany,
                placeholder: "e.g. Google, Flipkart, Razorpay",
              },
              {
                label: "Role",
                value: role,
                setter: setRole,
                placeholder: "e.g. Software Engineer, Product Manager",
              },
            ].map((field) => (
              <div key={field.label}>
                <label
                  style={{ color: "var(--muted)" }}
                  className="block text-sm font-medium mb-1.5"
                >
                  {field.label}
                </label>
                <input
                  type="text"
                  value={field.value}
                  onChange={(e) => field.setter(e.target.value)}
                  placeholder={field.placeholder}
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--card-border)",
                    color: "var(--foreground)",
                  }}
                  className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep(1)}
              style={{
                border: "1px solid var(--card-border)",
                color: "var(--muted)",
              }}
              className="w-full rounded-xl py-3 font-semibold hover:opacity-80 transition"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!company || !role}
              style={{ background: "var(--accent)" }}
              className="w-full rounded-xl py-3 text-white font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition"
            >
              Continue →
            </button>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div>
          <h2 className="text-2xl font-bold mb-1">Paste the job description</h2>
          <p style={{ color: "var(--muted)" }} className="text-sm mb-6">
            Copy the full JD from the job posting.
          </p>
          <JDInput value={jdText} onChange={setJdText} />
          {error && (
            <p className="text-red-400 text-sm mt-3">{error}</p>
          )}
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep(2)}
              style={{
                border: "1px solid var(--card-border)",
                color: "var(--muted)",
              }}
              className="w-full rounded-xl py-3 font-semibold hover:opacity-80 transition"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={!jdText || loading}
              style={{ background: "var(--accent)" }}
              className="w-full rounded-xl py-3 text-white font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition"
            >
              {loading ? "Analyzing..." : "Analyze & Continue →"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}