"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { getScoreColor, getSeverityConfig } from "@/lib/prompt";

interface HeuristicCardProps {
  h: {
    id: number;
    name: string;
    score: number;
    severity: string;
    issues: string[];
    fix: string;
  };
  index: number;
}

export default function HeuristicCard({ h, index }: HeuristicCardProps) {
  const [open, setOpen] = useState(false);
  const color = getScoreColor(h.score);
  const sev = getSeverityConfig(h.severity);
  // pass/fail based on score threshold (e.g. >=50)
  const passed = h.score >= 50;
  const bg = passed ? "rgba(0,229,160,0.04)" : "rgba(255,77,109,0.04)";
  const defaultBorder = passed ? "rgba(0,229,160,0.15)" : "rgba(255,77,109,0.15)";

  return (
    <div
      className="rounded-xl border transition-all duration-200 cursor-pointer overflow-hidden"
      style={{
        background: bg,
        borderColor: open ? "#2d4a6e" : defaultBorder,
        animationDelay: `${index * 0.06}s`,
      }}
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center gap-3 p-4">
        {/* ID Badge */}
        <div
          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono"
          style={{ background: "#0f1e35", color: "#4a7fa5" }}
        >
          H{h.id}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-sm font-medium text-text-primary font-body truncate">
              {h.name}
            </span>
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Severity badge */}
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded font-mono tracking-widest"
                style={{
                  background: sev.bg,
                  border: `1px solid ${sev.border}`,
                  color: sev.text,
                }}
              >
                {sev.label}
              </span>
              {/* Score */}
              <span className="text-sm font-bold font-mono" style={{ color }}>
                {h.score}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-1.5 bg-bg-border rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${h.score}%`, background: color }}
            />
          </div>
        </div>

        {/* Chevron */}
        <div className="flex-shrink-0 text-text-muted">
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </div>
      </div>

      {/* Expanded content */}
      {open && (
        <div className="px-4 pb-4 border-t border-bg-border pt-3 space-y-3">
          {h.issues && h.issues.length > 0 && (
            <div className="space-y-1.5">
              {h.issues.map((issue, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <span className="text-accent-red text-xs mt-0.5 flex-shrink-0">▸</span>
                  <p className="text-xs text-text-secondary font-body leading-relaxed">{issue}</p>
                </div>
              ))}
            </div>
          )}

          {h.fix && (
            <div
              className="rounded-lg p-3 border"
              style={{ background: "#08111e", borderColor: "#1a3a5f" }}
            >
              <span className="text-xs font-bold font-mono text-accent-cyan">FIX → </span>
              <span className="text-xs text-blue-300 font-body leading-relaxed">{h.fix}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
