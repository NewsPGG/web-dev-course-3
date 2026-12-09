import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';
import stylistic from '@stylistic/eslint-plugin';

export default defineConfig([
  {
    files: [`**/*.{js,mjs,cjs,ts,mts,cts}`],
    plugins: {
      js,
      '@stylistic': stylistic,
    },
    extends: [`js/recommended`],
    languageOptions: {
      globals: globals.browser,
      parser: tseslint.parser,
    },
    rules: {
      eqeqeq: `off`,
      "no-unused-vars": `error`,
      "prefer-const": [`off`, { ignoreReadBeforeAssign: true }],
      "@stylistic/quotes": [`error`, `backtick`],
    },
  },
  tseslint.configs.recommended,
  stylistic.configs.recommended,
]);
