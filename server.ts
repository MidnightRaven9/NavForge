import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(express.json({ limit: "5mb" }));

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "NavForge API" });
  });

  // Helper to execute AI call with model fallback and retry
  async function callAiWithRetry<T = any>(
    promptText: string,
    systemInstruction: string | null = null,
    retries = 2
  ): Promise<T> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured.");
    }
    
    const ai = new GoogleGenAI({ 
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const modelsToTry = ["gemini-3.6-flash", "gemini-3.1-flash-lite"];

    for (const modelName of modelsToTry) {
      for (let i = 0; i < retries; i++) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: promptText,
            config: {
              systemInstruction: systemInstruction || undefined,
              responseMimeType: "application/json",
            },
          });
          
          const responseText = response.text ? response.text.trim() : "";
          const cleanedJson = responseText.replace(/```(json)?\n?|\n?```/gi, "").trim();
          return JSON.parse(cleanedJson) as T;
        } catch (err: any) {
          const isRateLimit = err?.status === 429 || err?.statusCode === 429 || err?.message?.includes('429') || err?.message?.includes('RESOURCE_EXHAUSTED');
          const isTransient = err?.status === 503 || err?.statusCode === 503 || err instanceof SyntaxError;

          if (i < retries - 1 && (isRateLimit || isTransient)) {
            const delay = Math.pow(2, i) * 800;
            await new Promise(resolve => setTimeout(resolve, delay));
            continue;
          }
          if (isRateLimit) {
            // Move to fallback model in modelsToTry loop
            break;
          }
          throw err;
        }
      }
    }
    throw new Error("AI rate limit reached. Switched to procedural generator.");
  }

  // AI Theme Generation Endpoint
  app.post("/api/ai/generate-theme", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt || typeof prompt !== "string") {
        res.status(400).json({ error: "Prompt is required" });
        return;
      }

      const systemInstruction = `You are NavForge AI, an expert UI/UX vector icon designer specializing in Android 4-button navigation bars.
Given a user prompt or aesthetic concept, synthesize a complete theme AND generate custom 64x64 SVG definitions for Back, Home, Recents, and Keyboard icons representing the concept.

SVG Path Requirements:
- Icons MUST fit within a 64x64 coordinate viewBox (x: 0..64, y: 0..64). Maintain some padding from the edges (e.g. keep content between 8..56) so they match existing icons' visual weight.
- You can generate standard vector <path> elements, complex grouped line work <g>, emojis <text>, or pictures <image>. 
  - For Emojis: Use <text x='32' y='32' font-size='44' text-anchor='middle' dominant-baseline='central'>😎</text>
  - For Line Work: Use <g> with multiple <path>, <circle>, <rect>, <line> elements.
  - For Pictures/Images: Use <image href='base64-or-url' x='8' y='8' width='48' height='48' preserveAspectRatio='xMidYMid meet' /> (if you have a data URI) or intricate multi-colored SVG markup.
- CRITICAL JSON ESCAPING: You MUST use SINGLE QUOTES (') for all SVG attributes (e.g., fill='red') to avoid breaking the JSON string enclosure. DO NOT use double quotes anywhere inside the custom paths! Double quotes will corrupt the JSON output.
- You MUST include inline styling (fill, stroke, stroke-width, opacity) directly inside your SVG tags. Base the style entirely on the user's prompt. Be creative. Do NOT rely on external CSS.
- customBackPath: A SVG path 'd' attribute string OR full inner SVG markup (like <g>...</g> or <text>...</text>) for the Back button. If providing full markup, it MUST start with <.
- customHomePath: Same, for Home button.
- customRecentsPath: Same, for Recents button.
- customKeyboardPath: Same, for Keyboard Close button.
- customShapeName: A 2-4 word creative title for the synthesized custom geometry set.
- Set backShape to "custom-ai", homeShape to "custom-ai", recentsShape to "custom-ai", keyboardShape to "custom-ai" (or select from existing preset shapes if a preset matches best).

Return ONLY raw JSON conforming to this schema without markdown formatting or code blocks:
{
  "name": "Theme Name",
  "description": "Short description of the theme aesthetics",
  "customShapeName": "Custom Geometry Title",
  "customBackPath": "M15 18L9 12L15 6...",
  "customHomePath": "M12 2L2 7...",
  "customRecentsPath": "M4 4h16v16H4z...",
  "customKeyboardPath": "M6 9L12 15L18 9...",
  "backShape": "custom-ai" | "chevron" | "triangle" | "arrow" | "curved-back" | "minimal-dot" | "diamond" | "custom-bar" | "cyber-chevron" | "hexagon-arrow" | "organic-blob-back" | "tech-arc" | "polygon-back" | "quadrant-back" | "neon-cross-back",
  "homeShape": "custom-ai" | "circle" | "square" | "rounded-square" | "house" | "diamond" | "pill" | "ring" | "hexagon" | "cyber-ring" | "starburst" | "organic-blob-home" | "portal" | "capsule-home" | "cross-home",
  "recentsShape": "custom-ai" | "square" | "cards" | "lines" | "pill-grid" | "circle-dot" | "dual-bar" | "rounded-rect" | "tri-stack" | "cyber-frame" | "organic-blob-recents" | "portal-recents" | "tech-grid" | "cross-recents",
  "keyboardShape": "custom-ai" | "chevron-down" | "keyboard-arrow" | "cross",
  "iconSize": number between 18 and 40,
  "strokeWidth": number between 1.5 and 5.0,
  "iconGap": number between 30 and 70,
  "iconColor": "#HEX",
  "activeIconColor": "#HEX",
  "useGradient": boolean,
  "gradientStart": "#HEX",
  "gradientEnd": "#HEX",
  "enableGlow": boolean,
  "glowColor": "#HEX",
  "glowBlur": number between 4 and 20,
  "barBgColor": "rgba(R,G,B,A)",
  "barBorderColor": "rgba(R,G,B,A)",
  "barBlur": number between 0 and 30,
  "barRadius": number between 8 and 32,
  "phoneWallpaper": "cyberpunk" | "abstract" | "amoled" | "light" | "sunset" | "neon",
  "interactionAnimation": "pulse-solid" | "pulse-ring" | "pulse-double" | "pulse-square" | "pulse-burst" | "pulse-diamond" | "pulse-glow" | "pulse-sonar" | "pulse-hexagon" | "pulse-triangle" | "pulse-shockwave" | "pulse-cross", // Specifies the touch pulse ripple effect animation
  "promptSummary": "Tailored prompt snippet for AI generation"
}`;

      const parsedData = await callAiWithRetry(
        `Generate a 4-button navigation theme configuration for: "${req.body.prompt || 'unknown'}"`,
        systemInstruction
      );

      res.json({ success: true, theme: parsedData });
    } catch (err: any) {
      console.log("Using procedural fallback generation for theme");
      
      const p = (req.body.prompt || '').toLowerCase();
      let color = '#bc13fe';
      let secColor = '#2effff';
      let name = 'Procedural Synthesis';
      let anim = 'pulse-ring';
      
      if (p.includes('neon') || p.includes('cyber')) { color = '#ff00ff'; secColor = '#00ffff'; name = 'Cyber Neon'; anim = 'pulse-burst'; }
      else if (p.includes('dark') || p.includes('stealth')) { color = '#333333'; secColor = '#555555'; name = 'Stealth Dark'; anim = 'pulse-solid'; }
      else if (p.includes('fire') || p.includes('flame')) { color = '#ff4500'; secColor = '#ff8c00'; name = 'Inferno Protocol'; anim = 'pulse-shockwave'; }
      else if (p.includes('water') || p.includes('ocean')) { color = '#00bfff'; secColor = '#1e90ff'; name = 'Deep Ocean'; anim = 'pulse-sonar'; }
      else if (p.includes('forest') || p.includes('nature')) { color = '#228b22'; secColor = '#32cd32'; name = 'Forest Canopy'; anim = 'pulse-glow'; }
      else if (p.includes('gold') || p.includes('luxury')) { color = '#ffd700'; secColor = '#ffb6c1'; name = 'Luxury Gold'; anim = 'pulse-diamond'; }

      const fallbackTheme = {
        name: `${name} (Fallback)`,
        description: `Procedurally generated fallback theme for "${req.body.prompt || 'unknown'}" due to API quota limits.`,
        customShapeName: `${name} Geometry`,
        customBackPath: `<path fill="${color}" d="M 24 40 C 24 50, 40 50, 40 40 C 40 30, 24 30, 24 40 Z" /><circle fill="${secColor}" cx="20" cy="24" r="6" /><circle fill="${secColor}" cx="32" cy="18" r="6" /><circle fill="${secColor}" cx="44" cy="24" r="6" />`,
        customHomePath: `<path fill="${color}" d="M 32 48 C 16 48, 16 16, 32 16 C 48 16, 48 48, 32 48 Z" /><circle fill="${secColor}" cx="32" cy="32" r="8" />`,
        customRecentsPath: `<rect fill="${color}" x="16" y="16" width="32" height="32" rx="8" /><rect fill="${secColor}" x="24" y="24" width="16" height="16" rx="4" />`,
        customKeyboardPath: `<path fill="${color}" d="M 16 24 C 24 32, 40 32, 48 24 C 40 40, 24 40, 16 24 Z" /><circle fill="${secColor}" cx="32" cy="16" r="4" />`,
        backShape: "custom-ai",
        homeShape: "custom-ai",
        recentsShape: "custom-ai",
        keyboardShape: "custom-ai",
        iconSize: 28,
        strokeWidth: 2.5,
        iconGap: 45,
        iconColor: color,
        activeIconColor: secColor,
        useGradient: true,
        gradientStart: color,
        gradientEnd: secColor,
        enableGlow: true,
        glowColor: color,
        glowBlur: 14,
        barBgColor: "rgba(10, 10, 10, 0.9)",
        barBorderColor: color,
        barBlur: 20,
        barRadius: 24,
        phoneWallpaper: "abstract",
        interactionAnimation: anim,
        promptSummary: `Fallback generated for "${req.body.prompt || 'unknown'}"`
      };
      res.json({ success: true, theme: fallbackTheme, fallback: true });
    }
  });

  // AI Prompt Blocks Generator
  app.post("/api/ai/generate-prompt-blocks", async (req, res) => {
    try {
      const { themeConfig } = req.body;

      const promptText = `Based on these 3-button navigation icon parameters: ${JSON.stringify(themeConfig)},
generate 3 high-quality prompt blocks:
1. "VectorAI / Figma Prompt": Precise SVG & Vector icon generation prompt.
2. "Midjourney / DALL-E Prompt": Photorealistic or high-concept UI element render prompt.
3. "AI Studio / LLM Prompt Block": Detailed system instructions for LLM UI generators.

Return ONLY raw JSON without markdown:
{
  "vectorPrompt": "...",
  "imagePrompt": "...",
  "llmPrompt": "..."
}
IMPORTANT: Properly escape all double quotes inside the JSON string values (e.g. use \\" for quotes) to ensure valid JSON output!`;

      const parsedData = await callAiWithRetry(promptText);

      res.json({ success: true, promptBlocks: parsedData });
    } catch (err: any) {
      console.log("Using procedural fallback generation for prompt blocks");
      res.json({
        success: true,
        promptBlocks: {
          vectorPrompt: "Vector icon specification: High contrast, clean boolean operations, export as standard SVG...",
          imagePrompt: "Photorealistic rendering of a UI component, soft studio lighting, macro photography...",
          llmPrompt: "You are an expert AI assistant. Please generate clean, structured JSON configuration for this theme...",
        },
        fallback: true
      });
    }
  });

  // Vite middleware for dev or static serving for prod
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve("dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NavForge Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

