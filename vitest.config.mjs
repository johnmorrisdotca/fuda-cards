import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["test/*.test.{mjs,ts}"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      thresholds: { lines: 24, branches: 19, functions: 25, statements: 24 },
    },
  },
});
