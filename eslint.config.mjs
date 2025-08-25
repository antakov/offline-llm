import js from "@eslint/js";
import react from "eslint-plugin-react";
import hooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default [
  { ignores: [".next/**", "node_modules/**", "public/models/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { window: "readonly", document: "readonly", navigator: "readonly" }
    },
    plugins: { react, "react-hooks": hooks },
    settings: { react: { version: "detect" } },
    rules: {
      indent: ["error", 2],
      "max-len": ["warn", { code: 130 }],
      quotes: ["error", "single", { avoidEscape: true }],
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "object-curly-spacing": ["error", "always"],
      ...react.configs.recommended.rules,
      ...hooks.configs.recommended.rules
    }
  }
];
