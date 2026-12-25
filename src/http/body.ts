import type { IncomingMessage } from "node:http";
import { invalid } from "../shared/errors.js";

const MAX_BYTES = 16_384;

export async function readJson(request: IncomingMessage): Promise<Record<string, unknown>> {
  let text = "";
  for await (const chunk of request) {
    text += chunk;
    if (text.length > MAX_BYTES) throw invalid("Body is too large");
  }
  try {
    return JSON.parse(text || "{}");
  } catch {
    throw invalid("Body must be JSON");
  }
}
