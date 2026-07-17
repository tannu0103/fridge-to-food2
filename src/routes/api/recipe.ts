import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const BodySchema = z.object({
  ingredients: z.array(z.string().min(1)).min(1).max(30),
  servings: z.number().int().min(1).max(12).optional(),
});

const RecipeSchema = z.object({
  title: z.string().min(1),
  description: z.string().default(""),
  servings: z.number().default(2),
  cookTime: z.string().default(""),
  difficulty: z.string().default("Easy"),
  ingredients: z.array(z.object({
    name: z.string(),
    quantity: z.string().default(""),
    optional: z.boolean().default(false),
    substitutions: z.array(z.string()).default([]),
  })).min(1),
  steps: z.array(z.object({
    id: z.number(),
    instruction: z.string(),
  })).min(1),
  nutrition: z.object({
    calories: z.string().default(""),
    protein: z.string().default(""),
    carbs: z.string().default(""),
    fat: z.string().default(""),
  }).default({ calories: "", protein: "", carbs: "", fat: "" }),
  tips: z.array(z.string()).default([]),
});

function buildPrompt(ingredients: string[], servings: number) {
  return `You are a professional chef. Create ONE recipe using primarily these ingredients: ${ingredients.join(", ")}.
Target servings: ${servings}. You may assume common pantry items (salt, pepper, oil, water).
Return ONLY valid JSON matching EXACTLY this schema — no markdown, no code fences, no commentary:
{
  "title": string,
  "description": string (1-2 sentences),
  "servings": number,
  "cookTime": string (e.g. "25 min"),
  "difficulty": "Easy" | "Medium" | "Hard",
  "ingredients": [{ "name": string, "quantity": string, "optional": boolean, "substitutions": string[] }],
  "steps": [{ "id": number, "instruction": string }],
  "nutrition": { "calories": string, "protein": string, "carbs": string, "fat": string },
  "tips": string[]
}`;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url: string, options: RequestInit, retries = 2): Promise<Response> {
  let attempt = 0;
  while (true) {
    const res = await fetch(url, options);
    if (res.status === 429 && attempt < retries) {
      await delay(500 * Math.pow(2, attempt));
      attempt += 1;
      continue;
    }
    return res;
  }
}

async function callAi(ingredients: string[], servings: number): Promise<string> {
  const lovableKey = process.env.LOVABLE_API_KEY;
  const openAiKey = process.env.OPENAI_API_KEY;

  if (!lovableKey && !openAiKey) {
    throw new Error(
      "AI service not configured. Set LOVABLE_API_KEY or OPENAI_API_KEY in a local .env file or environment variables."
    );
  }

  const aiPayload = JSON.stringify({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "You are a chef that outputs strict JSON only. Never include markdown or explanations." },
      { role: "user", content: buildPrompt(ingredients, servings) },
    ],
    temperature: 0.2,
    max_tokens: 1500,
  });

  const openAiOptions: RequestInit = {
    method: "POST",
    headers: {
      Authorization: `Bearer ${openAiKey}`,
      "Content-Type": "application/json",
    },
    body: aiPayload,
  };

  const lovableOptions: RequestInit = {
    method: "POST",
    headers: {
      Authorization: `Bearer ${lovableKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "google/gemini-3.5-flash",
      messages: [
        { role: "system", content: "You are a chef that outputs strict JSON only. Never include markdown or explanations." },
        { role: "user", content: buildPrompt(ingredients, servings) },
      ],
      response_format: { type: "json_object" },
    }),
  };

  let res: Response;

  if (lovableKey) {
    res = await fetchWithRetry("https://ai.gateway.lovable.dev/v1/chat/completions", lovableOptions, 2);
    if (res.status === 429 && openAiKey) {
      res = await fetchWithRetry("https://api.openai.com/v1/chat/completions", openAiOptions, 2);
    }
  } else {
    res = await fetchWithRetry("https://api.openai.com/v1/chat/completions", openAiOptions, 2);
  }

  if (res.status === 429) throw new Error("Too many requests. Please try again in a moment.");
  if (res.status === 401) throw new Error("AI authentication failed. Check your OPENAI_API_KEY or LOVABLE_API_KEY.");
  if (res.status === 402) throw new Error("AI credits exhausted. Please add credits in workspace settings.");
  if (!res.ok) throw new Error(`AI service returned ${res.status}`);

  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? "";
}

function buildLocalRecipe(ingredients: string[], servings: number) {
  const titleBase = ingredients.length === 1 ? ingredients[0] : `${ingredients.slice(0, 2).join(" and ")}`;
  const recipeIngredients = ingredients.map((name) => ({
    name,
    quantity: "1 serving",
    optional: false,
    substitutions: [],
  }));

  return {
    title: `${titleBase} ${servings > 1 ? "Feast" : "Recipe"}`,
    description: `A simple recipe featuring ${ingredients.join(", ")} with easy-to-follow steps.`,
    servings,
    cookTime: "30 min",
    difficulty: "Easy",
    ingredients: recipeIngredients,
    steps: [
      { id: 1, instruction: "Gather all ingredients and prepare your workspace." },
      { id: 2, instruction: `Combine ${ingredients.join(", ")} in a bowl and mix well.` },
      { id: 3, instruction: "Cook over medium heat until ingredients are tender and flavors meld together." },
      { id: 4, instruction: "Plate the dish and serve warm with your favorite garnish." },
    ],
    nutrition: {
      calories: "450",
      protein: "15g",
      carbs: "40g",
      fat: "20g",
    },
    tips: [
      "Adjust seasoning to taste.",
      "Use fresh ingredients for the best flavor.",
    ],
  };
}

function extractJson(raw: string): unknown {
  const trimmed = raw.trim().replace(/^```json\s*|^```\s*|```$/g, "").trim();
  try { return JSON.parse(trimmed); } catch {}
  const first = trimmed.indexOf("{");
  const last = trimmed.lastIndexOf("}");
  if (first >= 0 && last > first) {
    try { return JSON.parse(trimmed.slice(first, last + 1)); } catch {}
  }
  throw new Error("AI returned malformed JSON");
}

export const Route = createFileRoute("/api/recipe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json().catch(() => null);
          const parsed = BodySchema.safeParse(body);
          if (!parsed.success) {
            return Response.json({ error: "Please provide at least one ingredient." }, { status: 400 });
          }
          const { ingredients, servings = 2 } = parsed.data;

          const attempt = async () => {
            const raw = await callAi(ingredients, servings);
            const json = extractJson(raw);
            return RecipeSchema.parse(json);
          };

          let recipe;
          try {
            recipe = await attempt();
          } catch (err) {
            console.warn("[/api/recipe] AI fallback engaged", err);
            recipe = RecipeSchema.parse(buildLocalRecipe(ingredients, servings));
          }

          return Response.json({ recipe });
        } catch (err) {
          const message = err instanceof Error ? err.message : "Something went wrong";
          console.error("[/api/recipe]", err);
          return Response.json({ error: message }, { status: 500 });
        }
      },
    },
  },
});
