import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Routes
app.post("/api/recommend", async (req, res) => {
  try {
    const { answers } = req.body;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user took a Dr Pepper personality quiz. Here are their answers: ${JSON.stringify(answers)}. 
      Based on their personality, recommend one of the following Dr Pepper flavors:
      - Dr Pepper Original (Classic, complex, bold, reliable)
      - Dr Pepper Cherry (Smooth, sweet, sophisticated, fruity)
      - Dr Pepper Cream Soda (Luxurious, silky, indulgent, warm)
      - Dr Pepper Zero Sugar (Modern, crisp, efficient, smart)
      - Dr Pepper Strawberries & Cream (Fresh, playful, dessert-loving, energetic)

      Return the recommendation in JSON format with 'flavor', 'reasoning' (1 sentence), and 'vibe' (a few emoji).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            flavor: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            vibe: { type: Type.STRING }
          },
          required: ["flavor", "reasoning", "vibe"]
        }
      }
    });

    res.json(JSON.parse(response.text));
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "Failed to get recommendation" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
