/*
 * @Description: lint-staged 配置
 * @Author: Crish <chencrish07@gmail.com>
 * @Date: 2026-01-28 11:21:27
 * @LastEditors: Crish <chencrish07@gmail.com>
 * @LastEditTime: 2026-01-28 11:25:22
 */

/**
 * @type {import('lint-staged').Configuration}
 */
export default {
  // 对暂存的 JavaScript/TypeScript 文件进行检查
  '*.{js,jsx,ts,tsx,mjs,cjs}': ['eslint --fix', 'prettier --write'],

  // 对暂存的 CSS/SCSS 文件进行格式化
  '*.{css,scss,less}': ['prettier --write'],

  // 对暂存的 JSON/YAML/Markdown 等文件进行格式化
  '*.{json,yaml,yml,md}': ['prettier --write'],

  // 对暂存的 HTML 文件进行格式化
  '*.html': ['prettier --write'],
};
