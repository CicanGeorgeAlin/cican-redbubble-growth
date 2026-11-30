const test = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { setTimeout: delay } = require("node:timers/promises");
const { chromium } = require("playwright");

const baseURL = "http://127.0.0.1:3100";
let server;
let browser;

test.before(async () => {
  server = spawn("npm", ["run", "start", "--", "--hostname", "127.0.0.1", "--port", "3100"], {
    cwd: process.cwd(), stdio: "ignore", detached: true
  });
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null) throw new Error(`Next.js server exited early with code ${server.exitCode}`);
    try {
      const response = await fetch(baseURL);
      if (response.ok) { ready = true; break; }
    } catch {}
    await delay(1000);
  }
  if (!ready) throw new Error("Next.js server did not become ready within 60 seconds");
  browser = await chromium.launch({ headless: true });
});

test.after(async () => {
  if (browser) await browser.close();
  if (server && server.pid && server.exitCode === null) {
    try { process.kill(-server.pid, "SIGTERM"); } catch {}
  }
});

async function openPage() {
  const page = await browser.newPage();
  await page.goto(baseURL);
  return page;
}

const legacyBackup = JSON.stringify({
  version: 42,
  ideas: [{ id: "fox", title: "Woodland fox" }],
  prepared: ["fox"],
  saved: [{ designId: "fox", title: "Fox pack" }],
  performance: [{ designId: "fox", sales: 2 }]
});

test("valid backup is staged for review and discard leaves current preview unchanged", { timeout: 30000 }, async () => {
  const page = await openPage();
  const chooser = page.locator('input[type="file"]');
  await chooser.setInputFiles({ name: "legacy.json", mimeType: "application/json", buffer: Buffer.from(legacyBackup) });
  await page.getByText("REVIEW BEFORE IMPORT").waitFor();
  await page.getByText("1 ideas · 1 prepared · 1 saved packs · 1 performance records").waitFor();
  await page.getByText("Current local preview · 0 ideas · 0 saved packs · 0 results").waitFor();
  await page.getByRole("button", { name: "DISCARD PREVIEW" }).click();
  await page.getByText("Import preview discarded. Your current local preview was not changed.").waitFor();
  await page.getByText("Current local preview · 0 ideas · 0 saved packs · 0 results").waitFor();
  await page.close();
});

test("confirmed import updates the page preview and exports a versioned transfer", { timeout: 30000 }, async () => {
  const page = await openPage();
  await page.locator('input[type="file"]').setInputFiles({
    name: "legacy.json", mimeType: "application/json", buffer: Buffer.from(legacyBackup)
  });
  await page.getByText("REVIEW BEFORE IMPORT").waitFor();
  await page.getByRole("button", { name: "CONFIRM LOCAL IMPORT" }).click();
  await page.getByText("Current local preview · 1 ideas · 1 saved packs · 1 results").waitFor();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "EXPORT TRANSFER FILE" }).click();
  const download = await downloadPromise;
  assert.equal(download.suggestedFilename(), "cican-growth-workspace-transfer.json");
  const path = await download.path();
  const fs = require("node:fs");
  const payload = JSON.parse(fs.readFileSync(path, "utf8"));
  assert.equal(payload.format, "cican-growth-workspace");
  assert.equal(payload.formatVersion, 1);
  assert.equal(payload.workspace.ideas[0].id, "fox");
  await page.close();
});
