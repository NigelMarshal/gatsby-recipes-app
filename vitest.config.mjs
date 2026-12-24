import { defineConfig } from "vitest/config"

export default defineConfig({
  test: { include: ["test/**/*.test.js"] },
  // Gatsby keeps JSX in .js files
  oxc: { include: /src\/.*\.js$/, exclude: [], lang: "jsx" },
})
