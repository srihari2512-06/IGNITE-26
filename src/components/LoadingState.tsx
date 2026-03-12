"use client";
import { useEffect, useState } from "react";

const STEPS = [
  { label: "Capturing interface", icon: "📸" },
  { label: "Analyzing 10 heuristics", icon: "🔍" },
  { label: "Checking WCAG 2.1 compliance", icon: "♿" },
  { label: "Generating recommendations", icon: "💡" },
];

export default function LoadingState() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-20 space-y-8">
      {/* Animated scanner */}
      <div className="relative w-24 h-24">
        <div
          className="absolute inset-0 rounded-2xl border-2 animate-pulse"
          style={{ borderColor: "#00d4ff33", background: "#00d4ff08" }}
        />
        <div
          className="absolute inset-0 rounded-2xl border-2"
          style={{ borderColor: "#00d4ff" }}
        />
        {/* Corner accents */}
        {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map((pos, i) => (
          <div
            key={i}
            className={`absolute ${pos} w-4 h-4 border-2`}
            style={{
              borderColor: "#00d4ff",
              borderRadius: i === 0 ? "4px 0 0 0" : i === 1 ? "0 4px 0 0" : i === 2 ? "0 0 0 4px" : "0 0 4px 0",
              borderRight: i === 0 || i === 2 ? "none" : undefined,
              borderLeft: i === 1 || i === 3 ? "none" : undefined,
              borderBottom: i === 0 || i === 1 ? "none" : undefined,
              borderTop: i === 2 || i === 3 ? "none" : undefined,
            }}
          />
        ))}
        <div className="absolute inset-0 flex items-center justify-center text-3xl">
          🔬
        </div>
      </div>

      {/* Step progress */}
      <div className="space-y-3 w-full max-w-xs">
        {STEPS.map((s, i) => (
          <div
            key={i}
            className="flex items-center gap-3 transition-all duration-500"
            style={{ opacity: i <= step ? 1 : 0.3 }}
          >
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0"
              style={{
                background: i < step ? "rgba(0,229,160,0.2)" : i === step ? "rgba(0,212,255,0.2)" : "#1a2d45",
                border: `1px solid ${i < step ? "#00e5a055" : i === step ? "#00d4ff55" : "#1a2d45"}`,
              }}
            >
              {i < step ? (
                <span style={{ color: "#00e5a0" }}>✓</span>
              ) : i === step ? (
                <span className="text-accent-cyan animate-pulse">{s.icon}</span>
              ) : (
                <span className="text-text-muted">○</span>
              )}
            </div>
            <span
              className="text-sm font-body"
              style={{ color: i === step ? "#e2eaf6" : i < step ? "#00e5a0" : "#4a5568" }}
            >
              {s.label}{i === step ? "..." : i < step ? " ✓" : ""}
            </span>
          </div>
        ))}
      </div>

      <p className="text-text-muted text-xs font-mono tracking-widest animate-pulse">
        THIS MAY TAKE 15–30 SECONDS
      </p>
    </div>
  );
}
