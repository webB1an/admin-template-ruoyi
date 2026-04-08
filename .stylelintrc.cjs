module.exports = {
  extends: [
    'stylelint-config-recommended-scss',
    'stylelint-config-recommended-vue/scss',
    'stylelint-config-html/vue',
    'stylelint-config-recess-order'
  ],
  overrides: [
    {
      files: ['**/*.{vue,html}'],
      customSyntax: require('postcss-html')
    },
    {
      files: ['**/*.{css,scss}'],
      customSyntax: require('postcss-scss')
    },
    {
      files: ['*.scss', '**/*.scss'],
      rules: {
        'scss/dollar-variable-pattern': null,
        'scss/at-mixin-pattern': null,
        'selector-pseudo-class-no-unknown': [
          true,
          {
            ignorePseudoClasses: ['export']
          }
        ]
      }
    },
    {
      files: ['*.vue', '**/*.vue'],
      rules: {
        'selector-pseudo-class-no-unknown': [
          true,
          {
            ignorePseudoClasses: ['deep', 'global']
          }
        ],
        'selector-pseudo-element-no-unknown': [
          true,
          {
            ignorePseudoElements: ['v-deep', 'v-global', 'v-slotted']
          }
        ]
      }
    }
  ],
  rules: {
    // 允许 kebab-case, BEM, camelCase (Vue transitions/state), and Tailwind utilities
    'selector-class-pattern': [
      '^[a-z][a-zA-Z0-9-_:./\\\\]*$',
      {
        message:
          '类选择器应遵循 kebab-case, BEM, camelCase 或 Tailwind 命名规范'
      }
    ],
    'declaration-property-value-no-unknown': null,
    'no-empty-source': null,
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: [
          'tailwind',
          'apply',
          'variants',
          'responsive',
          'screen',
          'use',
          'forward',
          'mixin',
          'include',
          'function',
          'return',
          'each',
          'if',
          'else',
          'warn',
          'error',
          'theme',
          'utility',
          'variant',
          'custom-variant',
          'reference',
          'plugin',
          'source',
          'layer'
        ]
      }
    ],
    'scss/at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: [
          'tailwind',
          'apply',
          'variants',
          'responsive',
          'screen',
          'use',
          'forward',
          'mixin',
          'include',
          'function',
          'return',
          'each',
          'if',
          'else',
          'warn',
          'error',
          'theme',
          'utility',
          'variant',
          'custom-variant',
          'reference',
          'plugin',
          'source',
          'layer'
        ]
      }
    ]
  }
};
