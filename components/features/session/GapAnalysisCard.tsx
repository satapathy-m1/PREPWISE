interface GapAnalysisCardProps {
  matches: string[];
  gaps: string[];
  suggestions: string[];
}

export default function GapAnalysisCard({
  matches,
  gaps,
  suggestions,
}: GapAnalysisCardProps) {
  const sections = [
    {
      title: "✓ Strong Matches",
      items: matches,
      bg: "rgba(34,197,94,0.08)",
      border: "rgba(34,197,94,0.2)",
      titleColor: "#4ade80",
      textColor: "#86efac",
    },
    {
      title: "⚠ Gaps to Address",
      items: gaps,
      bg: "rgba(245,158,11,0.08)",
      border: "rgba(245,158,11,0.2)",
      titleColor: "#fbbf24",
      textColor: "#fcd34d",
    },
    {
      title: "💡 Resume Suggestions",
      items: suggestions,
      bg: "rgba(99,102,241,0.08)",
      border: "rgba(99,102,241,0.2)",
      titleColor: "#818cf8",
      textColor: "#a5b4fc",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {sections.map((section) => (
        <div
          key={section.title}
          style={{
            background: section.bg,
            border: `1px solid ${section.border}`,
          }}
          className="rounded-2xl p-5"
        >
          <h3
            style={{ color: section.titleColor }}
            className="font-semibold mb-3 text-sm"
          >
            {section.title}
          </h3>
          <ul className="flex flex-col gap-2">
            {section.items.map((item, i) => (
              <li
                key={i}
                style={{ color: section.textColor }}
                className="text-sm flex gap-2"
              >
                <span className="mt-0.5 opacity-60">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}