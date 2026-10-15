import { AnalysisResult } from "../types";

// Client-side wrapper that calls the serverless analyze endpoint.
// The heavy LLM call is moved to /api/analyze so the API key is never bundled in the client,
// and we can add timeouts, caching, and retries on the server.

export const analyzeDrugInteraction = async (
  drugInput: string,
  target: string,
  inputType: "NAME" | "SMILES"
): Promise<AnalysisResult> => {
  // Abort if the call takes too long (avoid hanging the UI)
  const controller = new AbortController();
  const timeoutMs = 60_000; // 60s
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const resp = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ drugInput, target, inputType }),
      signal: controller.signal,
    });

    if (!resp.ok) {
      const text = await resp.text();
      throw new Error(`Analyze endpoint error: ${resp.status} ${text}`);
    }

    // parse JSON (returned by the server) — smaller and already validated on the server
    const result = (await resp.json()) as AnalysisResult;
    return result;
  } catch (err) {
    console.error("Client analyze error:", err);
    throw err;
  } finally {
    clearTimeout(timeout);
  }
};
