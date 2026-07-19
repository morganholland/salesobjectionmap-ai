import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured." },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const { pitch, personas, industry, pricingContext } = body as {
      pitch?: string;
      personas?: string[];
      industry?: string;
      pricingContext?: string;
    };

    if (!pitch || !pitch.trim()) {
      return NextResponse.json(
        { error: "Product pitch is required." },
        { status: 400 }
      );
    }

    const personaList = personas?.length
      ? personas.join(", ")
      : "general buyer";

    const contextParts: string[] = [
      `Product pitch: ${pitch}`,
      `Target buyer personas: ${personaList}`,
    ];
    if (industry) contextParts.push(`Industry: ${industry}`);
    if (pricingContext) contextParts.push(`Pricing / known objections: ${pricingContext}`);

    const inputBlock = contextParts.join("\n");

    const systemPrompt = `You are a senior sales enablement strategist with 20+ years of experience coaching enterprise and SaaS sales teams. You specialize in objection handling, deal cycle acceleration, and persona-specific messaging.

Analyze the following sales context and produce a comprehensive objection map as JSON.

${inputBlock}

Return ONLY valid JSON with this exact structure:
{
  "summary": "A 2-3 sentence executive summary of the key objection landscape and recommended approach",
  "objections": [
    {
      "category": "Pricing" | "Timing" | "Competition" | "Trust" | "Fit" | "Process" | "Technical" | "Resource" | "Risk",
      "objection": "The specific objection a buyer would raise",
      "severity": "high" | "medium" | "low",
      "rebuttal": {
        "acknowledge": "Validate the concern — make the buyer feel heard",
        "reframe": "Shift the perspective to turn the objection into a strength",
        "evidence": "Concrete proof point, data, case study, or anecdote",
        "ask": "A discovery question to keep the conversation moving forward"
      }
    }
  ],
  "personaAngles": [
    {
      "persona": "The persona name (e.g. CFO, CTO)",
      "topConcern": "Their #1 hesitation or priority",
      "winningAngle": "The messaging angle most likely to win this persona over"
    }
  ],
  "dealRiskSignals": [
    {
      "signal": "A behavior or statement from the prospect that signals trouble",
      "meaning": "What this signal actually means for the deal",
      "recoveryMove": "The specific action to take to recover momentum"
    }
  ],
  "talkTrack": [
    "Quick-reference talking point 1",
    "Quick-reference talking point 2",
    "..."
  ]
}

Generate at least 5-8 objections covering the most likely categories. Provide persona angles for each persona listed. Include at least 4-5 deal risk signals. Make all talk track points concise and memorable.

Return ONLY valid JSON — no markdown fences, no commentary.`;

    const geminiBody = {
      contents: [
        {
          parts: [{ text: systemPrompt }],
        },
      ],
      generationConfig: {
        temperature: 0.6,
        responseMimeType: "application/json",
      },
    };

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const geminiRes = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(geminiBody),
    });

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error("Gemini API error:", errText);
      return NextResponse.json(
        { error: `Gemini API error: ${geminiRes.status}` },
        { status: 502 }
      );
    }

    const geminiData = await geminiRes.json();

    const textContent =
      geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!textContent) {
      return NextResponse.json(
        { error: "No content returned from Gemini." },
        { status: 502 }
      );
    }

    // Strip markdown fences if present
    const cleaned = textContent
      .replace(/^```(?:json)?\s*\n?/m, "")
      .replace(/\n?```\s*$/m, "")
      .trim();

    const result = JSON.parse(cleaned);

    return NextResponse.json(result);
  } catch (err: unknown) {
    console.error("Map error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
