const test = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { setTimeout: delay } = require("node:timers/promises");
const { chromium } = require("playwright");

const baseURL = "http://127.0.0.1:3100";
let server;

test("private workspace fails closed and redirects when authentication is not configured", { timeout: 90000 }, async () => {
  server = spawn("npm", ["run", "start", "--", "--hostname", "127.0.0.1", "--port", "3100"], {
    cwd: process.cwd(), stdio: "ignore", detached: true,
    env: { ...process.env, SUPABASE_URL: "", SUPABASE_ANON_KEY: "", NEXT_PUBLIC_SUPABASE_URL: "", NEXT_PUBLIC_SUPABASE_ANON_KEY: "" }
  });
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null) throw new Error(`Next.js server exited early with code ${server.exitCode}`);
    try {
      const response = await fetch(baseURL + "/workspace", { redirect: "manual" });
      if (response.status >= 300) { ready = true; break; }
    } catch {}
    await delay(1000);
  }
  assert.ok(ready, "Next.js private route did not become ready");
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(baseURL + "/workspace");
    await page.waitForURL("**/auth/sign-in?setup=required");
    assert.equal(new URL(page.url()).pathname, "/auth/sign-in");
    await page.getByRole("heading", { name: "Sign in." }).waitFor();
    await page.close();
  } finally {
    await browser.close();
    if (server && server.pid && server.exitCode === null) {
      try { process.kill(-server.pid, "SIGTERM"); } catch {}
    }
  }
});
