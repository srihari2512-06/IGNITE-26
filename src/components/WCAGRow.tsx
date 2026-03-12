"use client";

interface WCAGRowProps {
  item: {
    criterion: string;
    level: string;
    passed: boolean;
    issue: string;
    fix: string;
  };
  index: number;
}

export default function WCAGRow({ item, index }: WCAGRowProps) {
  return (
    <div
      className="flex gap-3 items-start p-3.5 rounded-xl border transition-all duration-200"
      style={{
        background: item.passed ? "rgba(0,229,160,0.04)" : "rgba(255,77,109,0.04)",
        borderColor: item.passed ? "rgba(0,229,160,0.15)" : "rgba(255,77,109,0.15)",
        animationDelay: `${index * 0.04}s`,
      }}
    >
      {/* Status icon */}
      <div className="flex-shrink-0 mt-0.5">
        {item.passed ? (
          <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs"
            style={{ background: "rgba(0,229,160,0.15)", color: "#00e5a0" }}>
            ✓
          </div>
        ) : (
          <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs"
            style={{ background: "rgba(255,77,109,0.15)", color: "#ff4d6d" }}>
            ✗
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <span className="text-xs font-bold font-mono text-text-primary">{item.criterion}</span>
          <span
            className="text-[9px] font-bold font-mono px-1.5 py-0.5 rounded tracking-widest"
            style={{
              background: item.level === "A" ? "rgba(74,127,165,0.2)" : "rgba(74,127,165,0.15)",
              color: "#4a7fa5",
              border: "1px solid rgba(74,127,165,0.3)",
            }}
          >
            WCAG {item.level}
          </span>
        </div>

        <p className="text-xs text-text-secondary font-body leading-relaxed">{item.issue}</p>

        {!item.passed && item.fix && (
          <p className="text-xs mt-1.5 leading-relaxed" style={{ color: "#5a9fd4" }}>
            <strong className="font-semibold">Fix: </strong>{item.fix}
          </p>
        )}
      </div>
    </div>
  );
}
