import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION, FAQ_KNOWLEDGE_BASE, CLINICS, getKnowledgeBaseAnswer } from "./src/data/knowledgeBase.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function sanitizeText(str: string): string {
  if (!str) return "";
  return str
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/^[ \t]*[-•]\s*/gm, "")
    .replace(/\s*[-•]\s+/g, " ")
    .replace(/\s+-\s+/g, " ");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "Pawsy AI Server", timestamp: new Date().toISOString() });
  });

  // API Chat Endpoint for Pawsy AI
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body || {};

      if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: "Invalid request. 'messages' array is required." });
      }

      const lastUserMessage = [...messages].reverse().find((m: { role: string; text: string }) => m.role === "user")?.text || "";
      const directKbAnswer = getKnowledgeBaseAnswer(lastUserMessage);
      const isGenericFallback = directKbAnswer.startsWith("That's best answered by one of our vets directly!");

      // Priority 1: Direct Factual Knowledge Base Match
      if (!isGenericFallback) {
        let responseText = directKbAnswer;
        if (!responseText.includes("http") && !responseText.includes("3800")) {
          responseText += `\n\nNeed to see a vet? Book online for Park Ridge (${CLINICS.parkRidge.bookingLink}) or Browns Plains (${CLINICS.brownsPlains.bookingLink}), or call us directly!`;
        }
        return res.json({ reply: sanitizeText(responseText), source: "kb_match" });
      }

      // Priority 2: Gemini AI for complex conversational or edge-case queries
      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        try {
          const ai = new GoogleGenAI({
            apiKey: apiKey,
            httpOptions: {
              headers: {
                'User-Agent': 'aistudio-build'
              }
            }
          });

          // Build contents history
          const contents = messages.map((m: { role: string; text: string }) => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: m.text }]
          }));

          const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: contents,
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              temperature: 0.3,
            }
          });

          const replyText = response.text;
          if (replyText) {
            return res.json({ reply: sanitizeText(replyText), source: "gemini" });
          }
        } catch (geminiError) {
          console.error("Gemini API call error, falling back to Knowledge Base matcher:", geminiError);
        }
      }

      // Priority 3: Fallback message for unlisted / out-of-scope medical queries
      let responseText = directKbAnswer;
      if (!responseText.includes("http") && !responseText.includes("3800")) {
        responseText += `\n\nNeed to see a vet? Book online for Park Ridge (${CLINICS.parkRidge.bookingLink}) or Browns Plains (${CLINICS.brownsPlains.bookingLink}), or call us directly!`;
      }

      return res.json({ reply: sanitizeText(responseText), source: "kb_fallback" });

    } catch (err) {
      console.error("Error processing chat request:", err);
      res.status(500).json({
        error: "An unexpected error occurred while processing your query.",
        reply: "I'm having trouble connecting right now. Please call Park Ridge Animal Hospital directly on (07) 3800 1378 or Browns Plains Vet Surgery on (07) 3800 0369 for assistance!"
      });
    }
  });

  // Vite Integration
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Pawsy AI Server] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
