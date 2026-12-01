# Product and UX principles

> Rules that emerged from real use of web apps, often on mobile. They apply when designing new surfaces and when changing existing ones. UI code follows `frontend-standards.md`: here is the what, there the how.

## 1. Hard requirements and foundations

- **A hard requirement is a constraint on the foundation, not a feature to postpone.** If the project must run on web AND mobile stores (or several targets), the stack is chosen by checking it satisfies ALL of them from day zero. "We'll do it later" is not neutral: it is a decision with a future bill. If postponing is really worth it, say so explicitly with cost and risk, and the owner decides. Never postpone silently to optimize immediate speed.
- **Logic shared across targets (web, mobile, PDF, email) lives in shared modules**, never only in the web app.

## 2. Mobile

- **Touch targets at least 2.75rem (44px).** Some libraries stop below that (e.g. 2.5rem): check.
- **Input fields at a standard reading size** (at least 16px) to avoid the mobile browser's automatic zoom.
- **A slider alone is not enough** when the control must reach a single step: add +/- buttons next to it.
- **A step that appears only after a click must be made obvious**: auto-select the first useful item, an explicit choice affordance (radio), one line saying what to do, scroll to the panel after a manual choice. On mobile, without these the step does not exist.
- **No narrow many-column grids for rich content** (image + text): horizontal blocks stacked in a column breathe better.
- **Mobile navigation**: a bottom bar with few icons instead of a sidebar; two-level lists (list, then detail with a back link) instead of drawers that shift the layout.
- **Tables on mobile**: CSS-only transformation (stacked rows with a label per cell), never lossy hidden columns, never double mobile/desktop markup.
- **No invisible tap targets over text**: no clickable labels overlapping content on mobile.

## 3. Consistent surfaces

- **Reuse the app's standard components and look.** A new surface does not invent borders, accents or different cards: the mockup gives structure, the style is the existing one.
- **Toolbars with identical metrics on every page** (height, border, padding).
- **Empty states show the real empty slots** (e.g. two places to fill), not a generic message. Dashed outlines only for the empty state, at the same height as the filled one.
- **Do not add a CTA block if an actions area already exists**: integrate there (a slot), not in a separate section that duplicates it.
- **A label is shown only if it adds information** not already visible in the row or title.
- **A technical number never stands alone**: pair it with the unit the reader actually uses ("+13 min", not "residual +3.19"). Technical data in the UI is translated into plain language (speaking labels plus a short explanation), never acronyms or specialist-software lists.
- **Explicit links stay explicit links**: do not replace them with "the whole card is clickable".
- **Readability is tuned with size and line height**, not by widening components. Items in the same group share the same typographic hierarchy.
- **Never two elements with the same name** in different places of the same page: if two similar things exist, give them distinct titles.
- **Always give visible feedback on rejected input.** A dropped file of the wrong type that silently disappears looks like a bug: name the rejected items and the reason.
- **Overlays are opaque.** Tooltips, modals, dropdowns, popovers get a solid background; translucency makes them illegible. Shadows may use alpha.
- **Accent and brand colors are for UI identity, not to encode data.** Data visualizations get neutral or context-coherent scales.

## 4. Changing what exists

- **A redesign does not subtract.** Before replacing a surface, inventory what it offered (filters, legends, toggles, counts, empty-state messages, visual marks), item by item; every item that does not carry over is asked about.
- **"Moving" a control often means duplicating it**: ask whether it must stay in its original place too. Never remove visible UI without consent.
- **When hiding content, check the channels that package it elsewhere** (share, export, PDF, previews, textual cross-references): they are the same data.
- **A restyle declares which channels are in and which are out.** PDFs, share cards and emails do not read the app's tokens: they carry their own fonts and colors and change only if the round says so.
- **Removing a feature leaves nothing behind**: dead code, orphan i18n keys, unused CSS, stale docs. Dynamic keys need care (`engineering-lessons.md`, Debugging method).
- **No fine typographic or aesthetic retouches on your own initiative**: a "could be improved" is not a mandate. Wait for specific directions.
- **Visual direction comes from the brand and the project's typographic guidelines**, never inferred from the content domain or from commits.

## 5. Mockups and visual decisions

- **Rendering decisions close on mockups with real data**, not on options in prose. If a choice depends on how it renders, it is provisional until seen.
- **The mockup is structure, not style.** It uses the real components and the existing look.
- **An HTML draft is a specification of values**, read in its source (sizes, spacing, copy), not markup to paste into the app.
- **A comparison mockup = one decision per screen**: variants side by side and labelled, one person/dataset, texts compressed to one line with expansion. Never a dump of everything in sequence.
- **Before an A/B comparison, check that B's distinctive trait really exists.** A comparison where only the container changes is empty.
- **The final judgment is on the real app**: seeing the feature live can overturn a decision taken on a mockup. Sign-offs on mockups are not eternal.
- **The agent looks at the mockup before delivering it** (headless screenshot) and compares it with the decisions taken.

## 6. Flows and states

- **Login does not discard the deep link**: someone opening a link to a protected page stays on that page after login.
- **Irreversible actions with economic consequences** (deleting something purchased) get a very visible inline confirmation.
- **Buttons tied to a payment are fail-closed**: blocked until the entitlement is confirmed.
- **When a view switches entity**, the previous entity's data is cleared immediately, never shown for an instant under the new header.
- **Personal content shared outside the app always carries attribution** (name or initials): without it, viewers may think it is about themselves.
- **Global appearance preferences are shared across instances**: a toggle in the header and one in the account page always show the same value.
- **A control that hands work to the browser must confirm the tap itself.** A download promise resolves the moment the browser takes over; a spinner bound to it confirms nothing and invites double taps.

## 7. Content and gating

- **What the system computes can be public; curated text can sit behind the gate.** Data with no rendering of its own is not shipped to the client.
- **Gating is server-side.** Paid content never enters the client bundle, otherwise the paywall can be bypassed.
- **Prices: the payment provider is the source of truth**, read via API, never hardcoded. Text fallbacks are kept aligned.
- **No new content layers until the existing ones are polished.** Careful visual finish counts as much as the feature.
