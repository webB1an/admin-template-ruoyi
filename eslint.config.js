import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';

import autoImportConfig from './.eslintrc-auto-import.json' with { type: 'json' };

export default [
  // 忽略目录
  {
    ignores: ['dist/**', 'node_modules/**', 'public/**']
  },
  // JS 推荐配置
  js.configs.recommended,
  // Vue 推荐配置
  ...pluginVue.configs['flat/recommended'],
  // Prettier 配置（禁用与 Prettier 冲突的规则）
  eslintConfigPrettier,
  // 自定义配置
  {
    files: ['**/*.{js,mjs,cjs,vue}'],
    plugins: {
      'simple-import-sort': simpleImportSort
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...autoImportConfig.globals
      }
    },
    rules: {
      // Vue 规则
      'vue/multi-word-component-names': 'off',
      'vue/require-default-prop': 'off',
      'vue/no-mutating-props': [
        'error',
        {
          shallowOnly: true
        }
      ],
      'vue/no-side-effects-in-computed-properties': 'off',
      // JS 规则
      'no-prototype-builtins': 'off',
      'no-useless-assignment': 'off',
      semi: ['error', 'always'],
      'semi-spacing': [0, { before: false, after: true }],
      // 导入排序规则
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error'
    }
  }
];
