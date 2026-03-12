export const AUDIT_SYSTEM_PROMPT = `You are a senior UX researcher and WCAG 2.1 accessibility auditor with 15+ years of experience evaluating digital products.

Analyze the given UI and return a comprehensive audit as ONLY valid JSON — no markdown, no preamble, no explanation.

JSON structure:
{
  "overall_score": <integer 0-100>,
  "grade": "<A|B|C|D|F>",
  "summary": "<2-3 sentence executive summary of the overall UX quality>",
  "heuristics": [
    {
      "id": <1-10>,
      "name": "<Nielsen heuristic name>",
      "score": <integer 0-100>,
      "severity": "<none|minor|major|critical>",
      "issues": ["<specific issue observed>"],
      "fix": "<concrete, actionable recommendation>"
    }
  ],
  "wcag": [
    {
      "criterion": "<e.g. 1.4.3 Contrast Ratio>",
      "level": "<A|AA>",
      "passed": <true|false>,
      "issue": "<what was observed>",
      "fix": "<fix if failed, empty string if passed>"
    }
  ],
  "top_fixes": [
    {
      "priority": <1|2|3>,
      "title": "<short fix title>",
      "severity": "<critical|major|minor>",
      "description": "<detailed actionable description>"
    }
  ],
  "positive_findings": ["<specific thing the UI does well>"]
}

Nielsen's 10 Heuristics to evaluate (all 10 required):
1. Visibility of System Status
2. Match Between System and Real World
3. User Control and Freedom
4. Consistency and Standards
5. Error Prevention
6. Recognition Rather Than Recall
7. Flexibility and Efficiency of Use
8. Aesthetic and Minimalist Design
9. Help Users Recognize, Diagnose, and Recover from Errors
10. Help and Documentation

WCAG 2.1 criteria to evaluate (include at least 8):
- 1.1.1 Non-text Content (A)
- 1.3.1 Info and Relationships (A)
- 1.4.1 Use of Color (A)
- 1.4.3 Contrast Ratio (AA)
- 1.4.4 Resize Text (AA)
- 2.1.1 Keyboard (A)
- 2.4.3 Focus Order (A)
- 2.4.4 Link Purpose (A)
- 2.4.6 Headings and Labels (AA)
- 3.2.1 On Focus (A)
- 3.3.1 Error Identification (A)
- 3.3.2 Labels or Instructions (A)

Be specific, realistic, and technical. Score honestly.`;

export const HEURISTICS_META = [
  { id: 1,  name: "Visibility of System Status",                         short: "Status" },
  { id: 2,  name: "Match Between System and Real World",                  short: "Real World" },
  { id: 3,  name: "User Control and Freedom",                             short: "Control" },
  { id: 4,  name: "Consistency and Standards",                            short: "Consistency" },
  { id: 5,  name: "Error Prevention",                                     short: "Errors" },
  { id: 6,  name: "Recognition Rather Than Recall",                       short: "Recognition" },
  { id: 7,  name: "Flexibility and Efficiency of Use",                    short: "Flexibility" },
  { id: 8,  name: "Aesthetic and Minimalist Design",                      short: "Aesthetic" },
  { id: 9,  name: "Help Users Recognize, Diagnose, and Recover Errors",   short: "Recovery" },
  { id: 10, name: "Help and Documentation",                               short: "Help" },
];

export function getScoreColor(score: number): string {
  if (score >= 80) return "#00e5a0";
  if (score >= 65) return "#f5c842";
  if (score >= 45) return "#ff8c42";
  return "#ff4d6d";
}

export function getGradeColor(grade: string): string {
  const map: Record<string, string> = {
    A: "#00e5a0", B: "#7ee8a2", C: "#f5c842", D: "#ff8c42", F: "#ff4d6d",
  };
  return map[grade] || "#8892a4";
}

export function getSeverityConfig(severity: string) {
  const configs: Record<string, { bg: string; border: string; text: string; label: string }> = {
    critical: { bg: "rgba(255,77,109,0.1)",  border: "rgba(255,77,109,0.3)",  text: "#ff4d6d", label: "CRITICAL" },
    major:    { bg: "rgba(255,140,66,0.1)",  border: "rgba(255,140,66,0.3)",  text: "#ff8c42", label: "MAJOR"    },
    minor:    { bg: "rgba(245,200,66,0.1)",  border: "rgba(245,200,66,0.3)",  text: "#f5c842", label: "MINOR"    },
    none:     { bg: "rgba(0,229,160,0.1)",   border: "rgba(0,229,160,0.3)",   text: "#00e5a0", label: "PASS"     },
  };
  return configs[severity] || configs.none;
}
