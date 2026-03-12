import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { AUDIT_SYSTEM_PROMPT } from "@/lib/prompt";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url, imageBase64, imageMimeType, context } = body;

    if (!url && !imageBase64) {
      return NextResponse.json(
        { error: "Provide a URL or upload a screenshot." },
        { status: 400 }
      );
    }

    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY not configured in .env.local" },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    // Use gemma-3n-e2b-it model
    const model = genAI.getGenerativeModel({
      model: "gemini-3-flash-preview",
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 4096,
      },
    });

    // Build content parts
    const parts: any[] = [];

    // Add image if provided (vision mode)
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: imageMimeType || "image/png",
          data: imageBase64,
        },
      });
    }

    // Build text prompt
    const textPrompt = `${AUDIT_SYSTEM_PROMPT}

---
Audit Target: ${url ? `URL → ${url}` : "Uploaded Screenshot"}
${context ? `Additional Context: ${context}` : ""}
${url && !imageBase64 ? `\nBased on the URL pattern and typical design patterns for this type of site, perform a realistic UX and accessibility audit. Be specific about common issues for this category of web application.` : ""}

Return ONLY the JSON object. No markdown. No explanation.`;

    parts.push({ text: textPrompt });

    const result = await model.generateContent({ contents: [{ role: "user", parts }] });
    const rawText = result.response.text();

    // Clean up response — strip markdown code fences if present
    const cleaned = rawText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    let auditData;
    try {
      auditData = JSON.parse(cleaned);
    } catch {
      // Try to extract JSON from the response
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        auditData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("Model did not return valid JSON. Try again.");
      }
    }

    return NextResponse.json({ success: true, data: auditData });
  } catch (err: any) {
    console.error("Audit API error:", err);
    return NextResponse.json(
      { error: err.message || "Audit failed. Please try again." },
      { status: 500 }
    );
  }
}
