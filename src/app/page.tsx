"use client";

import { useState, useRef, useCallback } from "react";
import { Upload, Link, Scan, AlertTriangle, CheckCircle, Info, Download } from "lucide-react";
import ScoreRing from "@/components/ScoreRing";
import HeuristicCard from "@/components/HeuristicCard";
import WCAGRow from "@/components/WCAGRow";
import HeuristicsRadar from "@/components/HeuristicsRadar";
import LoadingState from "@/components/LoadingState";
import { HEURISTICS_META, getSeverityConfig } from "@/lib/prompt";
import { DemoOne } from "./components/demo";

type InputMode = "url" | "screenshot";
type ActiveTab = "overview" | "heuristics" | "wcag" | "fixes";

interface AuditResult {
  overall_score: number;
  grade: string;
  summary: string;
  heuristics: Array<{
    id: number;
    name: string;
    score: number;
    severity: string;
    issues: string[];
    fix: string;
  }>;
  wcag: Array<{
    criterion: string;
    level: string;
    passed: boolean;
    issue: string;
    fix: string;
  }>;
  top_fixes: Array<{
    priority: number;
    title: string;
    severity: string;
    description: string;
  }>;
  positive_findings: string[];
}

export default function Home() {
  const [mode, setMode] = useState<InputMode>("url");
  const [url, setUrl] = useState("");
  const [context, setContext] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState("image/png");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setImageMime(file.type);
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setImage(result);
      setImageBase64(result.split(",")[1]);
    };
    reader.readAsDataURL(file);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, []);

  const runAudit = async () => {
    if (mode === "url" && !url.trim()) return;
    if (mode === "screenshot" && !imageBase64) return;

    setLoading(true);
    setResult(null);
    setError("");
    setActiveTab("overview");

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: mode === "url" ? url : null,
          imageBase64: mode === "screenshot" ? imageBase64 : null,
          imageMimeType: imageMime,
          context,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Audit failed");
      setResult(data.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const radarData = result?.heuristics?.map((h) => ({
    subject: HEURISTICS_META.find((m) => m.id === h.id)?.short || `H${h.id}`,
    score: h.score,
    fullMark: 100,
  })) || [];

  const wcagPass = result?.wcag?.filter((w) => w.passed).length || 0;
  const wcagFail = result?.wcag?.filter((w) => !w.passed).length || 0;
  const criticalCount = result?.heuristics?.filter((h) => h.severity === "critical").length || 0;

  const exportReport = () => {
    if (!result) return;
    const json = JSON.stringify(result, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `ux-audit-${Date.now()}.json`;
    a.click();
  };

  const tabs: { id: ActiveTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "heuristics", label: `Heuristics (${result?.heuristics?.length || 10})` },
    { id: "wcag", label: `WCAG (${result?.wcag?.length || 0})` },
    { id: "fixes", label: "Priority Fixes" },
  ];

  return (
    <div className="min-h-screen font-body relative">
      <DemoOne isBackground={true} />
      {/* Header */}
      <header className=" top-0 z-50"
        style={{ background:"" }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
              style={{ background: "#EEEEEE", border: "1px solid #00d4ff33" }}>
            </div>
            <div>
              <h1 className="text-sm font-bold font-display color: rgb(226 234 246) ">UX AUDITOR AI</h1>
              <p className="text-[10px] font-mono color: rgb(74 85 104) ">POWERED BY CodeKnights</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            <span className="text-xs font-mono text-text-muted">SYSTEM ONLINE</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8 relative z-10">
        {/* Hero */}
        {!result && !loading && (
          <div className="text-center space-y-4 py-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono border"
              style={{color: "#EEEEEE" }}>
              <span className="animate-pulse">●</span> Nielsen Heuristics + WCAG 2.1 Evaluation
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display leading-tight">
              <span style={{ color: "#EEEEEE" }}>Audit Any UI in</span>{" "}
              <span style={{ background: "linear-gradient(to right, #2d4a6e, #393E46)", WebkitBackgroundClip: "text", color: "transparent" }}>Seconds</span>
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto text-base leading-relaxed">
              Paste a URL or upload a screenshot. Get a comprehensive UX heuristic evaluation
              and WCAG accessibility audit powered by Gemini AI.
            </p>
          </div>
        )}

        {/* Input Panel */}
        <div
          className="rounded-2xl border p-6 space-y-5 animate-fade-up stagger-2"
          style={{ background: "", borderColor: "transparent" }}
        >
          {/* Mode toggle */}
          <div className="flex gap-2">
            {(["url", "screenshot"] as InputMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  background: mode === m ? "#2d4a6e" : "#EEEEEE",
                  border: `1px solid ${mode === m ? "#00d4ff44" : "#1a2d45"}`,
                  color: mode === m ? "#00d4ff" : "#4a5568",
                }}
              >
                {m === "url" ? <Link size={14} /> : <Upload size={14} />}
                {m === "url" ? "URL" : "Screenshot"}
              </button>
            ))}
          </div>

          {/* URL input */}
          {mode === "url" && (
            <div className="space-y-3">
              <div className="flex gap-3">
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && runAudit()}
                  placeholder="https://example.com"
                  className="flex-1 rounded-xl px-4 py-3 text-sm font-mono outline-none transition-all duration-200"
                  style={{
                    background: "#070c14",
                    border: "1px solid #1a2d45",
                    color: "#e2eaf6",
                    caretColor: "#00d4ff",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#00d4ff44")}
                  onBlur={(e) => (e.target.style.borderColor = "#1a2d45")}
                />
              </div>
            </div>
          )}

          {/* Screenshot upload */}
          {mode === "screenshot" && (
            <div
              className="rounded-xl border-2 transition-all duration-200 cursor-pointer"
              style={{
                borderColor: dragOver ? "#00d4ff66" : "#1a2d45",
                background: dragOver ? "rgba(0,212,255,0.05)" : "#070c14",
              }}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              onClick={() => fileRef.current?.click()}
            >
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              />
              {image ? (
                <div className="relative">
                  <img src={image} alt="Uploaded" className="w-full max-h-56 object-contain rounded-xl p-2" />
                  <div className="absolute top-2 right-2 px-2 py-1 rounded text-xs font-mono"
                    style={{ background: "rgba(0,229,160,0.15)", color: "#00e5a0", border: "1px solid #00e5a033" }}>
                    ✓ Ready
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 py-10">
                  <Upload size={28} style={{ color: "#1a2d45" }} />
                  <p className="text-text-muted text-sm">Drop screenshot here or <span style={{ color: "#00d4ff" }}>browse</span></p>
                  <p className="text-text-muted text-xs font-mono">PNG, JPG, WEBP</p>
                </div>
              )}
            </div>
          )}

          {/* Optional context */}
          <input
            type="text"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="Optional: Describe the app (e.g. 'e-commerce checkout flow')"
            className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200"
            style={{
              background: "#070c14",
              border: "1px solid #1a2d45",
              color: "#e2eaf6",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#00d4ff44")}
            onBlur={(e) => (e.target.style.borderColor = "#1a2d45")}
          />

          {/* Audit button */}
          <button
            onClick={runAudit}
            disabled={loading || (mode === "url" ? !url.trim() : !imageBase64)}
            className="w-full py-3.5 rounded-xl font-bold text-sm font-display tracking-widest flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(135deg, #00d4ff, #00a8cc)",
              color: "#070c14",
            }}
            onMouseEnter={(e) => !loading && (e.currentTarget.style.opacity = "0.9")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <Scan size={16} />
            {loading ? "AUDITING..." : "RUN AUDIT"}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-xl p-4 flex gap-3 items-start animate-fade-up"
            style={{ background: "rgba(255,77,109,0.08)", border: "1px solid rgba(255,77,109,0.25)" }}>
            <AlertTriangle size={16} style={{ color: "#ff4d6d", flexShrink: 0, marginTop: 2 }} />
            <div>
              <p className="text-sm font-semibold text-accent-red">Audit Failed</p>
              <p className="text-xs text-text-secondary mt-0.5">{error}</p>
              <p className="text-xs text-text-muted mt-1">Make sure GEMINI_API_KEY is set in .env.local</p>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && <LoadingState />}

        {/* Results */}
        {result && !loading && (
          <div className="space-y-6 animate-fade-up">
            {/* Summary bar */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold font-display text-text-primary">Audit Complete</h3>
                <p className="text-xs font-mono text-text-muted mt-0.5">
                  {mode === "url" ? url : "Uploaded Screenshot"}
                </p>
              </div>
              <button
                onClick={exportReport}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all duration-200"
                style={{ background: "#0c1523", border: "1px solid #1a2d45", color: "#8892a4" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#2d4a6e"; e.currentTarget.style.color = "#e2eaf6"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#1a2d45"; e.currentTarget.style.color = "#8892a4"; }}
              >
                <Download size={12} /> Export JSON
              </button>
            </div>

            {/* Score overview cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Main score */}
              <div className="col-span-2 md:col-span-1 rounded-2xl border p-5 flex flex-col items-center justify-center"
                style={{ background: "#0c1523", borderColor: "#1a2d45" }}>
                <ScoreRing score={result.overall_score} grade={result.grade} size={150} />
                <p className="text-xs font-mono text-text-muted mt-2 tracking-widest">OVERALL SCORE</p>
              </div>

              {/* Stats */}
              {[
                { label: "WCAG Passed", value: `${wcagPass}/${wcagPass + wcagFail}`, icon: <CheckCircle size={16} />, color: "#00e5a0" },
                { label: "WCAG Failed", value: wcagFail, icon: <AlertTriangle size={16} />, color: "#ff4d6d" },
                { label: "Critical Issues", value: criticalCount, icon: <AlertTriangle size={16} />, color: "#ff8c42" },
              ].map((stat, i) => (
                <div key={i} className="rounded-2xl border p-5 flex flex-col justify-between"
                  style={{ background: "#0c1523", borderColor: "#1a2d45" }}>
                  <div style={{ color: stat.color }}>{stat.icon}</div>
                  <div>
                    <div className="text-3xl font-bold font-mono" style={{ color: stat.color }}>{stat.value}</div>
                    <div className="text-xs font-mono text-text-muted mt-1 tracking-widest">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="rounded-2xl border p-5"
              style={{ background: "#0c1523", borderColor: "#1a2d45" }}>
              <div className="flex items-center gap-2 mb-3">
                <Info size={14} style={{ color: "#00d4ff" }} />
                <span className="text-xs font-mono text-accent-cyan tracking-widest">EXECUTIVE SUMMARY</span>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{result.summary}</p>

              {result.positive_findings?.length > 0 && (
                <div className="mt-4 space-y-1.5">
                  <p className="text-xs font-mono text-accent-green tracking-widest mb-2">WHAT WORKS WELL</p>
                  {result.positive_findings.map((p, i) => (
                    <div key={i} className="flex gap-2 items-start">
                      <span className="text-accent-green text-xs flex-shrink-0 mt-0.5">✓</span>
                      <p className="text-xs text-text-secondary">{p}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-bg-border">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="px-4 py-2.5 text-xs font-mono tracking-wider transition-all duration-200 relative"
                  style={{
                    color: activeTab === tab.id ? "#00d4ff" : "#4a5568",
                    borderBottom: activeTab === tab.id ? "2px solid #00d4ff" : "2px solid transparent",
                    marginBottom: "-1px",
                  }}
                >
                  {tab.label.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === "overview" && (
              <div className="rounded-2xl border p-6"
                style={{ background: "#0c1523", borderColor: "#1a2d45" }}>
                <p className="text-xs font-mono text-text-muted tracking-widest mb-4">HEURISTICS RADAR</p>
                <HeuristicsRadar data={radarData} />
              </div>
            )}

            {activeTab === "heuristics" && (
              <div className="space-y-3">
                {result.heuristics.map((h, i) => (
                  <HeuristicCard key={h.id} h={h} index={i} />
                ))}
              </div>
            )}

            {activeTab === "wcag" && (
              <div className="space-y-2.5">
                {result.wcag.map((w, i) => (
                  <WCAGRow key={i} item={w} index={i} />
                ))}
              </div>
            )}

            {activeTab === "fixes" && (
              <div className="space-y-4">
                {result.top_fixes?.map((fix, i) => {
                  const sev = getSeverityConfig(fix.severity);
                  return (
                    <div
                      key={i}
                      className="rounded-xl border p-5 space-y-2 animate-fade-up"
                      style={{
                        background: fix.severity === 'critical' ? "rgba(255,77,109,0.04)" : "rgba(0,229,160,0.04)",
                        borderColor: fix.severity === 'critical' ? "rgba(255,77,109,0.15)" : "rgba(0,229,160,0.15)",
                        animationDelay: `${i * 0.1}s`,
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold font-mono flex-shrink-0"
                          style={{ background: sev.bg, color: sev.text, border: `1px solid ${sev.border}` }}
                        >
                          {fix.priority}
                        </div>
                        <div className="flex-1 flex items-center justify-between gap-2">
                          <h4 className="text-sm font-semibold text-text-primary font-display">{fix.title}</h4>
                          <span
                            className="text-[10px] font-bold font-mono px-2 py-0.5 rounded tracking-widest flex-shrink-0"
                            style={{ background: sev.bg, color: sev.text, border: `1px solid ${sev.border}` }}
                          >
                            {sev.label}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-text-secondary leading-relaxed ml-11">{fix.description}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-bg-border mt-16 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs font-mono text-text-muted">
            UX AUDITOR AI — Nielsen Heuristics + WCAG 2.1
          </p>
          <p className="text-xs font-mono text-text-muted">
            Powered by <span style={{ color: "#00d4ff" }}>Gemini</span> 
          </p>
        </div>
      </footer>
    </div>
  );
}
