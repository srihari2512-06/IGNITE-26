"use client";
import { getScoreColor, getGradeColor } from "@/lib/prompt";

interface ScoreRingProps {
  score: number;
  grade: string;
  size?: number;
}

export default function ScoreRing({ score, grade, size = 160 }: ScoreRingProps) {
  const r = 58;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = getScoreColor(score);
  const gradeColor = getGradeColor(grade);

  return (
    <div className="relative flex flex-col items-center">
      <svg
        width={size}
        height={size}
        viewBox="0 0 130 130"
        className="drop-shadow-lg"
        style={{ filter: `drop-shadow(0 0 20px ${color}44)` }}
      >
        {/* Track */}
        <circle cx="65" cy="65" r={r} fill="none" stroke="#1a2d45" strokeWidth="10" />
        {/* Progress */}
        <circle
          cx="65" cy="65" r={r}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 65 65)"
          style={{
            transition: "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
        {/* Score */}
        <text
          x="65" y="58"
          textAnchor="middle"
          fill={color}
          fontSize="28"
          fontWeight="700"
          fontFamily="'DM Mono', monospace"
        >
          {score}
        </text>
        <text
          x="65" y="72"
          textAnchor="middle"
          fill="#4a5568"
          fontSize="11"
          fontFamily="'DM Sans', sans-serif"
        >
          / 100
        </text>
        {/* Grade */}
        <text
          x="65" y="90"
          textAnchor="middle"
          fill={gradeColor}
          fontSize="14"
          fontWeight="600"
          fontFamily="'Syne', sans-serif"
          letterSpacing="2"
        >
          GRADE {grade}
        </text>
      </svg>
    </div>
  );
}
