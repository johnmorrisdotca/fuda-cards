import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["test/*.test.{mjs,ts}"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      thresholds: { lines: 34, branches: 31, functions: 38, statements: 34 },
    },
  },
});
