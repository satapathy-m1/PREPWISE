import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const clerkUser = await currentUser();
  if (clerkUser) {
    const existingUser = await db.user.findUnique({
      where: { clerkId: userId },
    });
    if (!existingUser) {
      await db.user.create({
        data: {
          clerkId: userId,
          email: clerkUser.emailAddresses[0]?.emailAddress ?? "",
          name:
            [clerkUser.firstName, clerkUser.lastName]
              .filter(Boolean)
              .join(" ") || null,
        },
      });
    }
  }

  return (
    <div
      style={{ background: "var(--background)", color: "var(--foreground)" }}
      className="min-h-screen flex flex-col"
    >
      <nav
        style={{
          background: "var(--card)",
          borderBottom: "1px solid var(--card-border)",
        }}
        className="flex items-center justify-between px-6 py-4"
      >
        <Link
          href="/dashboard"
          className="font-bold text-lg tracking-tight"
          style={{ color: "var(--foreground)" }}
        >
          Prep<span style={{ color: "var(--accent)" }}>Wise</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/session/new"
            style={{ background: "var(--accent)" }}
            className="rounded-lg px-4 py-2 text-sm text-white font-medium hover:opacity-90 transition"
          >
            + New Interview
          </Link>
          <UserButton />
        </div>
      </nav>
      <main className="flex-1">{children}</main>
    </div>
  );
}