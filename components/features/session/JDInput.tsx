"use client";

interface JDInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function JDInput({ value, onChange }: JDInputProps) {
  return (
    <div className="w-full">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste the full job description here..."
        rows={10}
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
          color: "var(--foreground)",
        }}
        className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
      />
      <p style={{ color: "var(--muted)" }} className="text-xs mt-1">
        {value.length} characters
      </p>
    </div>
  );
}