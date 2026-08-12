import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION, FAQ_KNOWLEDGE_BASE, CLINICS } from "./src/data/knowledgeBase.js";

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

      // Smart Knowledge Base Matcher Fallback
      const lastUserMessage = [...messages].reverse().find((m: { role: string; text: string }) => m.role === "user")?.text || "";
      const queryLower = lastUserMessage.toLowerCase();

      let matchedAnswer = "";

      // Match specific triggers
      if (queryLower.includes("price") || queryLower.includes("cost") || queryLower.includes("fee") || queryLower.includes("how much")) {
        if (queryLower.includes("hydro") || queryLower.includes("bath") || queryLower.includes("wash")) {
          matchedAnswer = "Hydrobaths run Saturday mornings 8:30am to 12noon at Park Ridge Animal Hospital for $20, including bath, dry, ear clean, and nail trim.";
        } else if (queryLower.includes("teeth") || queryLower.includes("dental")) {
          matchedAnswer = "We offer free dental checks at both clinics! For dental x-rays, cleaning, or extractions, please call us to get an estimate.";
        } else {
          matchedAnswer = "Only hydrobaths ($20 at Park Ridge on Saturday mornings) and dental checks (free) have fixed published pricing. For consultation fees or procedure estimates, please call Park Ridge on (07) 3800 1378 or Browns Plains on (07) 3800 0369 directly.";
        }
      } else if (queryLower.includes("hour") || queryLower.includes("open") || queryLower.includes("close") || queryLower.includes("time")) {
        if (queryLower.includes("browns")) {
          matchedAnswer = `Browns Plains Veterinary Surgery opening hours:\nMonday to Friday: 8am to 5:30pm\nSaturday: 8am to 12pm\nSunday: Closed\nCall Browns Plains directly on ${CLINICS.brownsPlains.phone} or book online at ${CLINICS.brownsPlains.bookingLink}`;
        } else if (queryLower.includes("park ridge")) {
          matchedAnswer = `Park Ridge Animal Hospital opening hours:\nMonday, Tuesday & Friday: 7am to 8pm\nWednesday & Thursday: 8am to 7pm\nSaturday & Sunday: 9am to 6pm\nModified hours apply on public holidays (except Good Friday and Christmas Day).\nCall Park Ridge on ${CLINICS.parkRidge.phone} or book online at ${CLINICS.parkRidge.bookingLink}`;
        } else {
          matchedAnswer = `We have two convenient locations in Logan West:\n\nPark Ridge Animal Hospital:\nMon, Tue & Fri: 7am to 8pm\nWed & Thu: 8am to 7pm\nSat & Sun: 9am to 6pm\nPhone: (07) 3800 1378\n\nBrowns Plains Vet Surgery:\nMon to Fri: 8am to 5:30pm\nSat: 8am to 12pm (Closed Sun)\nPhone: (07) 3800 0369`;
        }
      } else if (queryLower.includes("emergency") || queryLower.includes("urgent") || queryLower.includes("sick") || queryLower.includes("bleeding") || queryLower.includes("vomit") || queryLower.includes("poison") || queryLower.includes("pain")) {
        matchedAnswer = "Appointments are needed for standard consultations, but EMERGENCIES are seen at any time and given top priority! Please call Park Ridge immediately on (07) 3800 1378 or Browns Plains on (07) 3800 0369 so our team can prepare for your arrival.";
      } else if (queryLower.includes("book") || queryLower.includes("appointment")) {
        matchedAnswer = `You can easily book online 24/7 or give us a call!\n\nBook for Park Ridge Animal Hospital: ${CLINICS.parkRidge.bookingLink} or call (07) 3800 1378\nBook for Browns Plains Vet Surgery: ${CLINICS.brownsPlains.bookingLink} or call (07) 3800 0369\n\nStandard consultations are 20 minutes (30 minutes for new clients or new puppies/kittens).`;
      } else {
        // Keyword score match across FAQ knowledge base
        let bestScore = 0;
        let bestMatch: (typeof FAQ_KNOWLEDGE_BASE)[0] | null = null;

        for (const item of FAQ_KNOWLEDGE_BASE) {
          const itemText = (item.question + " " + item.answer).toLowerCase();
          const words = queryLower.split(/\W+/).filter(w => w.length > 3);
          let score = 0;
          for (const word of words) {
            if (itemText.includes(word)) score += 1;
          }
          if (score > bestScore) {
            bestScore = score;
            bestMatch = item;
          }
        }

        if (bestMatch && bestScore > 0) {
          matchedAnswer = bestMatch.answer;
        } else {
          matchedAnswer = "That's best answered by one of our vets directly, as every pet's situation is unique! Please call Park Ridge Animal Hospital on (07) 3800 1378 or Browns Plains Veterinary Surgery on (07) 3800 0369, or book an appointment online.";
        }
      }

      // Add booking CTA if relevant
      let responseText = matchedAnswer;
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
