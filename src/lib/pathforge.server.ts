import { generateStructured } from "./ai-responses.server";
import type { CareerRoadmap, ProjectBreakdown, ReverseRoadmap } from "@/types/pathforge";

const obj = (properties: Record<string, unknown>) => ({
  type: "object",
  additionalProperties: false,
  properties,
  required: Object.keys(properties),
});

const str = { type: "string" } as const;
const num = { type: "integer" } as const;

const careerSchema = obj({
  career: str,
  roadmap: {
    type: "array",
    items: obj({
      order: num,
      skill: str,
      why_important: str,
      estimated_time: str,
      difficulty: str,
      resources: {
        type: "array",
        items: obj({ title: str, url: str }),
      },
    }),
  },
});

const reverseSchema = obj({
  product_idea: str,
  overview: str,
  relevance_score: num,
  relevance_verdict: str,
  relevance_reasoning: str,
  practical_recommendations: { type: "array", items: str },
  skills_and_tech: {
    type: "array",
    items: obj({
      order: num,
      category: str,
      items: {
        type: "array",
        items: obj({
          name: str,
          why_needed: str,
          difficulty: str,
          estimated_time: str,
        }),
      },
    }),
  },
  learning_sequence: { type: "array", items: str },
  total_estimated_time: str,
  overall_difficulty: str,
});

const projectSchema = obj({
  project_name: str,
  description: str,
  frontend: obj({ suggested_technologies: { type: "array", items: str }, reasoning: str }),
  backend: obj({ suggested_technologies: { type: "array", items: str }, reasoning: str }),
  database: obj({ suggested_technologies: { type: "array", items: str }, reasoning: str }),
  apis: { type: "array", items: obj({ name: str, purpose: str }) },
  required_skills: { type: "array", items: str },
  execution_plan: {
    type: "array",
    items: obj({ step: num, title: str, details: str, estimated_duration: str }),
  },
  total_estimated_duration: str,
  requires_ai: { type: "boolean" },
  ai_models: {
    type: "array",
    items: obj({
      name: str,
      provider: str,
      use_case: str,
      why_this_model: str,
      cost_note: str,
    }),
  },
});

const BASE = `You are PathForge, an expert career and engineering mentor.
You produce concise, practical, realistic learning guidance.
Never invent fake URLs: only link to well-known, real, stable resources (Coursera, freeCodeCamp, MDN, official docs, well-known books/sites).
Keep every explanation to 1-2 sentences. Use difficulty values of exactly "Beginner", "Intermediate", or "Advanced".`;

export function generateCareerRoadmap(career: string) {
  return generateStructured<CareerRoadmap>({
    schemaName: "career_roadmap",
    schema: careerSchema,
    instructions: `${BASE}\nBuild an ordered learning roadmap of 6-9 steps for the requested career, starting from absolute fundamentals. Each step includes 1-3 beginner-friendly real resources.`,
    input: `Career: ${career}`,
  });
}

export function generateReverseRoadmap(idea: string) {
  return generateStructured<ReverseRoadmap>({
    schemaName: "reverse_roadmap",
    schema: reverseSchema,
    instructions: `${BASE}\nGiven a product ambition, infer the skills and technologies needed to build it. Group into 4-6 ordered categories (e.g. Frontend, Backend, Database, DevOps, ML) with 2-4 items each. Provide a 5-7 step learning sequence, a realistic total time estimate and overall difficulty.
Also rate the idea's relevance/practicality: relevance_score is an integer 1-10 (10 = highly relevant, feasible and valuable to learn from; 1 = vague, unrealistic or meaningless). Give a short relevance_verdict label (e.g. "Highly Relevant", "Worth Building", "Ambitious but Valid", "Too Vague") and 1-2 sentences of relevance_reasoning explaining the score.
Also give 3-5 practical_recommendations: concrete, actionable suggestions to make the idea more practical and buildable as a learning project (e.g. narrow the scope to an MVP, pick a specific niche, start with a simpler core feature, reuse existing APIs/services instead of building from scratch). Each recommendation is 1-2 sentences.`,
    input: `Product ambition: ${idea}`,
  });
}

export function generateProjectBreakdown(project: string) {
  return generateStructured<ProjectBreakdown>({
    schemaName: "project_breakdown",
    schema: projectSchema,
    instructions: `${BASE}
Give a technical breakdown for the requested project: description, recommended frontend/backend/database stacks with reasoning, 2-5 APIs or services, required skills as short tags, and a 6-10 step execution plan with durations.
Also decide whether the project genuinely needs AI/ML. Set requires_ai to true only if it does.
If requires_ai is true, list 2-4 concrete, real, currently available models (e.g. GPT-5 class, Gemini, Claude, Llama, Whisper, embedding or vision models) with provider, the exact use case in this project, why that model fits, and a short cost/hosting note.
If requires_ai is false, return an empty ai_models array.`,
    input: `Project idea: ${project}`,
  });
}