import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-4xl font-bold">PrepWise</h1>
      <p className="text-lg text-gray-600 max-w-md">
        AI-powered mock interviews tailored to your resume and the exact job you want.
      </p>
      <div className="flex gap-4">
        <Link
          href="/sign-up"
          className="rounded-lg bg-black px-6 py-3 text-white font-medium hover:bg-gray-800 transition"
        >
          Get Started
        </Link>
        <Link
          href="/sign-in"
          className="rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-gray-50 transition"
        >
          Sign In
        </Link>
      </div>
    </main>
  );
}