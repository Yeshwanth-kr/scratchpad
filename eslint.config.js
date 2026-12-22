import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { fixupPluginRules } from "@eslint/compat";

export default defineConfig([
  // 1. Global Ignores
  globalIgnores([
    "**/dist",
    "**/.eslintrc.cjs",
    "cypress/downloads",
    "cypress/screenshots",
    "cypress/videos",
  ]),

  // 2. Base JS Recommended configs
  js.configs.recommended,

  // 3. TypeScript Recommended configs
  ...tseslint.configs.recommended,

  // 4. Target Configuration for Node/CommonJS files
  {
    files: ["**/*.cjs"],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.node,
      },
    },
  },

  // 5. Target Configuration for Frontend App code
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
      globals: {
        ...globals.browser,
      },
    },
    plugins: {
      "react-hooks": fixupPluginRules(reactHooks),
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": "off",
    },
  },
]);