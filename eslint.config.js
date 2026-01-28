/*
 * @Description: eslint 配置文件
 * @Author: Crish <chencrish07@gmail.com>
 * @Date: 2026-01-28 11:27:25
 * @LastEditors: Crish <chencrish07@gmail.com>
 * @LastEditTime: 2026-01-28 11:34:45
 */

const eslint = require('@eslint/js');
const globals = require('globals');
const reactHooks = require('eslint-plugin-react-hooks');
const reactRefresh = require('eslint-plugin-react-refresh');
const eslintPrettier = require('eslint-plugin-prettier');
const importSort = require('eslint-plugin-simple-import-sort');

const tseslint = require('typescript-eslint');

const ignores = ['dist', 'build', '**/*.js', '**/*.mjs', '**/*.d.ts', 'eslint.config.js', 'commitlint.config.js'];

const builderConfig = {
  files: ['src/**/*.{ts,tsx}'],
  ignores: [],
  languageOptions: {
    ecmaVersion: 2020,
    globals: globals.browser,
  },
  plugins: {
    'react-hooks': reactHooks,
    'react-refresh': reactRefresh,
  },
  rules: {
    ...reactHooks.configs.recommended.rules,
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    'no-console': 'error',
  },
};

module.exports = tseslint.config(
  {
    ignores,
    extends: [eslint.configs.recommended, ...tseslint.configs.recommended],
    plugins: {
      prettier: eslintPrettier,
      'simple-import-sort': importSort,
    },
    rules: {
      'prettier/prettier': 'error',
      'simple-import-sort/imports': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
  builderConfig
);
