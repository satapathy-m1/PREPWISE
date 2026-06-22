export default function DashboardPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1
        className="text-3xl font-bold mb-2"
        style={{ color: "var(--foreground)" }}
      >
        Dashboard
      </h1>
      <p style={{ color: "var(--muted)" }}>
        Your interview history and progress will appear here.
      </p>
    </div>
  );
}