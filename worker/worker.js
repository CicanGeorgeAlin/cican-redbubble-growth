/**
 * CICAN GROWTH — private image-generation gateway
 * Deploy as a Cloudflare Worker. Store OPENAI_API_KEY and APP_ACCESS_TOKEN
 * as encrypted Worker secrets. Never put either value in this repository.
 */
const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
function json(data, status=200, cors={}) { return new Response(JSON.stringify(data), { status, headers: { ...JSON_HEADERS, ...cors } }); }
function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || !a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i=0; i<a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
function corsHeaders(origin, allowed) {
  if (!origin || origin !== allowed) return {};
  return { "access-control-allow-origin": allowed, "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "authorization, content-type", "vary": "Origin" };
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "https://cicangeorgealin.github.io";
    const cors = corsHeaders(origin, allowed);
    if (origin && origin !== allowed) return json({ error: "Origin not allowed." }, 403, cors);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...cors, "access-control-max-age": "86400" } });
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") return new Response(JSON.stringify({ ok: true, service: "CICAN GROWTH Image Gateway", configured: Boolean(env.OPENAI_API_KEY && env.APP_ACCESS_TOKEN) }), { headers: { ...JSON_HEADERS, ...cors } });
    if (request.method !== "POST" || url.pathname !== "/generate") return json({ error: "Not found." }, 404, cors);
    if (!env.OPENAI_API_KEY || !env.APP_ACCESS_TOKEN) return json({ error: "Gateway is not configured. Add the required Worker secrets." }, 503, cors);
    const auth = request.headers.get("Authorization") || "";
    const supplied = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (!safeEqual(supplied, env.APP_ACCESS_TOKEN)) return json({ error: "Access denied. Check your gateway access token." }, 401, cors);
    const length = Number(request.headers.get("Content-Length") || 0);
    if (length > 24000) return json({ error: "Request is too large. Shorten the design prompt." }, 413, cors);
    let body;
    try { body = await request.json(); } catch { return json({ error: "Send a valid JSON request." }, 400, cors); }
    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
    if (!prompt || prompt.length > 20000) return json({ error: "Prompt must contain 1–20,000 characters." }, 400, cors);
    const size = ["1024x1024", "1024x1536", "1536x1024"].includes(body.size) ? body.size : "1024x1024";
    const quality = ["low", "medium", "high"].includes(body.quality) ? body.quality : "medium";
    const background = body.background === "transparent" ? "transparent" : "opaque";
    try {
      const upstream = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: { "authorization": "Bearer " + env.OPENAI_API_KEY, "content-type": "application/json" },
        body: JSON.stringify({ model: "gpt-image-2.5-flare", prompt, size, quality, n: 1, output_format: "webp", output_compression: 82, background })
      });
      const result = await upstream.json().catch(() => ({}));
      if (!upstream.ok) {
        const message = result?.error?.message || "Image provider request failed.";
        return json({ error: message.slice(0, 500) }, upstream.status === 429 ? 429 : 502, cors);
      }
      const image = result?.data?.[0]?.b64_json;
      if (!image) return json({ error: "The image provider returned no image data." }, 502, cors);
      return new Response(JSON.stringify({ ok: true, mimeType: "image/webp", image: "data:image/webp;base64," + image, revisedPrompt: result.data[0].revised_prompt || null, model: "gpt-image-2.5-flare" }), { headers: { ...JSON_HEADERS, ...cors } });
    } catch (error) {
      return json({ error: "Image gateway could not reach the provider. Try again later." }, 502, cors);
    }
  }
};
