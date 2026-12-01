# Frontend Standards

> Rules for UI code: CSS architecture, naming, tokens, typography, components. Self-contained: every concept it uses is defined here. Meant to apply to any project, new or already started (see section 11 for adoption). It takes precedence over default behavior. General coding rules (thinking, naming, comments, errors, tests) live in the companion `coding-standards` document/skill: read both when working on UI.

Guiding principle: code is read far more often than it is written, so readability and maintainability come first.

## 1. Architecture: two regimes, no third place

All styling lives in exactly one of two places:

1. **Global core**: the design-system owner's domain. Small, slow-growing, human-supervised.
   - `tokens.css`: every design token (colors, spacing scale, type scale, radii, shadows, z-index, durations) as CSS custom properties. This is the ONLY theming point: dark mode, brands and contrast variants redefine variables here and nowhere else.
   - `base.css`: reset, HTML elements, base typography.
   - `layout.css`: structural page layout (grids, containers, header, sidebar, footer).
   - These are CONCEPTUAL layers: whether they live in three files or as commented sections of one global stylesheet is secondary. The boundary is what matters: the global core contains only tokens, base, structural layout and theming, nothing else.
   - The entry stylesheet only imports other files: no rules are written directly in it.
2. **Component modules**: where day-to-day styling lives. One `Component.module.css` colocated with its component (or the platform's scoped equivalent: Vue SFC scoped styles, Svelte component styles). The build tool scopes the class names, so styles cannot leak out and cannot be broken from outside. A component's structure, variants and states all live in its module.

**No third place.** A style is either design system / structural layout (global core) or it belongs to one component (its module). Never accumulate component styles in a global stylesheet: classes that are neither governed tokens nor clearly local are where orphan rules and fear-of-change are born. When you touch a legacy global component class, migrate it to its component's module ("leave it cleaner than you found it").

## 2. Naming

- **Important elements get a semantic class name** describing their role or function: `.emptyState`, `.priceRow`, `.summary`. The name exists so a human can read the DOM or the JSX and point at things precisely ("the priceRow in Card"). Not every element needs one: purely incidental wrappers may go unnamed.
- Names are human words. Never opaque (`._x7f`), never a description of the look (`.redBig`): the look changes, the role does not.
- **Scoping replaces BEM ceremony.** Inside a module, `.item` is enough: it compiles to something like `Card_item_h4x` and cannot collide. BEM (`block__element--modifier`) remains the convention for CSS that is truly global (legacy stylesheets, the rare global module), where names must carry their own namespace.
- The **id is for JS only** (hooks, tests, anchors): never reference it in CSS selectors.

```css
/* Card.module.css */
.root    { padding: var(--space-4); border-radius: var(--radius-md); background: var(--color-surface); }
.compact { padding: var(--space-2); }
.title   { font-size: var(--text-lg); }
```

```tsx
// Card.tsx
<article className={cx(styles.root, compact && styles.compact)}>
  <h3 className={styles.title}>{title}</h3>
</article>
```

**Variants extend, they never duplicate.** A variant is one extra class layered on the base (`.compact` above), not a copy of the block with one value changed.

## 3. Non-negotiable rules

- **Never use inline styles.** The only exception: values not known ahead of time (computed at runtime, from the database, from external sources) and CSS variables (`style={{ '--x': v }}`). Anything static belongs in a CSS class.
- **No hand-written "system" values: use tokens.** See section 4 for the precise distinction.
- **Never use `!important`**, except in extreme cases documented with a comment explaining why.
- **Work with scoping and low specificity**, not by piling up overrides.

## 4. Tokens and values (what "no hardcoding" means)

A **token** is a design-system value defined once (typically a CSS custom property, e.g. `--color-...`) and reused everywhere, so it stays consistent and can be changed from a single place.

Three cases, to tell apart every time you are about to write a value:

1. **System value (color, font, radius, duration, shadow, z-index): always a token.** Colors especially: never a hex value inside a component, always `var(--color-...)`. If the token does not exist, create it in the global core, then use it.
2. **Spacing and sizes: use the existing SCALE, not arbitrary values.** If the project has a spacing scale (a finite set of steps), lean on it. The problem is a number off the scale: if you reach for `14px`, it almost always means the right step was `12` or `16`. A scale is a finite set of values, not one token per number.
3. **A truly local, one-off value: a named constant, not a global token.** Example: the internal math of an SVG drawing (radii, offsets). It is not part of the design system, but it must not be scattered as a magic number: give it a name (a constant in the component, or a scoped CSS variable).

```css
/* BAD: raw system values */
.title { color: #6c4bd8; margin-top: 13px; }

/* GOOD: token + scale */
.title { color: var(--color-accent); margin-top: var(--space-3); }
```

The practical test, every time: *does it repeat, or does it need to stay consistent / themeable?* then token or scale. *Is it a purely local one-off?* then a named constant. *Is it a color?* token, always.

## 5. Typography

- **Sizes in `rem`** (relative to the root font size), not in `px`, so text scales with the user's settings. The only absolute value is the root's base size.
- **Modular type scale:** a finite set of sizes (tokens), no arbitrary font sizes scattered around.
- **Unitless `line-height`** (e.g. `1.5`): it scales in proportion to the font size.
- **Font families from the design system** (tokens), kept to a small number; no font families hand-written in components.
- **Hierarchy** built from the scale (size and weight), not from random values.
- **Readability:** keep long-form line length contained (about 45 to 75 characters, `max-width` in `ch`); ensure sufficient contrast; body text at 16px, never below 14px even on mobile.
- **App UI uses a fixed rem scale.** Fluid `clamp()` sizes are for marketing headings only, with a maximum of 6rem.
- **Web fonts**: `font-display: swap` (or `optional`), a fallback with matched metrics, preload only the critical weight, load only the weights in use.
- **Never block zoom** (`user-scalable=no`, `maximum-scale=1`): the layout holds at 200%.

## 6. Components (React and similar)

- One component, one responsibility. Extract self-contained pieces; share what repeats.
- Static styles go in the component's CSS module. Dynamic values go through CSS variables (`style={{ '--x': v }}`) or are written at runtime to element refs (e.g. an animation loop). Never put static styling logic inline.
- Typed props; no props or configurability that were not requested.
- Use an id only when JS or tests need it, never for styling.
- **Motion timing**: 100 to 150ms for feedback, 200 to 300ms for state changes, 300 to 500ms for layout changes (150 to 250ms in app UI); an exit takes about 75% of its entry; ease-out curves (quart, quint, expo). Animation never blocks interaction. `will-change` only on an animation that is about to run.
- **Images and media** carry `width` and `height` or `aspect-ratio` (no layout shift), use `srcset`, and are lazy-loaded only below the fold.
- **Hover is never the only way** to reach a function: touch devices have none. Detect input with `@media (hover)` and `(pointer)`, not with the screen width.
- 🛑 **FUNDAMENTAL: keep the Pattern Library in sync.** If the project maintains a pattern library / component gallery (a page showcasing the shared UI primitives), every time you create a new component OR modify an existing one you MUST update that gallery with a live example of its variants and states. That gallery is the single source of truth for what already exists: keeping it complete and current is what makes "reuse before you create" actually work. A new or changed component not reflected there does not count as done.

## 7. Inherited utility-first stacks (Tailwind, shadcn and similar)

When a project already ships a utility-first ecosystem, do not fight it and do not rewrite it. Confine it:

- **Third-party primitives (e.g. shadcn/ui) stay as they are.** Rewriting them costs more than it returns. A restyle changes the scale and the tokens they read (e.g. `--radius`); if a primitive must change, only through tokens, never arbitrary values.
- **Colors only through semantic utilities backed by variables** (`bg-background`, `text-muted-foreground`). Never raw palette or arbitrary values (`text-gray-500`, `bg-[#333]`): they escape theming.
- **Theming still happens ONLY in the global core** by redefining custom properties. Never scatter `dark:` color overrides through markup.
- **Spacing and size utilities stay on the configured scale** (`p-4`, never `p-[17px]`). Lint bans arbitrary-value utilities in components (ESLint snippet in `docs/standards/tooling/`).
- **Named variants via CVA** (or equivalent) instead of copy-pasted utility strings. CVA is the modifier layer: what `--modifier` was in BEM.
- **The second time a utility combination repeats, extract it** (a component with its module, or a CVA variant). Repeating utility soup is duplication like any other.
- **New custom components are born as CSS Modules** even in these projects. Utilities are acceptable for throwaway layout glue inside a component, not as its identity.
- **Give important elements a name anyway.** Even in utility markup, an element worth talking about gets a stable semantic class first, so humans and agents can refer to it:

```tsx
{/* BAD: unnamed div soup, raw palette, off-scale value */}
<div className="flex flex-col gap-[13px] p-6 text-gray-500 dark:text-gray-400">

{/* GOOD: named, semantic color utility, on-scale */}
<div className="empty-state flex flex-col gap-3 p-6 text-muted-foreground">
```

## 8. AI slop tells

Patterns that make an interface read as "an AI made this", whatever the brand. They are banned by default. The design system wins: where it has already committed to one of these on purpose (a font, a dark theme, a kicker), write the exception in `AGENTS.md` (Absolute rules) with its reason, and it stops being a tell. The skill `ui-slop-check` (`.claude/skills/`) runs this list before any UI is delivered.

**The test:** if someone could look at the screen and say "an AI made that" without hesitating, it fails. For app UI (dashboards, settings, tools) the test is different: would someone fluent in the best tools of the category trust it, or pause at every subtly-off component? There the failure is strangeness without purpose, not plainness.

### Enforced by lint

`docs/standards/tooling/stylelint-ai-slop.json`, and the ESLint snippet for utility classes and SVG:

- **Side-stripe borders**: `border-left` or `border-right` wider than 1px as a colored accent on cards, list items, callouts or alerts. Worse on a rounded card, where the stripe fights the corners. Use a full border, a background tint, a leading icon, or nothing.
- **Gradient text**: `background-clip: text` over a gradient, often on headings and metrics. Solid color; emphasis through weight or size.
- **Over-rounded containers**: a radius of 24px or more on cards, sections or inputs. Cards stop at 12 to 16px; a full pill is fine for tags and buttons.
- **Arbitrary z-index** (`999`, `9999`): a named z-index scale in the tokens (dropdown, sticky, backdrop, modal, toast, tooltip).
- **Decorative stripe backgrounds** (`repeating-linear-gradient`).
- **Glass by default**: `backdrop-filter: blur()` needs a justified disable comment. Rare and purposeful, it is fine.
- **Warm-neutral token names** (`--cream`, `--sand`, `--beige`, `--paper`, `--parchment`, `--linen`, `--ivory`, `--bone`, `--wheat`): the name is already the tell.
- **Bounce or elastic easing** (a `cubic-bezier` that overshoots): it looks dated and draws attention to the animation itself. Use an ease-out quart, quint or expo.
- **Justified text**: uneven word spacing. Left-aligned body text.
- **Crushed letter spacing**: tighter than `-0.04em`. Tighten display type optically, never until letters touch.
- **Animating layout properties** (`width`, `height`, `padding`, `margin`, `top`, `left`, or `transition: all`): they reflow the page. Prefer `transform` and `opacity`, `grid-template-rows` for height; blur, filters, clip-path and shadows are fine on small areas.
- **Sketchy SVG**: `feTurbulence` or `feDisplacementMap` filters, class names like `sketch`, `doodle`, `wavy`.
- **Removed focus outline** (`outline: none`) without a visible replacement, and **blocked zoom** in the viewport meta (pre-commit).

### Checked in review: layout and components

- **Cards inside cards.** Flatten with spacing, type and dividers.
- **Cards as the default container.** A card only when the content is distinct and actionable; otherwise spacing and alignment.
- **Identical card grids**: same-sized cards with icon, heading and text, repeated.
- **Every section built the same way**: same structure, same rhythm, top to bottom.
- **Icon tile above a heading**: a small rounded square holding an icon, stacked over the title. Put the icon beside the heading, or in the flow without its own box.
- **The hero-metric template**: big number, small label, supporting stats, gradient accent.
- **A hero eyebrow or pill chip**: a tiny uppercase tracked label (or a pill) right above an oversized headline.
- **Repeated section kickers**: a tiny uppercase tracked label above every section heading.
- **Numbered section markers** (01, 02, 03) as section scaffolding. Numbers only on a real sequence the reader needs.
- **A hairline border and a wide soft shadow** (blur of 16px or more) on the same element: pick one; a shadow on its own stays at 8px of blur or less.
- **Monotonous spacing**: the same gap everywhere. Tight inside groups, generous between sections.
- **An oversized hero headline**: a full sentence at display size that fills the viewport, or a display size above 6rem. Long headlines go smaller.
- **Decorative metrics**: a big number that shows no real data.
- **Images missing where the content calls for them**, replaced by generic cards, emoji, fake metrics or decorative panels; **guessed stock image URLs**, which often break.
- **Mixed icon sets** on one surface.
- **A spinner in the middle of content** where a skeleton would keep the layout.
- **Image hover transforms**: images that scale or rotate on hover.
- **Hand-drawn or sketchy SVG illustrations**, paper-grain and turbulence filters: no illustration beats a crude one.
- **A modal as the first idea**: try inline and progressive options first.
- **Reinvented standard controls** (custom scrollbars, odd form controls, non-standard modals) for flavor.
- **Inconsistent components across screens**: if "save" looks different in two places, one is wrong.

### Checked in review: color and theme

- **A cream, sand or beige page background**: the warm near-white chosen by reflex. Use the palette's own neutral, or a true off-white.
- **The AI palette**: purple-to-blue or cyan-to-purple gradients, neon accents on dark.
- **Neutrals tinted warm or cool by reflex**: a tint comes from the brand's own hue, if any.
- **Dark mode with glowing accents**: colored shadows and glows on a dark background as the default "cool" look.
- **Full-saturation accents on inactive states.**
- **Gray text on a colored background**: use a darker shade of the background's own hue.

### Checked in review: typography

For new choices only; the design system's fonts and scale always win.

- **The reflex font on brand surfaces** (landing, marketing): faces every generator picks (Inter, Roboto, Geist, Fraunces, Space Grotesk, Plus Jakarta Sans, DM Sans, IBM Plex, Playfair, Instrument Serif and the like). Choose on purpose. App UI may use a familiar sans or the system stack.
- **An oversized italic serif headline** as the hero, outside an editorial context.
- **Flat hierarchy**: sizes too close together; aim for at least a 1.25 ratio between steps on brand pages.
- **Display fonts in UI labels, buttons and data.**
- **More than three font families**, or two similar but different faces paired (two geometric sans).
- **Paragraph spacing and first-line indent together**: pick one.
- **Monospace as shorthand for "technical"** when the product is not.
- **All-caps body text**, and wide tracking (above `0.05em`) on anything but short uppercase labels.

### Checked in review: motion

- **Motion that conveys no state**: motion is for state change, feedback, loading and reveal.
- **The same entrance animation on every section**, or whole sections fading in on scroll. Stagger only sibling items (cards in a grid, list rows), about 500ms in total.
- **Feedback animations longer than 500ms.**
- **Content hidden until a reveal animation fires**: it never fires in hidden tabs and headless renderers, and the section ships blank. Reveals enhance content that is already visible.
- **An animation without a `prefers-reduced-motion` alternative.**
- **Orchestrated page-load sequences in app UI**: the user is there for a task.

### Checked in review: quality

- **Low contrast**: below 4.5:1 for body text, 3:1 for large text, placeholders included.
- **Lines longer than about 75 characters** in prose.
- **Line height below 1.3** on multi-line text.
- **Body text below 16px** (14px is the floor on mobile).
- **Text flush against a border, a colored box or the viewport edge**: at least 12 to 16px inside bordered or colored containers, 16px from the viewport.
- **Skipped heading levels** (an `h1` then an `h3`).
- **Fixed widths on text containers and buttons**: translations run 30 to 40% longer.
- **Broken or placeholder images.**
- **Content overflowing its container** at some width: check headings at every breakpoint.
- **Menus, tooltips and popovers clipped** by an `overflow: hidden` ancestor: use the native popover or dialog, or `position: fixed` (`engineering-lessons.md`, Frontend behavior).

Copy tells (em dashes, buzzwords, aphoristic cadence, "X theater") live in `writing-rules.md`.

## 9. Enforcement (make the rules automatic)

Every rule here that a machine can check is enforced mechanically (`quality-gate.md`), so it does not depend on the memory of whoever is writing.

- **ESLint** forbids the `style` prop on DOM elements. Legitimate exceptions (CSS variables, dynamic values) are marked with a justified disable comment.
- **Stylelint** enforces token discipline in CSS: ban raw hex colors and off-scale lengths in modules (e.g. `declaration-property-value-allowed-list` or a scale plugin). No id selectors and no duplicate properties anywhere, global core included.
- **Colors hard-coded in components** escape Stylelint: the gate also greps `.tsx`/`.jsx` (or the framework's files) for `#hex`, `rgb(`, `rgba(`, `hsl(` and `oklch(` outside the token files.
- **AI slop tells** (section 8) are lint rules too.
- **A pre-commit hook** runs the linters on staged files only (e.g. via lint-staged): a commit that violates them is blocked.
- **Always verify before committing:** clean typecheck and lint.

## 10. Pre-commit checklist

- [ ] No static inline styles (only dynamic / DB / external values, or CSS variables).
- [ ] No raw system values: colors and the like from tokens, spacing from the scale.
- [ ] Every new style is in the right place: token/layout in the global core, component styles in the component's module. No new classes added to a global stylesheet.
- [ ] Important elements have semantic names; no opaque names; no ids in CSS selectors; no `!important`.
- [ ] Variants extend a base class, nothing is duplicated to change one value.
- [ ] Inherited stacks: no raw palette utilities, no off-scale arbitrary values, repeated combos extracted.
- [ ] Every new or modified component is reflected in the pattern library / component gallery (if one exists).
- [ ] Typography in `rem` from the scale; unitless `line-height`.
- [ ] No AI slop tells (section 8).
- [ ] The gate is green.

## 11. Adopting this on an existing project

An existing codebase is rarely compliant from day one. These are the TARGET rules: every file you touch should be moved toward them. Legacy global component classes migrate to their component's module when you touch that component; inline styles are cleaned from the files you edit. The full migration is opportunistic ("when you touch it, move it"), not a big-bang pass, unless a dedicated cleanup pass is explicitly planned.
