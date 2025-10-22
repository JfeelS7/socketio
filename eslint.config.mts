import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import prettier from "eslint-config-prettier";
import eslintPluginPrettier from "eslint-plugin-prettier";

export default defineConfig([
  {ignores: ['node_modules', './dist', './build', './prisma']},
  { files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],  
  languageOptions: { globals: globals.node } },
  tseslint.configs.recommended,
  prettier,
  {
    plugins: {
      prettier: eslintPluginPrettier,
    },
    rules: {
      "prettier/prettier": "error",
    },
  }
]);
