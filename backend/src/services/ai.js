import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

export async function optimizeWithGemini(baseResume, jobDescription) {
  if (!process.env.GEMINI_API_KEY)
    throw new Error("Missing GEMINI_API_KEY in .env");

  const prompt = `
You are a professional resume optimization AI.
Optimize the following resume for the given job description.

--- JOB DESCRIPTION ---
${jobDescription}

--- BASE RESUME ---
${baseResume}

Return the improved resume text and a one-line summary of what changes you made.
`;

  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("Gemini API error:", data);
    throw new Error("Gemini API call failed");
  }

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const summary = text.split("\n").find((line) => line.toLowerCase().includes("summary")) || "";

  return { optimizedText: text, summary };
}
