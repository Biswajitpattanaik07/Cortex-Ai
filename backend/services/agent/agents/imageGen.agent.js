import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getModel } from "../utils/model.js";
import { checkAgentLimit } from "../config/agentRateLimit.js";
import { deductCredits } from "../utils/deductCredits.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMP_DIR = path.join(__dirname, "..", "temp");

const CF_MODEL = "@cf/black-forest-labs/flux-1-schnell";

export const imageAgent = async (state) => {
  try {
    if (!process.env.CF_ACCOUNT_ID || !process.env.CF_API_TOKEN) {
      throw new Error("CF_ACCOUNT_ID or CF_API_TOKEN is missing in .env");
    }

    await checkAgentLimit(state.userId, "image");

    // Improve the prompt with the text model
    const llm = getModel("image");
    const promptResponse = await llm.invoke(`
You are an expert AI image prompt engineer.
Convert the user request into one detailed image prompt (2 sentences maximum).
Return only the prompt.

User Request:
${state.prompt}
`);

    const enhancedPrompt = String(promptResponse.content)
      .replace(/["\n\r]/g, " ")
      .trim()
      .slice(0, 500);

    // Generate the image with Cloudflare Workers AI
    const cfResponse = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${process.env.CF_ACCOUNT_ID}/ai/run/${CF_MODEL}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.CF_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: enhancedPrompt, steps: 6 }),
      }
    );

    if (!cfResponse.ok) {
      const errText = await cfResponse.text();
      throw new Error(`Cloudflare ${cfResponse.status}: ${errText.slice(0, 300)}`);
    }

    const result = await cfResponse.json();
    const b64 = result?.result?.image;

    if (!b64) {
      throw new Error("No image returned: " + JSON.stringify(result).slice(0, 300));
    }

    const imageBuffer = Buffer.from(b64, "base64");

    // Save locally
    if (!fs.existsSync(TEMP_DIR)) {
      fs.mkdirSync(TEMP_DIR, { recursive: true });
    }

    const fileName = `image-${Date.now()}.jpg`;
    fs.writeFileSync(path.join(TEMP_DIR, fileName), imageBuffer);

    // Charge credits only after success
    await deductCredits(state.userId, "image");

    const baseUrl = process.env.AGENT_PUBLIC_URL || "http://localhost:8003";
    const imageUrl = `${baseUrl}/files/${fileName}`;

    return {
      ...state,
      response: `
# 🖼️ Image Generated Successfully

![Generated Image](${imageUrl})

📥 [Open Image](${imageUrl})
`.trim(),
    };
  } catch (error) {
    console.log("Image Agent Error:", error);
    return { ...state, response: "❌ Failed to generate image." };
  }
};