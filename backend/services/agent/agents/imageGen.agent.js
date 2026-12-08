import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getModel } from "../utils/model.js";
import { checkAgentLimit } from "../config/agentRateLimit.js";
import { deductCredits } from "../utils/deductCredits.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMP_DIR = path.join(__dirname, "..", "temp");
const CF_MODEL = "@cf/black-forest-labs/flux-1-schnell";

// Removes accidental spaces and quotes from environment values
const clean = (value = "") => value.trim().replace(/^["']|["']$/g, "").trim();

export const imageAgent = async (state) => {
  try {
    const accountId = clean(process.env.CF_ACCOUNT_ID);
    const apiToken = clean(process.env.CF_API_TOKEN);

    if (!accountId || !apiToken) {
      throw new Error("CF_ACCOUNT_ID or CF_API_TOKEN is missing");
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
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${CF_MODEL}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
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

    // Save the image
    fs.mkdirSync(TEMP_DIR, { recursive: true });
    const fileName = `image-${Date.now()}.jpg`;
    fs.writeFileSync(path.join(TEMP_DIR, fileName), Buffer.from(b64, "base64"));

    // Charge credits only after success
    await deductCredits(state.userId, "image");

    const baseUrl = (
      clean(process.env.AGENT_PUBLIC_URL) || "http://localhost:8003"
    ).replace(/\/+$/, "");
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
    console.log("Image Agent Error:", error.message);

    const details = process.env.SHOW_ERRORS === "true" ? ` ${error.message}` : "";
    return { ...state, response: `❌ Failed to generate image.${details}` };
  }
};
