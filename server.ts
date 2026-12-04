import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MODEL_NAME = "gemini-4-hydrogen";

function getGeminiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === "MY_GEMINI_API_KEY" || key === "YOUR_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function sanitizeText(value: unknown, maxLen = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function sanitizeStringArray(value: unknown, maxItems = 15, maxLen = 80): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    .slice(0, maxItems)
    .map((item) => item.trim().slice(0, maxLen));
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    const ai = getGeminiClient();
    res.json({
      status: "ok",
      geminiConfigured: Boolean(ai),
      model: MODEL_NAME,
    });
  });

  app.post("/api/ai/plan", async (req, res) => {
    const profile = req.body?.profile;
    if (!profile || typeof profile !== "object") {
      res.status(400).json({ error: "Missing valid student profile." });
      return;
    }

    const name = sanitizeText(profile.name, 80) || "Student";
    const educationLevel = sanitizeText(profile.educationLevel, 80);
    const currentQualification = sanitizeText(profile.currentQualification, 120);
    const academicStream = sanitizeText(profile.academicStream, 120);
    const interests = sanitizeStringArray(profile.interests);
    const existingSkills = sanitizeStringArray(profile.existingSkills);
    const careerGoals = sanitizeText(profile.careerGoals, 400);
    const preferredLearningStyle = sanitizeText(profile.preferredLearningStyle, 80);
    const focusCareerTitle = sanitizeText(req.body?.focusCareerTitle, 120);

    if (!educationLevel || interests.length === 0) {
      res.status(400).json({ error: "Education level and at least one interest are required." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.json({
        aiAvailable: false,
        reason: "GEMINI_API_KEY is not configured in environment secrets.",
      });
      return;
    }

    try {
      const prompt = `Create a deeply personalized career guidance plan for this student:
- Name: ${name}
- Education Level: ${educationLevel}
- Current Qualification: ${currentQualification}
- Academic Stream: ${academicStream}
- Interests: ${interests.join(", ")}
- Existing Skills: ${existingSkills.join(", ") || "Beginner / None listed"}
- Career Goals: ${careerGoals}
- Preferred Learning Style: ${preferredLearningStyle}
${focusCareerTitle ? `- Target Focus Career: ${focusCareerTitle}` : ""}

Rules:
1. If the student is in Class 10 or Class 11-12, prioritize academic stream selection (e.g., Science PCM, Science PCB, Commerce with Math, Arts/Humanities) alongside early career paths and explain the trade-offs clearly.
2. Sequence the learning roadmap strictly from Beginner -> Intermediate -> Advanced (6 modules total, 2 per level) adapted to their existing skills and preferred learning style.
3. Provide 3 practical hands-on projects with clear implementation steps.
4. Provide 4 concrete weekly goals.
5. Keep resource URLs strictly to reputable, real top-level learning domains (e.g., https://developer.mozilla.org, https://www.freecodecamp.org, https://www.khanacademy.org, https://ncert.nic.in, https://corporatefinanceinstitute.com, https://react.dev, https://www.coursera.org, https://sqlbolt.com).`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            "You are CareerOS, a senior academic advisor and career strategist. Be specific, realistic, structured, and never generic.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              headline: { type: Type.STRING },
              advisorSummary: { type: Type.STRING },
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    category: { type: Type.STRING },
                    fitScore: { type: Type.INTEGER },
                    summary: { type: Type.STRING },
                    whyItMatches: { type: Type.STRING },
                    requiredQualifications: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    technicalSkills: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    softSkills: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    careerOpportunities: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    entrySalaryRange: { type: Type.STRING },
                    timeToReadiness: { type: Type.STRING },
                    nextMilestone: { type: Type.STRING },
                  },
                },
              },
              roadmap: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    level: { type: Type.STRING },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    skillsToLearn: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    weeklyGoal: { type: Type.STRING },
                    estimatedDuration: { type: Type.STRING },
                    resources: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          title: { type: Type.STRING },
                          provider: { type: Type.STRING },
                          url: { type: Type.STRING },
                          type: { type: Type.STRING },
                        },
                      },
                    },
                  },
                },
              },
              projects: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    difficulty: { type: Type.STRING },
                    technologies: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    skillsGained: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    estimatedTime: { type: Type.STRING },
                    implementationSteps: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                  },
                },
              },
              weeklyGoals: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    category: { type: Type.STRING },
                  },
                },
              },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json({
        aiAvailable: true,
        plan: parsed,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to reach Gemini API";
      res.json({
        aiAvailable: false,
        reason: message,
      });
    }
  });

  app.post("/api/ai/project", async (req, res) => {
    const profile = req.body?.profile;
    const careerTitle = sanitizeText(req.body?.careerTitle, 120);
    const difficulty = sanitizeText(req.body?.difficulty, 40) || "Intermediate";

    if (!profile || !careerTitle) {
      res.status(400).json({ error: "Profile and career title are required." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.json({
        aiAvailable: false,
        reason: "GEMINI_API_KEY is not configured in environment secrets.",
      });
      return;
    }

    try {
      const prompt = `Suggest 1 unique, practical portfolio project for ${sanitizeText(profile.name, 60) || "a student"} (${sanitizeText(profile.educationLevel, 60)}, existing skills: ${sanitizeStringArray(profile.existingSkills).join(", ") || "Beginner"}) pursuing "${careerTitle}" at "${difficulty}" difficulty. Include 5 concrete implementation steps.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              difficulty: { type: Type.STRING },
              technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
              skillsGained: { type: Type.ARRAY, items: { type: Type.STRING } },
              estimatedTime: { type: Type.STRING },
              implementationSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json({
        aiAvailable: true,
        project: parsed,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to generate project";
      res.json({
        aiAvailable: false,
        reason: message,
      });
    }
  });

  app.post("/api/ai/chat", async (req, res) => {
    const message = sanitizeText(req.body?.message, 1200);
    const profile = req.body?.profile;
    const selectedCareer = sanitizeText(req.body?.selectedCareer, 120);
    const progressSummary = sanitizeText(req.body?.progressSummary, 250);
    const history = Array.isArray(req.body?.history) ? req.body.history.slice(-8) : [];

    if (!message || !profile) {
      res.status(400).json({ error: "Message and student profile are required." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.json({
        aiAvailable: false,
        reason: "GEMINI_API_KEY is not configured in environment secrets.",
      });
      return;
    }

    try {
      const systemInstruction = `You are CareerOS AI Advisor, a practical, empathetic, and structured career mentor for students.
Always tailor every answer directly to the student's saved profile below:
- Name: ${sanitizeText(profile.name, 80)}
- Education Level: ${sanitizeText(profile.educationLevel, 80)}
- Qualification: ${sanitizeText(profile.currentQualification, 120)}
- Stream: ${sanitizeText(profile.academicStream, 120)}
- Interests: ${sanitizeStringArray(profile.interests).join(", ")}
- Existing Skills: ${sanitizeStringArray(profile.existingSkills).join(", ")}
- Goals: ${sanitizeText(profile.careerGoals, 400)}
- Learning Style: ${sanitizeText(profile.preferredLearningStyle, 80)}
- Active Selected Career: ${selectedCareer || "Exploring"}
- Current Roadmap Progress: ${progressSummary || "Just getting started"}

Formatting guidelines:
- Give concrete, actionable advice with clear numbered steps or short bullet points.
- Reference the student's actual skills, education level, and target career—never give generic advice.
- Keep responses concise (150-250 words) and encouraging.`;

      const formattedHistory = (history as unknown[])
        .filter(
          (m: unknown): m is { role: string; content: string } =>
            Boolean(m) &&
            typeof m === "object" &&
            typeof (m as { content?: unknown }).content === "string"
        )
        .map((m: { role: string; content: string }) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: sanitizeText(m.content, 800) }],
        }));

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: [
          ...formattedHistory,
          { role: "user", parts: [{ text: message }] },
        ],
        config: {
          systemInstruction,
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.json({
          aiAvailable: false,
          reason: "Empty response received from Gemini API.",
        });
        return;
      }

      res.json({
        aiAvailable: true,
        reply,
      });
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : "Upstream Gemini API error";
      res.json({
        aiAvailable: false,
        reason: errMsg,
      });
    }
  });

  if (process.env.NODE_ENV === "production") {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CareerOS server listening on http://localhost:${PORT}`);
  });
}

createServer();
