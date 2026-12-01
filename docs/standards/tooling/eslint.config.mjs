// Snippet to merge into the project's flat ESLint config. The project config must already parse
// JSX/TS (e.g. typescript-eslint). Every rule here fails: the pre-commit and the gate run with
// --max-warnings=0 (docs/standards/quality-gate.md).
//
// Legitimate exceptions get a justified `// eslint-disable-next-line <rule> -- <reason>`.
// DEBT: files with pre-existing violations, downgraded to 'warn' so a full CI run passes while
// touching one of them still means cleaning it (docs/standards/frontend-standards.md, section 11). Drop a file
// from the list once it is clean.
import react from 'eslint-plugin-react'; // only for react/jsx-no-undef; drop both if not React
import jsxA11y from 'eslint-plugin-jsx-a11y'; // accessibility in JSX; drop if not React

const DEBT = [
  // 'src/components/Legacy.tsx',
];

// Messages are written for the agent: what is not allowed, what to use instead, where the reason is.
const inlineStyle = {
  selector: 'JSXAttribute[name.name="style"]',
  message: 'No inline style prop: use the component CSS module and tokens. See docs/standards/frontend-standards.md, section 3.',
};

// Utility-first stacks only (Tailwind and similar): arbitrary values and AI slop tells in class strings.
const utilityTells = [
  {
    selector: 'Literal[value=/(^|\\s)[a-z:-]+-\\[[^\\s]+\\]/]',
    message: 'No arbitrary-value utility (p-[17px], bg-[#333]): use the configured scale or a token. See docs/standards/frontend-standards.md, section 7.',
  },
  {
    selector: 'Literal[value=/(^|\\s)(border-[lrse]-[2-8]|bg-clip-text|rounded-3xl|backdrop-blur[a-z-]*|animate-bounce|text-justify|tracking-tighter)(\\s|$)/]',
    message: 'AI slop tell (side stripe, gradient text, over-rounding, glass, bounce, justified or crushed text). See docs/standards/frontend-standards.md, section 8.',
  },
];

// Sketchy SVG: turbulence and displacement filters, sketch-style class names.
const svgTells = [
  {
    selector: 'JSXOpeningElement[name.name=/^(feTurbulence|feDisplacementMap)$/]',
    message: 'AI slop tell: paper-grain or sketchy SVG filter. See docs/standards/frontend-standards.md, section 8.',
  },
  {
    selector: 'Literal[value=/(^|\\s)[a-z-]*(sketch|doodle|wavy)[a-z-]*(\\s|$)/]',
    message: 'AI slop tell: sketch-style illustration. No illustration beats a crude one. See docs/standards/frontend-standards.md, section 8.',
  },
];

const restricted = [inlineStyle, ...utilityTells, ...svgTells];

export default [
  {
    // .claude/** holds agent worktrees: linting them doubles every error.
    ignores: ['**/dist/**', '**/build/**', '**/node_modules/**', '**/*.d.ts', '.claude/**'],
  },
  jsxA11y.flatConfigs.recommended,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: { react },
    rules: {
      'no-restricted-syntax': ['error', ...restricted],
      // An undefined name in JSX only breaks at render time: catch it here.
      'no-undef': 'error', // turn off for TS files if typescript-eslint already checks it
      'react/jsx-no-undef': 'error',
      // On top of jsx-a11y recommended: link text that means nothing alone ("click here").
      'jsx-a11y/anchor-ambiguous-text': 'error',
      // Complexity limits (defaults from docs/standards/quality-gate.md, section 8).
      'max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
      'max-lines-per-function': ['error', { max: 120, skipBlankLines: true, skipComments: true }],
      // Architecture boundaries. One entry per rule, each with a message for the agent. Example:
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/server/**', '@app/server', '@app/server/*'],
              message: 'The frontend never imports from the server. The only shared surface is the contract package. See docs/adr/<n>-<title>.md.',
            },
          ],
        },
      ],
    },
  },
  // Import cycles and imports per file need eslint-plugin-import (or eslint-plugin-import-x):
  //   'import/no-cycle': 'error',
  //   'import/max-dependencies': ['error', { max: 15 }],
  {
    files: ['**/*.test.*', '**/e2e/**'],
    rules: { 'max-lines': 'off', 'max-lines-per-function': 'off' },
  },
  // ESLint refuses an empty `files` list, so the debt block exists only while DEBT has entries.
  ...(DEBT.length > 0 ? [{ files: DEBT, rules: { 'no-restricted-syntax': ['warn', ...restricted] } }] : []),
];
