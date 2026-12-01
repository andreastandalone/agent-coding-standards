---
name: ui-slop-check
description: Checks a user interface for AI slop tells before it is shown or delivered, and fixes them. Use after building or changing any page, screen, component, landing page or email template, before saying UI work is done, and when the owner says something "looks AI-made", "generic", "templated" or "sloppy". Covers side-stripe borders, gradient text, over-rounded cards, nested cards, identical card grids, icon tiles, eyebrows and pill chips, numbered section markers, cream or beige backgrounds, purple gradients, glowing dark mode, reflex fonts, bounce easing, decorative motion, low contrast and overflowing text.
---

# UI slop check

The list of tells lives in `docs/standards/frontend-standards.md`, section 8. This skill is the procedure that applies it, so nobody has to remember to.

The project's design system wins. A tell the design system has adopted on purpose is listed as an exception in `AGENTS.md` (Absolute rules): skip it. Never change fonts, colors or brand on your own to "fix" a tell: flag the conflict and ask.

## Steps

1. **Run the lint** on the touched files (Stylelint and ESLint, as wired in the project). Fix every slop finding, or add a disable comment with the reason when the design system requires it. Never a bare disable.
2. **Look at the result.** Open every page where the change appears and take screenshots at a desktop width and a mobile width, in every theme the app has. Long pages are inspected section by section. Judge the screenshots yourself before looking at the lint again, so its silence does not anchor you: a clean lint proves nothing.
3. **Walk section 8, group by group** (layout and components, color and theme, typography, motion, quality, copy), against the screenshots and the code. For each group, note what you found, or "clean".
4. **Apply the test**: could someone say "an AI made that" without hesitating? For app UI: would a user fluent in the best tools of the category trust it? If yes, find what gives it away and fix that first.
5. **Fix, then repeat steps 2 to 4** until the screenshots pass.
6. **Report in a few lines**: what you fixed, any exception you kept and why, anything that needs the owner's decision (a font, a color, a brand choice). Rank what is left by severity: would a user contact support over it? Report only defects you can point at on a screenshot or in the code.

## Do not

- Do not redesign. The check removes tells; it does not add a new style.
- Do not swap a tell for its neighbour (side stripe replaced by a glowing border, an eyebrow replaced by a numbered marker).
- Do not hide content to dodge a check, and do not remove a feature to simplify a screen.
