# Engineering lessons

> Technical gotchas already paid for once, each with a bug or a rollback. Part 1 applies to any project. Part 2 is grouped by technology: read a section only if the project uses it. Add new lessons here when they are general; project-specific ones go in the project's own notes.

# Part 1: general

## Debugging method

- **Root cause, never band-aid.** Before "fixing" a wrong output, find why the wrong state exists. Example: a gate showed for users who already had a username; patching the check was a band-aid, the real cause was the UI reading a stale token instead of the live `/me`.
- **Check what the code already proves before blaming infrastructure.** Read the code path before asking for production credentials.
- **Search the project's bug notes before fixing a bug**, and record the new one (message, cause, fix) after.
- **"It broke locally and I changed nothing": check who else holds the port, on both IP stacks.** On macOS `localhost` resolves to IPv6 `::1` first: two processes on `[::1]:X` and `*:X` can coexist and answer differently. Symptom: `curl localhost` and `curl 127.0.0.1` differ. Point proxies at `127.0.0.1` explicitly. Orphan processes survive Ctrl+C: `lsof -i :<port> -sTCP:LISTEN` and check the PID's age.
- **"Only on iPhone" is not a data point about the phone: every iOS browser is WebKit.** The discriminating test is desktop Safari.
- **A production "network error" on upload is not automatically a size limit.** Read the real server config and the proxy error log first.
- **Before disabling anything user-facing, verify the live state of what it gates.** A plan saying "not live yet" is a claim, not a fact.
- **Case-only differences in import paths work on macOS and break the Linux build.** Keep one canonical filename; lint does not catch it.
- **Generated files are never edited by hand**: fix the source and regenerate. If the generator is out of sync with the committed format (huge churn for a typo), reconcile the generator first.
- **Dynamic keys (i18n, config) built at runtime are not found by a literal grep**: never remove "unused" keys on grep alone, and never force dynamic keys with a cast; use explicit typed maps.
- **Tools blocked by the agent environment** (security classifier, permission rules) stay blocked: do not retry variants, ask for an interactive session or explicit credentials.
- **Edit files with the editor tool, not `sed` or a scripted string replace.** A replace that does not match is a silent no-op; the editor tool errors. Note that it may trim a trailing space from the replacement: end on a letter.
- **`check | tail && git commit` commits a red gate**: `&&` sees the exit code of `tail`. Run the gate unpiped, or capture its output to a file and test `$?`.
- **Format once, before the gate, not after every edit**: the formatter rewrites the text your next edit is trying to match.
- **`tsc -b` can report success while skipping files it considers up to date.** If the result looks too clean after adding files, rerun with `--force`.
- **A build-time substitution is checked in the built bundle** (grep it): an env read that typechecks and works in dev can be silently `undefined` in the shipped app.
- **A child process inherits the env its parent loaded.** A script that loads `.env` and spawns the test runner hands it `NODE_ENV=development`: the suite then ran against the dev database.
- **Never trust the response of an update call**: read the record back.
- **Slow commands run in the background; long jobs** run under `nohup` and write a final `DONE` or `ERROR` line to their log, so a check can tell finished from dead.

## Data and state

- **`fetch` resolves on HTTP 500.** Always check `res.ok` and reject, or failures vanish silently.
- **Never clear a client-side accumulator before the flush request succeeds.** On failure, fold the unsent data back in.
- **Timestamp cursors with one-second resolution drop rows written in the same second.** When the table has a monotonic id, use the id as cursor.
- **In-memory lifecycle state needs two things**: a boot-time repair that closes rows a crash left open (idempotent), and an awaited shutdown that drains writes fired from event handlers before the DB closes.
- **Serialize per-key read-modify-write with one shared keyed-lock utility**, never a hand-rolled map of promise chains per feature.
- **Grant or reward logic is state-derived** (due = f(count) compared with ledger rows) and idempotent, never a one-shot trigger on an exact count.
- **Webhooks that trigger side effects (emails, grants) are idempotent.** A propagated error makes the sender retry (double emails): use idempotency keys on the provider.
- **Free-text fields are not reused for structured meaning**: a free "name" field often is not a legal name. If structured data is needed, add new nullable columns.
- **Generated assets and user uploads are told apart in the data** (e.g. an `is_auto` flag): a regeneration script run with `--all` otherwise overwrites what users uploaded.
- **Content written by API that the rich-text editor cannot represent is lost at the first manual edit.** Write only what the editor's schema supports.
- **Shareable public URLs are permanent.** Rotating a link to revoke old copies makes the owner's own link unquotable. Revoke with a separate mechanism.
- **Hard delete with self-referencing foreign keys (no ON DELETE)**: delete dependents first, recursively, in every hard-delete path; bulk trash/restore includes the dependents too.
- **User preferences**: in the auth account metadata only what the server needs or must live in the token and changes rarely (language); everything else (theme, frequent UI prefs) in a dedicated table. Writing to auth metadata refreshes the session and fires auth events on every change.
- **Client-side cached content** (localStorage, stale-while-revalidate): every deploy that changes it bumps the cache version.
- **Streaming many remote objects into an archive: one stream at a time**, awaiting its drain before the next. Every piped stream needs an error handler.
- **Polling goes through one shared hook** that pauses in hidden tabs and refreshes on return. A live view that must catch up refetches unconditionally on every tick and on `visibilitychange`.

