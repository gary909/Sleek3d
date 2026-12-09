import globals from 'globals';

// Small, focused config: this project has no style rules by design, but it must
// catch dead code (unused variables/imports) and undefined globals, which are
// the mistakes a hand-written 7k-line codebase actually makes.
export default [
  {
    files: ['src/**/*.js'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: { ...globals.browser },
    },
    rules: {
      // Unused function arguments are often deliberate (event handlers, shims).
      'no-unused-vars': ['error', { args: 'none', varsIgnorePattern: '^_', caughtErrors: 'none' }],
      'no-undef': 'error',
      // Catches `if (x = 1)` style typos without demanding parentheses everywhere.
      'no-cond-assign': 'error',
      'no-unreachable': 'error',
      'no-dupe-keys': 'error',
      'no-dupe-args': 'error',
      'no-duplicate-case': 'error',
      'no-self-assign': 'error',
    },
  },
];
