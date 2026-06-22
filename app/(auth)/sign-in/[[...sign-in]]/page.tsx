import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div
      style={{ background: "var(--background)" }}
      className="flex min-h-screen items-center justify-center px-4"
    >
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
            Welcome back
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
            Sign in to continue your interview prep
          </p>
        </div>
        <SignIn
          appearance={{
            elements: {
              rootBox: "w-full",
              card: "bg-[#1a1a1a] border border-[#2a2a2a] shadow-xl rounded-2xl",
              headerTitle: "text-white",
              headerSubtitle: "text-zinc-400",
              socialButtonsBlockButton:
                "bg-[#232323] border border-[#2a2a2a] text-white hover:bg-[#2a2a2a]",
              dividerLine: "bg-[#2a2a2a]",
              dividerText: "text-zinc-500",
              formFieldLabel: "text-zinc-300",
              formFieldInput:
                "bg-[#232323] border border-[#2a2a2a] text-white rounded-lg focus:border-indigo-500",
              formButtonPrimary:
                "bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg",
              footerActionLink: "text-indigo-400 hover:text-indigo-300",
              identityPreviewText: "text-zinc-300",
              identityPreviewEditButton: "text-indigo-400",
            },
          }}
        />
      </div>
    </div>
  );
}