const OFF = 0;
const WARN = 1;
const ERROR = 2;

const REACT_RULES = {
  'react/function-component-definition': OFF,
  'react-hooks/exhaustive-deps': WARN,
  'react/jsx-filename-extension': [
    WARN,
    {
      extensions: ['.js', '.tsx'],
    },
  ],
  'react/jsx-props-no-spreading': OFF,
  'react/no-array-index-key': WARN,
  'react/no-unstable-nested-components': WARN,
  'react/prop-types': ERROR,
  'react/react-in-jsx-scope': OFF,
  'react/require-default-props': OFF,
  'react/jsx-no-useless-fragment': OFF,
  'react-refresh/only-export-components': [
    'warn',
    { allowConstantExport: true },
  ],
};

const ESLINT_RULES = {
  'arrow-body-style': OFF,
  camelcase: OFF,
  'class-methods-use-this': OFF,
  'consistent-return': OFF,
  'import/extensions': [
    ERROR,
    'ignorePackages',
    {
      'js': 'never',
      'jsx': 'never',
      'ts': 'never',
      'tsx': 'never'
    }
  ],
  'import/prefer-default-export': OFF,
  'import/no-extraneous-dependencies': ['error', { devDependencies: true }],
  'prefer-const': OFF,
  'no-nested-ternary': ERROR,
  'no-param-reassign': OFF,
  'no-plusplus': OFF,
  'no-shadow': OFF,
  'no-use-before-define': OFF,
  'no-useless-catch': OFF,
  'prefer-default-export': OFF,
  'import/no-unresolved': [ERROR],
  'import/no-named-as-default': OFF,
  'import/newline-after-import': ['error', { count: 1 }],
  'jsx-a11y/no-noninteractive-element-interaction': OFF,
  'jsx-a11y/no-noninteractive-element-interactions': OFF,
  'jsx-a11y/click-events-have-key-events': OFF,
  'jsx-a11y/no-static-element-interactions': OFF,
  'max-len': [ERROR, { code: 120 }],
  'import/order': [
    ERROR,
    {
      groups: ['builtin', 'external', 'internal', 'object', 'parent', 'sibling', 'index'],
      pathGroups: [
        {
          pattern: '{react,react-dom/client,react-redux,@reduxjs/toolkit}',
          group: 'external',
          position: 'before',
        },
      ],
      pathGroupsExcludedImportTypes: ['react', 'react-dom/client', 'builtin', 'internal'],
      'newlines-between': 'always',
      alphabetize: {
        order: 'asc',
        caseInsensitive: false,
      },
    },
  ],
  'sort-imports': [
    ERROR,
    {
      ignoreCase: false,
      ignoreDeclarationSort: true,
      ignoreMemberSort: false,
      memberSyntaxSortOrder: ['none', 'all', 'multiple', 'single'],
      allowSeparatedGroups: false,
    },
  ],
  'sort-keys-fix/sort-keys-fix': OFF,
};

const TYPESCRIPT_RULES = {
  '@typescript-eslint/ban-ts-comment': OFF,
  '@typescript-eslint/no-shadow': ERROR,
  '@typescript-eslint/no-unused-vars': [
    ERROR,
    {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
    },
  ],
  '@typescript-eslint/no-var-requires': OFF,
};

module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true
  },
  extends: [
    'airbnb',
    'airbnb/hooks',
    'plugin:react-hooks/recommended',
    'eslint:recommended',
    'plugin:@typescript-eslint/eslint-recommended',
    'plugin:@typescript-eslint/recommended',
    // 'plugin:lingui/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs', 'src/locale/locales/_build/', 'src/locale/locales/**/*.js'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 2022,
    sourceType: 'module',
  },
  rules: {
    ...ESLINT_RULES,
    ...REACT_RULES,
    ...TYPESCRIPT_RULES,
  },
  plugins: ['sort-keys-fix', '@typescript-eslint', 'react-refresh'],
  settings: {
    'import/resolver': {
      typescript: {
        alwaysTryTypes: true,
        project: './tsconfig.json',
      },
      node: {
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
      },
      alias: {
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
        map: [
          ['~assets', './src/assets'],
          ['~components', './src/components'],
          ['~common', './src/common'],
          ['~store', './src/store'],
          ['~pages', './src/pages'],
          ['~hooks', './src/hooks'],
          ['~locales', './src/locales'],
          ['~lib', './src/lib'],
        ],
      },
    },
  },
}