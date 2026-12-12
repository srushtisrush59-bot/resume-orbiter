import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { question, candidates } = await req.json();

    if (!question) {
      return NextResponse.json({ error: "Question is required" }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const systemPrompt = `You are OrbitHire AI, an expert recruiter assistant. 
Analyze the provided candidate data and answer the user's questions.
Focus on:
- Matching skills to potential roles.
- Identifying strengths and weaknesses.
- Summarizing profiles concisely.
- Providing data-driven hiring recommendations.

Keep your answers short, professional, and formatted in clean markdown if needed. 
Do not hallucinate facts not present in the candidate data.`;
    const userPrompt = `
Candidates Data:
${JSON.stringify(candidates, null, 2)}

User Question: ${question}
    `;

    const result = await model.generateContent([systemPrompt, userPrompt]);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ answer: text });
  } catch (error: any) {
    console.error("AI Assistant Error:", error);
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
