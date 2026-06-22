"use client";

import { useRef, useState } from "react";

interface ResumeUploaderProps {
  onParsed: (text: string) => void;
}

export default function ResumeUploader({ onParsed }: ResumeUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed");
      return;
    }
    setFileName(file.name);
    setError(null);
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("resume", file);
      const res = await fetch("/api/resume/parse", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to parse PDF");
        return;
      }
      onParsed(data.text);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="w-full">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        style={{
          border: isDragging
            ? "2px dashed #6366f1"
            : "2px dashed var(--card-border)",
          background: isDragging
            ? "rgba(99,102,241,0.05)"
            : "var(--card)",
        }}
        className="rounded-2xl p-10 text-center cursor-pointer transition-all"
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
        {loading ? (
          <div className="flex flex-col items-center gap-2">
            <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            <p style={{ color: "var(--muted)" }} className="text-sm">
              Parsing your resume...
            </p>
          </div>
        ) : fileName ? (
          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl">✅</span>
            <p className="font-medium text-sm" style={{ color: "var(--foreground)" }}>
              {fileName}
            </p>
            <p style={{ color: "var(--muted)" }} className="text-xs">
              Click to replace
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl">📄</span>
            <p className="font-medium" style={{ color: "var(--foreground)" }}>
              Drop your resume here
            </p>
            <p style={{ color: "var(--muted)" }} className="text-sm">
              or click to browse — PDF only
            </p>
          </div>
        )}
      </div>
      {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
    </div>
  );
}