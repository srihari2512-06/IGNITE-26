import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UX Auditor AI — Heuristic & Accessibility Evaluator",
  description: "AI-powered UX heuristic evaluation and WCAG accessibility auditing tool",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg-primary min-h-screen grid-bg">{children}</body>
    </html>
  );
}
