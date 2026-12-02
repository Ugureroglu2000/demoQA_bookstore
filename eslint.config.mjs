import typescriptParser from "@typescript-eslint/parser";
import typescriptPlugin from "@typescript-eslint/eslint-plugin";

export default [
  {
    ignores: ["node_modules/**", "test-results/**", "playwright-report/**", "allure-results/**", "allure-report/**", ".features-gen/**"],
  },
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: { project: "./tsconfig.json" },
    },
    plugins: { "@typescript-eslint": typescriptPlugin },
    rules: {
      "@typescript-eslint/no-unused-vars": "error",
    },
  },
];

