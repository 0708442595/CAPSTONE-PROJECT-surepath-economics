import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { initializeDB, saveDB } from "./server-db";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API storage endpoints
app.get("/api/db", (req, res) => {
  try {
    const data = initializeDB();
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to load storage records." });
  }
});

app.post("/api/db", (req, res) => {
  try {
    const data = saveDB(req.body);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to save storage records." });
  }
});

// Initialize Gemini safely
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini client successfully initialized on backend server.");
  } catch (err) {
    console.error("Failed to initialize Gemini client:", err);
  }
} else {
  console.log("No custom GEMINI_API_KEY detected in env. Using realistic system assistant fallback responses.");
}

// Business Planning AI endpoint
app.post("/api/business-planner", async (req, res) => {
  const { messages, sector, budgetText, location } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid 'messages' format." });
  }

  // Fallback generator in case API key is missing
  if (!ai) {
    const lastUserMsg = messages[messages.length - 1]?.content || "";
    let mockContent = "";

    if (lastUserMsg.toLowerCase().includes("plan") || lastUserMsg.toLowerCase().includes("start")) {
      mockContent = `### Standard Micro-Business Plan for ${sector || "Agriculture/Fisheries"} in ${location || "Local Area"}
**1. Business Overview**
- **Sector:** ${sector || "General Retail/Services"}
- **Target Location:** ${location || "Community Neighborhood"}
- **Starting Budget:** ${budgetText || "Flexible Mobile Money Micro-grant"}

**2. Key Operations**
- Sourcing high-quality local raw materials directly from D2C producers on the SurePath marketplace.
- Offering specialized services backed by certified "Academy" badges.
- Standard mobile money checkout and cash escrow setups to guarantee consumer trust.

**3. Financial Micro-Forecast**
- **Sourcing costs:** 40% of starting budget.
- **Logistics (Boda-boda distribution):** 10% of revenue.
- **Direct profit margin:** ~50% per item/service sold.

**4. Suggested First Steps**
1. Post your first product or gig offering on the "Sell" tab.
2. Complete the "Financial Literacy" or "Sustainable Sourcing" bite-sized learning courses in the "Learn" Academy to boost your profile Trust Score.
3. Apply for the standard interest-free Micro-Grant ($150) under the "Grow" tab once you reach a Trust Score of 80+.

*Note: This is a placeholder business model built by the system. To access customized real-time AI generation, please configure your GEMINI_API_KEY in Settings > Secrets.*`;
    } else {
      mockContent = `Sure! Supporting your venture in **${sector || "your chosen sector"}** is our priority. 

To grow a successful local microbusiness:
1. **Verify your credentials**: Completing interactive quizzes on SurePath automatically generates verified Skill Badges on your profile, boosting customer trust.
2. **Accept Mobile Money**: Integrated digital wallet payments reduce friction and allow remote buyers or group purchase pools to coordinate instantly.
3. **Optimized Logistics**: Partner with local boda-boda (motorcycle) couriers in the Sell marketplace to handle fast physical distribution.

Ask me about setting up pricing, managing group bulk supplies, or writing a grant request!`;
    }

    // Simulate small latency
    await new Promise((resolve) => setTimeout(resolve, 800));
    return res.json({
      role: "model",
      content: mockContent,
      isMock: true
    });
  }

  try {
    const formattedHistory = messages.map((m: any) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }]
    }));

    // Custom system instructions
    const systemPrompt = `You are "SurePath AI Coach", a sympathetic, practical, and highly encouraging business mentor specializing in helping underprivileged youth and marginalized micro-entrepreneurs start local businesses with minimal capital.
Our youth platform "SurePath" connects them to:
- Learn: Skill validation and certifications.
- Earn: Micro-gigs, hyper-local delivery, agricultural helper.
- Sell: Selling daily catch, local harvest, or handmade crafts directly to the community.
- Grow: Mentors, micro-grants, and business plans.

Keep your layout highly scannable, using clear Markdown bullets, short paragraphs, bold text, and numbered steps. Limit complex business jargon. Focus on practical mobile money models, savings, and immediate steps they can take on SurePath. Currently counseling a user aiming for the sector: "${sector || "General Micro-Business"}" with starting resource level of "${budgetText || "minimal/grant-seeking"}" located in "${location || "a local developing region"}".`;

    const chatInstance = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    // Capture standard conversation
    // Gemini 3.5 SDK Chats takes sendMessage. We can provide history during creation!
    // Let's create chat with pre-populated history, except the last message, then send the last message.
    const history = formattedHistory.slice(0, formattedHistory.length - 1);
    const lastMessage = formattedHistory[formattedHistory.length - 1]?.parts[0]?.text || "Hello!";

    const initializedChat = ai.chats.create({
      model: "gemini-3.5-flash",
      history: history,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    const response = await initializedChat.sendMessage({
      message: lastMessage
    });

    return res.json({
      role: "model",
      content: response.text
    });
  } catch (error: any) {
    console.error("Error communicating with Gemini:", error);
    return res.status(500).json({ error: error.message || "Something went wrong during Gemini processing." });
  }
});

// Setup Vite Dev Middleware during development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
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
    console.log(`Server is running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
