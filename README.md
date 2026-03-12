# 🔬 UX Auditor AI

> AI-powered UX Heuristic Evaluation & Accessibility Auditor  
> Powered by **Gemma-3n-e2b-it** via Google AI Studio

---

## ⚡ Quick Start (5 minutes)

### 1. Install dependencies
```bash
npm install
```

### 2. Get your FREE Gemini API key
Go to → https://aistudio.google.com/app/apikey  
Click **"Create API Key"** — it's free.

### 3. Configure environment
```bash
cp .env.local.example .env.local
# Edit .env.local and paste your API key
```

### 4. Run the app
```bash
npm run dev
# Open http://localhost:3000
```

---

## 🏗️ Project Structure

```
src/
├── app/
│   ├── api/audit/route.ts   ← Next.js API route (Gemma integration)
│   ├── page.tsx             ← Main UI
│   ├── layout.tsx           ← Root layout
│   └── globals.css          ← Tailwind + custom styles
├── components/
│   ├── ScoreRing.tsx        ← Animated SVG score ring
│   ├── HeuristicCard.tsx    ← Expandable heuristic cards
│   ├── WCAGRow.tsx          ← WCAG criterion rows
│   ├── HeuristicsRadar.tsx  ← Recharts radar chart
│   └── LoadingState.tsx     ← Animated loading UI
└── lib/
    └── prompt.ts            ← System prompt + helpers
```

---

## 🔑 How It Works

1. **User inputs** a URL or uploads a screenshot
2. **Next.js API route** sends it to Gemma-3n-e2b-it via Google AI Studio
3. **Gemma evaluates** against Nielsen's 10 Heuristics + WCAG 2.1
4. **Structured JSON** is returned and rendered as a rich dashboard

---

## 🎯 Features

- ✅ Nielsen's 10 Usability Heuristics scoring
- ✅ WCAG 2.1 Level A & AA compliance check  
- ✅ Screenshot upload with drag-and-drop
- ✅ URL-based analysis
- ✅ Severity badges (Critical / Major / Minor)
- ✅ Interactive radar chart
- ✅ Priority fix recommendations
- ✅ JSON export
- ✅ Dark mode cyberpunk UI

---

## 🚀 Deploy

```bash
# Build for production
npm run build
npm start

# Or deploy to Vercel (free)
npx vercel --prod
```

Add `GEMINI_API_KEY` to your Vercel environment variables.
