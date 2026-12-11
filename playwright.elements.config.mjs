import { defineConfig } from "@playwright/test";
import { elementPort } from "./test/e2e/support.mjs";

export default defineConfig({
  testDir: "test/e2e",
  testMatch: "*.e2e.mjs",
  workers: 1,
  forbidOnly: true,
  timeout: Number(process.env.FUDA_E2E_FILE_MS) || 20 * 60_000,
  use: { baseURL: `http://127.0.0.1:${elementPort}` },
});
