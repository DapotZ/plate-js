/** @type {import('eslint').Linter.Config} */
module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    tsconfigRootDir: __dirname,
    project: ["./tsconfig.json", "./tsconfig.node.json"],
  },
  plugins: ["react", "react-hooks", "@typescript-eslint", "react-refresh"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended-type-checked", // type-aware rules
    "plugin:@typescript-eslint/stylistic-type-checked", // opsional, aturan stylistic
    "plugin:react/recommended",
    "plugin:react/jsx-runtime",
    "plugin:react-hooks/recommended",
  ],
  settings: {
    react: {
      version: "detect", // otomatis detect versi React
    },
  },
  ignorePatterns: ["dist", "node_modules", ".eslintrc.cjs"],
  rules: {
    // react-refresh
    "react-refresh/only-export-components": [
      "warn",
      { allowConstantExport: true },
    ],

    // TypeScript
    "@typescript-eslint/no-explicit-any": "off",
    "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
    "@typescript-eslint/strict-boolean-expressions": "warn",

    // React
    "react/prop-types": "off", // karena TS sudah type-check
    "react/react-in-jsx-scope": "off", // React 17+ tidak perlu import React

    // stylistic / optional
    "no-console": "warn",
    "prefer-const": "warn",
  },
};
