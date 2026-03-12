"use client";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface RadarData {
  subject: string;
  score: number;
  fullMark: number;
}

interface HeuristicsRadarProps {
  data: RadarData[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="px-3 py-2 rounded-lg text-xs font-mono"
        style={{ background: "#526D82", border: "1px solid #1a2d45", color: "#00d4ff" }}
      >
        {payload[0].payload.subject}: <strong>{payload[0].value}</strong>
      </div>
    );
  }
  return null;
};

export default function HeuristicsRadar({ data }: HeuristicsRadarProps) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
        <PolarGrid
          stroke="#1a2d45"
          strokeWidth={1}
        />
        <PolarAngleAxis
          dataKey="subject"
          tick={{
            fill: "#4a5568",
            fontSize: 10,
            fontFamily: "'DM Mono', monospace",
          }}
        />
        <Radar
          name="Score"
          dataKey="score"
          stroke="#00d4ff"
          fill="#00d4ff"
          fillOpacity={0.12}
          strokeWidth={2}
          dot={{ fill: "#00d4ff", r: 3, strokeWidth: 0 }}
        />
        <Tooltip content={<CustomTooltip />} />
      </RadarChart>
    </ResponsiveContainer>
  );
}