## Billing and entitlements

- **A plan gate is not a limit.** Do not gate a feature by letting a numeric limit fall to zero: a downgraded owner's visitors then read "busy, try later" instead of "unavailable". Check the entitlement explicitly and return a distinct code on every read path.
- **Flags that survive a downgrade by design are masked at read time** by the live plan, in both the API payload and the enforcement.
- **Webhooks are the source of truth for billing.** Keep the handler offline (no API calls) so tests can drive synthetic events; mount the raw-body parser for signature verification before the global JSON parser; persist the customer id at checkout creation so every later event maps regardless of order.

## Dates, numbers, files

- **Never `new Date('YYYY-MM-DD')`** for date-only values: it parses at midnight UTC and in negative time zones the day slips back. Build with `new Date(y, m - 1, d)`. Full ISO timestamps are fine.
- **Decimal weights leave floating-point noise** (24 * 0.8 = 19.200000000000003). Round on output.
- **Downloaded filenames: transliterate accents** to plain ASCII; the accented title lives in metadata and UI.
- **Large static data as a code module, not JSON**, when the compiler does not copy JSON to the output. Exclude huge generated files from lint (they exhaust the parser's memory in CI).

## Tests

- **Never mock the function under test as identity**: it hides exactly the logic to verify. Mock only heavy parts, with targeted overrides.
- **Modules that create clients at import time**: set env and mocks BEFORE the dynamic import (reset modules, mock, then `await import`). Otherwise the client stays null (500s in tests) or, worse, talks to the real DB.
- **Fake DBs in tests stay aligned with the tables the handlers read**: an undeclared table yields `undefined` and a 500 with no reason.
- **Tests depending on the real current day are fragile**: use synthetic fixtures.
- **Golden test plus equivalence test** as a safety net before an optimization: snapshot the slow path, prove the fast one produces byte-identical output.
- **Expensive config (e.g. password hashing cost) comes from one constant**, lowered in tests.
- **Tuning weights on few real cases**: a signal that never fires cannot be tuned; it stays at zero weight, documented, until data arrives. Evaluate interactions between weights, not one at a time; validate an offline replica by reproducing the current score exactly, then prefer the minimal change.
- **Tests that wipe data are locked to the test database three times** (`quality-gate.md`, section 5). Hundreds of deadlocked or failing tests at once mean "wrong database" until proven otherwise.
- **Never read a member off a dynamic import** (`(await import('pkg')).X`): dead-code tools then count every export of that package as used.
- **A runner that matches no test files may exit 0.** "0 files" is a broken script, not an empty suite: pass explicit globs.
- **A race test through an in-process harness may never race.** Drive the service directly with many concurrent calls, warm the connection pool first, and remove the guard to see the test fail.
- **UI tests type key by key.** Filling a field in one event never passes through a half-typed or emptied value, where input bugs live. Assert on visible text lines, not on substrings of `textContent` (it runs separate cells together).
- **UI tests never sleep a fixed time**: wait for a condition, and on timeout fail with the last value read.
- **Playwright and relative fetches**: a page loaded from a file has no origin; serve it, or route a fake origin.

## Frontend behavior

- **One JSX tree for responsive layouts.** Never two trees behind an `isMobile` hook; use CSS grid/flex and media queries.
- **Global preference hooks are a shared store** (module variable plus listeners), never local component state: multiple mounted instances drift apart.
- **Backdrop dismissal is mousedown-aware.** Selecting text in a modal input and releasing outside fires a click on the backdrop: close only when the press started on the backdrop.
- **Overlays escape themed scopes.** A component inside a scope that redefines color variables inherits them; overlays there use tokens the scope does not reassign.
- **Position a fixed element relative to a changing area** (sidebar, drawer) by measuring the real edge at runtime, not from assumed widths.
- **Do not reach for a portal to escape `overflow: hidden`.** Flipping the same element to `position: fixed` with all insets `auto` keeps it at its static position and escapes ancestor clipping (unless an ancestor has transform/filter/contain).
- **An absolutely positioned element with no positioned ancestor escapes an `overflow: auto` box** and widens the page. Give scroll boxes `position: relative`.
- **`table-layout: auto` lets one long `nowrap` cell starve every other column.** Use `table-layout: fixed` with explicit widths.
- **An inline style always beats classes**: an inline `display: flex` cancels a responsive hide class.
- **Children margins collapse with stack-spacing utilities**: space with padding on a wrapper.
- **Classes that redefine a variable for a variant (contrast, theme) are redefined in the dark combination too**, or the light value leaks through.
- **Never nest an interactive control inside another interactive element**: use a presentational variant and `aria-pressed` on the outer button.
- **`await` inside a non-async callback fails the build.** Await into a const first, then call the setter.
- **Anything that needs a user gesture** (audio context, `play()`, share) runs before the first `await` in the handler.
- **Unicode symbols the OS may render as color emoji**: force text presentation (variation selector U+FE0E, once, or a dedicated class).
- **Future features can reserve space** with a placeholder hidden by a class; before deleting a "dead" hiding rule, grep the class in the markup.
- **When deleting a range of CSS rules**, check everything inside the range and afterwards verify every class the component uses still has a rule.
- **Build-time constants injected by the bundler** are declared as lint globals.
- **Animations**: respect `prefers-reduced-motion`; no mount animation unless wanted; clean up tweens. Prefer a static result plus one moving marker over animating a data curve. Keep long tweens in a ref and kill them only on unmount or new data, never in an effect cleanup with identity-unstable deps.

- **A textarea submits line breaks as `\r\n`.** Normalize before comparing or counting.
- **`[hidden]` loses to any CSS `display` rule** on the same element: add `[hidden] { display: none !important; }` to the base styles, or toggle a class.
- **An async `onsubmit` handler must call `preventDefault()` before its first `await`**, or the browser submits the form natively.
- **An SVG presentation attribute does not read CSS variables** (`fill="var(--x)"` fails): set it in CSS or in `style`.
- **The same SVG with a gradient rendered twice needs unique ids** (`useId()` or equivalent): duplicate ids make every copy point to the first one's gradient.

## Assets, media, email

- **Icons and social preview images are flattened onto a solid ground.** iOS and link scrapers paint transparency white.
- **Never transcode user media unless the product explicitly allows it.** Optimize how bytes move (stream to storage, chunked, resumable), never what the bytes are.
- **User-uploaded non-media files are served as forced downloads** (`Content-Disposition: attachment` plus `nosniff`).
- **Protected media through short-lived, resource-scoped passes**, not session tokens, so raw URLs cannot be shared.
- **Object storage buckets need a CORS rule** for every origin that fetches in CORS mode; a new bucket or origin without it breaks silently.
- **HTML email**: inline styles are correct there (clients ignore `<style>`, classes, CSS variables, modern color spaces); the anti-inline rule applies to app code, not email strings. No inline `<svg>` (Gmail does not render it): logo as hosted PNG. Brand colors converted to hex by computation, never by eye.
- **The sender avatar in the inbox is not the logo in the body**: it needs BIMI (enforced DMARC, SVG profile, DNS record; a VMC/CMC certificate for a guaranteed checkmark on Gmail).

## Security basics

- Parameterized SQL everywhere, no string interpolation.
- Sanitize user-supplied HTML before persisting it.
- Validate at the boundaries (input, API, DB, external services); trust data inside the core.
- Rate-limit public write endpoints per IP.
- Session or token state that gates UI is reconciled from a live `/me`, never from the token alone (it goes stale).
- **A server client with elevated privileges bypasses row-level security**: in server endpoints, enforce ownership in the query (`user_id = <current user>` besides the resource id), or a user reads or writes others' data by passing an id.
- **Every server-side WebSocket needs an `error` listener and a `maxPayload`**, or a malformed frame kills a single-process backend.
- Email sign-up: canonicalize addresses (Gmail dots and plus tags) for uniqueness, reject disposable domains, require verification.
- **CSP**: `img-src 'self' data:` does not cover `blob:`. Dev often has no CSP, so the bug exists only in production. Whenever code creates object URLs, check the CSP.

## SPA, SEO, CDN

- **An SPA served with an `index.html` fallback applies that file's tags to ALL routes**: a canonical hardcoded to the home deindexes every other page. SEO tags are rewritten per route at build (prerender).
- **The sitemap is generated, never hand-written**: it drifts at the first route rename.
- **A CDN caches the fallback**: requesting a static URL BEFORE the deploy caches `index.html` at the edge for hours. After the deploy, purge; verify with a cache buster.
- **Search Console lags by weeks**: check the real state with the URL inspection API before worrying.
- **To keep a page out of search results, use `noindex`, not `Disallow`**: a page blocked by robots.txt cannot be crawled, so its `noindex` is never seen and the URL can still be listed.

## LLMs and external services

- **Pin model versions; never a `-latest` alias.** An alias that moved broke a pipeline for two weeks.
- **Facts an LLM generates (quotes, citations, figures) come only from a verified list** passed in the prompt: free-form citations were invented in every case checked.
- **Free quotas end silently**: a search or AI API that runs out of credits often returns empty results, not an error. Alert on empty results.
- **Scraping search engines from a datacenter IP fails at random**: use an API with a key.

## Servers and shell

- **`pgrep -f <pattern>` also matches the shell running it.** Use a pattern that cannot match itself, or `pgrep -x`.
- **Running Python inline over ssh breaks on quoting**: write the script to a file, copy it with `scp`, run it.
- **zsh expands globs before the command runs**: quote patterns passed to `find`, `scp` or `rsync`.
- **An ssh alias whose remote config runs `cd` breaks `scp`.** Keep interactive conveniences out of non-interactive shells.
- **Jobs started by a systemd service die when the service restarts**: launch them with `systemd-run` so they live on their own.
- **Changing a firewall remotely**: schedule an automatic rollback first (`systemd-run --on-active=5min ufw disable`), then cancel it once the new rules are verified.
- **BSD grep (macOS) rejects some patterns GNU grep accepts**: use `-F` for fixed strings such as `style={{`.
- **Kill only listeners**: `lsof -ti :<port> -sTCP:LISTEN`. Without the filter the list includes clients, such as the browser.

# Part 2: by technology

## JS monorepos (pnpm, Turborepo and similar)

- **Consumers read the packages' build output, not their sources.** A new field in a shared type, a new i18n key or export is invisible until the package is built: consumers' typecheck sees the old version and tests fail with "X is not a function". After touching a package, build it before typechecking consumers, and restart dev servers that use it.
- **Throwaway measurement scripts import sources with relative paths**, not the package name, so they measure the code you read and not a stale build.
- **Scripts importing workspace packages run from inside the repo** (a `scripts/` folder in an ESM package), not from an external temp folder where the resolver finds no `node_modules`.
- **Dependency overrides** in recent pnpm live in `pnpm-workspace.yaml`, not `package.json`. After a change: install, audit, then full lint/test/build.
- **`tsc --noEmit` without `noUnusedLocals` does not flag unused imports.** Enable it, or clean up by hand after extractions.

## Node and Vite dev servers

- **Vite `strictPort: true`.** By default Vite silently falls back to the next port and may take the API's: the frontend receives `index.html` instead of JSON. Fixed, declared ports for every dev process.
- **Explicit API prefix**: every fetch uses `${API_URL}/api/...` with `API_URL` from env, default `''`. A relative path works in production (same origin) and breaks locally when web and API run on different ports.
- **Vite reads env and `index.html` only at startup** (SSG plugins included): restart after changing either.
- **Node does not load `.env` by itself** (nor do watchers): use `--env-file-if-exists=.env` in the dev script.
- **No log modes that buffer output until the task ends**: dev servers never end, URLs never appear.
- **Google Identity Services validates the page ORIGIN**: every new dev port must be added to the OAuth client's authorized JavaScript origins. Not fixable from code.

## React

- **CSS Modules `composes:` of a local class** works only if that class is defined above in the same file.
- **With GSAP**: prefer `fromTo` over `from`, avoid `once: true` on batch-created ScrollTriggers. To morph parametric shapes without plugins, animate one scalar parameter and recompute the path.
- **React synthetic events bubble through portals** to the React parent, even though the DOM parent is elsewhere. A page-level drop zone checks `event.currentTarget.contains(event.target)` before acting.
- **An undefined component in JSX only fails at render time**: a tab stayed blank for days. Lint with `no-undef` and `react/jsx-no-undef` (`docs/tooling/eslint.config.mjs`).

## Tailwind v4

- **Only theme variables used by some utility are emitted at runtime**: a `var(--token)` never referenced by a utility does not exist and the declaration becomes invalid silently. Tokens needed outside utilities go in `:root`, not in `@theme`.
- **User-scalable text via root font size**: if users can enlarge text, rem is used only for font-size, line-height and letter-spacing; spacing and boxes in px, otherwise the whole layout scales. Pin `--spacing` in px. Guard with Stylelint (`docs/tooling/stylelint-rem-typography.json`).
- **`zoom` to "freeze" a subtree does not work** with rem layouts: current Chrome alters rem computation too.

## Color (oklch)

- **`color-mix(in oklch, ...)` interpolates hue even with near-zero chroma.** In achromatic tokens write the hue as `none`, not `0` (which is red).

## Supabase / PostgREST

- **Service-role client bypasses RLS**: enforce ownership in every server query (see Security basics).
- **Nested join queries (embeds) are not validated by the type checker**: verify them in the app with real data.
- **New tables in `public` get no Data API access by default** (since 30 October 2026). Every migration that creates a table grants access in the same file: `authenticated` and `service_role` for CRUD, `anon` only `select` and only if the table is public. Without it: "permission denied".

## SQLite

- **WAL mode**: backups include the `-wal` and `-shm` sidecars, or checkpoint first (`PRAGMA wal_checkpoint(TRUNCATE)`).
- **No `ALTER COLUMN`**: table rebuilds must include every column added later.

## Nginx

- **`try_files` for the SPA fallback means the backend never sees those routes.** Routes whose HTML the backend must modify (OG tags, injection) need their own `proxy_pass` block.
- **Trailing slash**: if the prerender writes `<path>/index.html`, `$uri/` triggers a 301 to `<path>/`. Serve the file without redirect (`try_files $uri $uri/index.html /index.html`) and keep sitemap and canonical URLs consistent.
- **Conditional headers on SPA routes**: `map` on `$request_uri`, not `$uri` (which `try_files` rewrites).
- **The first request after `nginx -s reload` may still be served by an old worker** with the old config. Wait a second before verifying.
- **Config files in the repo are not applied by a sync-and-restart deploy**: check how they reach the server (e.g. copy plus manual reload).

## PM2

- **Reloading env needs `pm2 delete <app> && pm2 start <config> && pm2 save`**: `restart` keeps the old env.
- **Never `pm2 update` over a non-interactive ssh**: it killed the daemon and every app with it.
- **After any restart: `pm2 list`, then `curl`** the app. A green restart is not a running app.

## Puppeteer and PDF

- **Wait for `document.fonts.ready`** before generating the PDF, or it silently falls back to system fonts. Better: embedded fonts (woff2 base64), zero network at runtime.
- **Full-page background**: `html { background }` plus `@page { margin }` and zero margins in `page.pdf()`.
- **Recent versions**: `headless: 'new'` is no longer valid (use `true`); `element.screenshot()` on an `<svg>` fails, use `page.screenshot({ clip })`.
- **Generated file cache**: if new data changes the PDF without going through the recomputation that updates its timestamp, invalidate the file explicitly.

## Web Share API

- **On desktop Chrome `canShare({files})` says true but `navigator.share()` may never resolve or reject.** Native sheet only on coarse pointers; on desktop, download. No silent catches: `AbortError` silent, anything else shown to the user.
