/**
 * Claude API wrapper with a dual-path strategy:
 *
 *   • LOCAL DEV  — if VITE_ANTHROPIC_API_KEY is defined in .env.local,
 *                  we call Anthropic's API directly from the browser.
 *                  Only safe because the key never leaves your laptop.
 *
 *   • PRODUCTION — when deployed (e.g. Vercel), the key is NOT in the bundle.
 *                  We call /api/claude instead, which is a serverless function
 *                  that reads the key from server-side env vars and forwards
 *                  the request to Anthropic. The key stays on the server.
 */
const MODEL = "claude-sonnet-4-20250514";
const DIRECT_URL = "https://api.anthropic.com/v1/messages";
const PROXY_URL = "/api/claude";

export async function callClaude(messages, system, { maxTokens = 1000 } = {}) {
  const devKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  const useDirect = Boolean(devKey);

  const body = {
    model: MODEL,
    max_tokens: maxTokens,
    system,
    messages,
  };

  const res = await fetch(useDirect ? DIRECT_URL : PROXY_URL, {
    method: "POST",
    headers: useDirect
      ? {
          "Content-Type": "application/json",
          "x-api-key": devKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        }
      : { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    let detail = "";
    try {
      const errJson = await res.json();
      detail = errJson.error?.message || errJson.error || JSON.stringify(errJson);
    } catch {
      detail = await res.text().catch(() => "");
    }
    throw new Error(`Claude API error (${res.status}): ${detail}`);
  }

  const data = await res.json();
  return data.content
    .map((c) => (c.type === "text" ? c.text : ""))
    .join("")
    .trim();
}
