/*
 * @Description: tsup 构建配置 - NPM 包构建工具配置
 * @Author: Crish <chencrish07@gmail.com>
 * @Date: 2026-01-28 10:47:04
 * @LastEditors: Crish <chencrish07@gmail.com>
 * @LastEditTime: 2026-01-28 16:56:00
 */

import { defineConfig } from 'tsup';

export default defineConfig({
  /**
   * 入口文件配置
   * 支持多入口，实现模块化按需引入，减少打包体积
   * 注意：这里配置了未来的模块入口，实际文件创建后会自动生效
   */
  entry: {
    index: 'src/index.ts',
    // 'core/index': 'src/core/index.ts',
    // 'components/index': 'src/components/index.ts',
    // 'features/snap/index': 'src/features/snap/index.ts',
  },

  /**
   * 输出格式
   * - cjs: CommonJS 格式，兼容 Node.js 和旧版打包工具
   * - esm: ES Module 格式，支持 Tree Shaking，适用于现代打包工具
   */
  format: ['cjs', 'esm'],

  /**
   * TypeScript 类型声明文件生成配置
   */
  dts: {
    resolve: true, // 解析并包含外部依赖的类型定义
    entry: {
      index: 'src/index.ts',
      // 'core/index': 'src/core/index.ts',
      // 'components/index': 'src/components/index.ts',
      // 'features/snap/index': 'src/features/snap/index.ts',
    },
  },

  /**
   * 代码分割配置
   * 禁用代码分割以保持输出结构清晰，便于用户理解和使用
   */
  splitting: false,

  /**
   * Source Map 生成
   * 便于使用者在开发环境中调试源代码
   */
  sourcemap: true,

  /**
   * 构建前清理输出目录
   * 确保每次构建都是干净的输出，避免旧文件残留
   */
  clean: true,

  /**
   * 外部依赖配置
   * 这些依赖不会被打包进最终产物，而是作为 peerDependencies 由使用者提供
   * 可以有效减小包体积，避免依赖冲突
   */
  external: ['react', 'react-dom', '@dnd-kit/core', '@dnd-kit/sortable', '@dnd-kit/utilities', 'zustand'],

  /**
   * Tree Shaking
   * 启用 Tree Shaking 以移除未使用的代码，减小打包体积
   */
  treeshake: true,

  /**
   * 代码压缩
   * 不压缩代码，便于使用者查看和调试
   * 生产环境的压缩应由使用者的构建工具负责
   */
  minify: false,

  /**
   * 目标环境
   * 设置为 ES2018，确保与大多数现代浏览器和 Node.js 版本兼容
   */
  target: 'es2018',

  /**
   * 平台配置
   * 设置为浏览器环境，因为这是一个 React 组件库
   */
  platform: 'browser',

  /**
   * 输出文件扩展名配置
   * - .js: CommonJS 格式
   * - .mjs: ES Module 格式（明确标识 ES 模块）
   */
  outExtension({ format }) {
    return {
      js: format === 'cjs' ? '.js' : '.mjs',
    };
  },

  /**
   * 移除 Node.js 协议前缀
   * 例如将 'node:path' 转换为 'path'
   */
  removeNodeProtocol: true,

  /**
   * 打包模式
   * 启用打包以将所有模块合并为一个文件
   */
  bundle: true,

  /**
   * 跳过 node_modules 打包
   * 不打包 node_modules 中的依赖（已在 external 中声明）
   */
  skipNodeModulesBundle: true,

  /**
   * 构建日志输出
   * 显示详细的构建信息，便于排查问题
   */
  silent: false,

  /**
   * 保留注释
   * 保留源代码中的注释，便于使用者理解代码
   */
  keepNames: true,

  /**
   * 输出目录
   * 默认为 'dist'，与 package.json 配置保持一致
   */
  outDir: 'dist',
});
