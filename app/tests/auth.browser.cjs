const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

const baseURL = "http://127.0.0.1:3100";

test("private workspace fails closed and redirects when authentication is not configured", { timeout: 15000 }, async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const response = await page.goto(baseURL + "/workspace");
    assert.ok(response);
    await page.waitForURL("**/auth/sign-in?setup=required");
    assert.equal(new URL(page.url()).pathname, "/auth/sign-in");
    await page.getByRole("heading", { name: "Sign in." }).waitFor();
    await page.close();
  } finally {
    await browser.close();
  }
});
