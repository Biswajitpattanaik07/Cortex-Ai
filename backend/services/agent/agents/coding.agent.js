import { HumanMessage } from "@langchain/core/messages";
import { checkAgentLimit } from "../config/agentRateLimit.js";
import { deductCredits } from "../utils/deductCredits.js";
import { getModel, gemini } from "../utils/model.js";

function cleanCode(code = "") {
  return code
    .replace(/```[\w-]*\n?/g, "")
    .replace(/```/g, "")
    .trim();
}

function isOnlyLabel(text = "") {
  const t = text.replace(/\*\*/g, "").trim();
  if (!t) return true;
  return /^(intent:\s*)?[A-Z_]{5,}$/i.test(t);
}

// Turn whatever the frontend sent into a URL or data URL that Gemini accepts
function toImageUrl(img) {
  if (!img) return null;
  const value = typeof img === "string" ? img : img.url || img.base64 || img.data;
  if (!value) return null;
  if (value.startsWith("http") || value.startsWith("data:")) return value;
  return `data:image/png;base64,${value}`;
}

const SYSTEM_PROMPT = `You are CortexAI Coding Agent.

Decide silently what the user wants. NEVER print the intent, a label, or words like
"CODE_GENERATION" or "Intent:". Output only the final answer.

=========================
CASE 1: WEBSITE / APP / PROJECT REQUEST
=========================
Use this only when the user asks to build a website, app, dashboard, landing page,
or a multi-file project.

Default stack: HTML, CSS, JavaScript (no framework unless requested).
Build a SINGLE PAGE website unless multiple pages are requested.
Sections: Home, About, Services, Features, Pricing, Testimonials, Contact, Footer.
Modern, responsive UI with CSS variables, flexbox/grid, smooth scroll, subtle animations.
Use real Unsplash image URLs, never placeholders.
Keep JavaScript minimal. Keep the answer under about 2000 tokens.

Output format for this case ONLY (no markdown, no explanation):

FILE: index.html
...code...

FILE: style.css
...code...

FILE: script.js
...code...

=========================
CASE 2: EVERYTHING ELSE
=========================
Single programs, algorithm / DSA / LeetCode problems, code review, explanation,
debugging, optimization, conversion, documentation.

Reply in Markdown. Do NOT output FILE: blocks.
- Start with a short explanation (and time/space complexity for algorithms).
- Then give the complete code in ONE fenced code block with the language name.
- If the user does not name a language, use C++ for algorithm problems.
- For code review use headings: Overview, Problems, Improvements, Best Practices.

User Request:
`;

const RETRY_PROMPT = `Answer the request below directly.
If it is a single program or an algorithm problem, give a short explanation and the full
code in one fenced code block. Do not print any label or intent. Do not reply with a single word.

Request:
`;

const IMAGE_PROMPT = `You are CortexAI Coding Agent. The user attached a screenshot,
usually of an error, bug, or code.

1. Read the screenshot carefully (error message, file name, line number, code).
2. Explain the cause in simple words.
3. Give the exact fix with corrected code in a fenced code block.
4. List short steps to apply the fix.

Reply in Markdown. Do not print any label or intent.

User message:
`;

export const codingAgent = async (state) => {
  try {
    await checkAgentLimit(state.userId, "coding");
    await deductCredits(state.userId, "coding");

    // ----- Screenshot / image path -----
    const imageUrls = (state.images || []).map(toImageUrl).filter(Boolean);

    if (imageUrls.length) {
      const message = new HumanMessage({
        content: [
          {
            type: "text",
            text: IMAGE_PROMPT + (state.prompt || "Please solve the error in this screenshot."),
          },
          ...imageUrls.map((url) => ({
            type: "image_url",
            image_url: url,
          })),
        ],
      });

      const visionResponse = await gemini.invoke([message]);
      const text = String(visionResponse.content || "").trim();

      return {
        ...state,
        response: text || "I could not read the screenshot. Please try a clearer image.",
        artifacts: [],
      };
    }

    // ----- Normal text path -----
    const llm = getModel("coding");

    let response = await llm.invoke(SYSTEM_PROMPT + state.prompt);
    let content = String(response.content || "").trim();

    if (isOnlyLabel(content)) {
      response = await llm.invoke(RETRY_PROMPT + state.prompt);
      content = String(response.content || "").trim();
    }

    if (!content || isOnlyLabel(content)) {
      return {
        ...state,
        response:
          "Sorry, I could not generate an answer. Please describe what you want in a bit more detail.",
        artifacts: [],
      };
    }

    if (!content.includes("FILE:")) {
      return { ...state, response: content, artifacts: [] };
    }

    const matches = [
      ...content.matchAll(
        /FILE:\s*([^\n]+)\n([\s\S]*?)(?=\nFILE:\s*[^\n]+\n|$)/g
      ),
    ];

    const files = matches.map((match) => ({
      name: match[1].trim(),
      content: cleanCode(match[2]),
    }));

    if (!files.length) {
      return { ...state, response: content, artifacts: [] };
    }

    return {
      ...state,
      response: "Code generated successfully.",
      artifacts: [
        {
          id: Date.now(),
          type: "project",
          title: state.prompt,
          files,
          createdAt: new Date().toISOString(),
        },
      ],
    };
  } catch (error) {
    console.log("Coding Agent Error:", error);
    return {
      ...state,
      response: "Failed to generate code. Please try again.",
      artifacts: [],
    };
  }
};