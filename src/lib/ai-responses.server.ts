const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1/responses";
const MODEL = "openai/gpt-5.6-sol";

type JsonSchema = Record<string, unknown>;

export class AiError extends Error {}

/**
 * Calls the Lovable AI Gateway Responses API with a strict JSON schema and
 * returns the parsed object. The request always streams (reasoning models can
 * run for minutes); deltas are accumulated server-side.
 */
export async function generateStructured<T>(options: {
  schemaName: string;
  schema: JsonSchema;
  instructions: string;
  input: string;
}): Promise<T> {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) return generateWithGemini<T>(options);

  try {
    return await generateWithGateway<T>(options, apiKey);
  } catch (error) {
    if (error instanceof AiFallbackError && process.env["GEMINI_API_KEY"]) {
      return generateWithGemini<T>(options);
    }
    if (error instanceof AiFallbackError) throw new AiError(error.message);
    throw error;
  }
}

/** Gateway failures that should fall back to a directly-configured Gemini key. */
class AiFallbackError extends Error {}

async function generateWithGateway<T>(
  options: { schemaName: string; schema: JsonSchema; instructions: string; input: string },
  apiKey: string,
): Promise<T> {
  const res = await fetch(GATEWAY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Lovable-API-Key": apiKey,
      "X-Lovable-AIG-SDK": "fetch",
    },
    body: JSON.stringify({
      model: MODEL,
      stream: true,
      instructions: options.instructions,
      input: [{ role: "user", content: [{ type: "input_text", text: options.input }] }],
      reasoning: { effort: "low", summary: "auto" },
      text: {
        format: {
          type: "json_schema",
          name: options.schemaName,
          strict: true,
          schema: options.schema,
        },
      },
    }),
  });

  if (!res.ok || !res.body) {
    const detail = await res.text().catch(() => "");
    if (res.status === 429) throw new AiError("Too many requests right now. Please try again shortly.");
    if (res.status === 402 || res.status === 401 || res.status === 403) {
      throw new AiFallbackError("AI credits are exhausted. Please add credits to continue.");
    }
    throw new AiError(`The AI service returned an error (${res.status}). ${detail.slice(0, 200)}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let text = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.startsWith("data:")) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === "[DONE]") continue;
      let event: any;
      try {
        event = JSON.parse(payload);
      } catch {
        continue;
      }
      if (event.type === "response.output_text.delta" && typeof event.delta === "string") {
        text += event.delta;
      } else if (event.type === "response.completed" && typeof event.response?.output_text === "string") {
        if (!text) text = event.response.output_text;
      } else if (event.type === "error" || event.type === "response.failed") {
        throw new AiError(event.error?.message ?? "The AI request failed.");
      }
    }
  }

  if (!text.trim()) throw new AiError("The AI returned an empty response. Please try again.");

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new AiError("The AI returned an unreadable response. Please try again.");
  }
}