# Writing rules

> Rules for every text a person reads: product copy, marketing pages, docs, articles, emails, notifications, UI messages, release notes, and the agent's own messages. The equivalent of `coding-standards.md` for words. Valid in every language. Whoever writes text (human or agent) reads ALL of it, no skipped sections.

**Main test:** read it out loud. If you would not say it to a friend on the phone, rewrite it.

Brand rules from `AGENTS.md` still apply (UI language, brand casing, forbidden words).

## 1. Banned constructions

- **Em dash: never.** En dash neither, unless the owner asks for it. Use a comma, a colon, parentheses or a full stop.
- **Contrast construct** "not X, but Y" / "it's X, not Y" / "more X than Y". Say the positive thing, or use "without".
- **The positive is written as a positive**, never as the negation of a negative: "you won't get angry" leaves anger in the reader's mind.
- **No opening by denial**: do not introduce a concept by negating another.
- **No conversation residue.** A text describes the final state, never how it was reached. Test every sentence: would it be there if someone who knows only the final state wrote the text from scratch? Two cases:
  - *Echo of a correction*: told that the product does X and not Y, write "it does X". "It does X but not Y" leaves Y in the reader's mind as a lack.
  - *Self-denunciation*: limits, defects and caveats of the work go to the owner in chat, all of them. Test for a public text: does the sentence help the reader use the thing, or does it cover the writer? A reader who without it would make a costly mistake (a system requirement) needs it, and the owner decides those; everything else goes.
- **No slogan cadence**: two short mirrored beats read as an ad before the meaning. No mirrored sentences ("You see X. They see Y."), no chiasmus, no rhythmic triplets built for sound.
- **No "no X, no Y" pairs** and no "and nothing else" closers.
- **No empty aphorisms**: the "deep" sentence that, reread, says nothing operational.
- **No inventory sentences**: one subject with three objects and three topics is a list in disguise. Split it or make a real list.
- **No tails after the comma.** A sentence says one thing. Do not stick a piece on its end after a comma ("…, free", "…, curves included", "…, also from other folders", "…, to rebuild the sound"). Test: drop what follows the last comma; if the sentence still stands on its own, that piece is a tail. The fix depends on its weight:
  - *It carries weight*: it becomes a sentence of its own. "Volume, pan and sends, with their automation, curves included." becomes "Volume, pan and sends. Their automation comes across with its curves."
  - *It can be said without words*: it goes into an icon or the context. "Download for Mac, free" becomes [Apple icon] "Free download".
  - *It is not needed*: it goes.

  Buttons and labels have no exception: a CTA says one thing.
- **No strings of verbless fragments.** A label is fine as a heading; in running text it needs a subject and a verb.
- **No abstract subjects**: the subject is a person, the product or a concrete thing, never an abstraction ("the need", "the workflow", "the drive").
- **No repeated formulas**: never the same opener or pattern in nearby passages; never turn a scheme into a mechanical template.
- **No empty closers.**
- **No scaffolding**: "it's worth noting", "this is about", "what this means is". Say the thing.
- **No validating openers**: "great question", "you're absolutely right", "that's an interesting point". Start with the substance.
- **No hooks at the end**: "hope this helps", "let me know", "want me to go deeper?", "if you like we can". One useful question, asked plainly, or nothing.
- **No essay openers and closers**: "in today's world", "in an increasingly...", "in conclusion", "all things considered".
- **No sentence opening on a gerund** ("Looking at the data, it emerges that"): subject and verb first.
- **Logical connectives at the head of sentences** ("moreover", "therefore", "consequently", "furthermore"): the first one passes, from the second on they weigh.

## 2. Words and images

- Use simple, modern words without embellishment: the reader is busy.
- Suspect words: "seamless", "leverage", "empower", "unlock", "elevate", "ultimate", "advanced", "robust", "cutting-edge", "game-changer", "effortless", "powerful". If a sentence needs one to sound good, it has nothing to say. The owner decides the brand vocabulary: never flag a word on the strength of this list alone.
- No out-of-register fancy words, no worn or invented idioms, no calques from another language.
- No plural abstract images ("two prides colliding"), no empty poetic images, no accounting or mechanical metaphors for feelings.
- **A concrete detail takes the place of the abstract word**: same length, more substance. Concrete means a gesture or an object.
- **Precision over caution**: a precise detail from the source stays precise; diluting it into a generic sentence produces empty words.

## 3. Tone

- No condescension or paternalism: do not tell readers how they feel or what they usually get wrong.
- No exclamation marks, filler jokes, rhetorical questions ("Tired of X?"), pet names.
- **No outcomes presented as done** ("you'll never lose a client again", "you will solve"). Indicative and possible: "you can", "you see", "it gets easier".
- **No presumptions**: if a sentence could be false for the reader (a past, a context, a problem they may not have), rewrite it as a possibility.
- **No repeated imperative tasks**: a text that assigns "do this" every day becomes a list of duties.
- **Neutral gender** toward the reader whenever the language allows it; "they" when a pronoun is needed. Never assume anyone's gender.

## 4. Sentences

- Complete, flowing sentences, never telegraphic labels.
- One idea per sentence; every sentence has a verb and stands on its own.
- Zero ambiguity: a sentence with two readings is rewritten or cut. The cryptic is made explicit or cut.
- Zero unexplained jargon, zero obscure cross-references, zero mute referents ("that feature" without saying which). On marketing pages a technical term gets a plain half-sentence the first time; in docs and inside the app it can stand alone.
- Make causal links explicit.
- At least one sentence in four says something non-obvious.
- **Vary the rhythm.** A paragraph where every sentence has the same length is dead even without a banned word: break it, put in a three-word sentence.
- **No compulsive symmetry**: consecutive paragraphs that open with the same structure, every idea closed with the same cadence, lists that always have three items. Real prose is uneven.
- Short and to the point: the reference reader has little attention to spare.
- **Every text is self-contained**: whoever reads it today has not read yesterday's. Never open with a reference to another text or to an event not present.

## 5. Product copy

- **Two registers, kept apart**: text that speaks to the person addresses them directly ("you"); text that describes a page or feature is impersonal ("the file", not "your file", if the page can show other people's content).
- **No redundant possessives** before what obviously belongs to the user.
- **No copy that narrates the interface** ("click the button below"): the interface is visible.
- **No defensive copy after a fix.** Test: "does this sentence serve someone who never saw the previous version?" If not, cut it.
- **No meta or orienting copy**: do not say what the text "is not", do not distinguish it from other content, do not name concepts only by contrast. Go straight into the subject.
- **Plain titles**, not jargon, not abstract concepts.
- **Do not over-cite details**: a detail enters only if it serves, no refrains.
- **Lengths are governed by the source files**, never by runtime truncation.
- **Internal code words** (table names, model names) never leak into user-facing text; use the UI vocabulary from `CONTEXT.md`.
- **Low-commitment CTAs** ("Try it free") work better than those asking a formal act ("Sign up").
- **Emails and notifications**: the subject says what happened; the body adds only what the person needs to act.
- **Manuals and product tours**: factual, "go here to do X", no marketing claims.
- **No intro that repeats the heading**, and no "click here": link text makes sense on its own.
- **Error messages say what happened, why, and how to fix it**, without blaming the person and without jokes. "Delete" when it is permanent, "Remove" when it can be undone; say the count ("Delete 5 items").
- **Say dependencies out loud**: a control that works only under a condition says so ("Works only when sync is on").
- **Buttons say what will happen**: verb and object ("Save changes", "Delete project"), not "OK" or "Yes".
- **Tooltips and the manual come from one source**, so they never disagree.
- **Copy tells of generated text** (on top of sections 1 and 2): "X theater" and "actually X" phrases, and whimsical loading messages ("Herding pixels"). Name the specific thing instead.

## 6. Marketing pages

- **The headline names the problem.** A visitor from a search or a video must understand in one line what this fixes. A brand headline is allowed on the home; the subtitle then does the headline's job.
- **Outcomes before features.** A feature enters the copy attached to what it changes for the person. The spec list can follow, it never leads.
- **Proof next to the primary button.** A real number, a named quote, or a risk-reducing fact ("no card needed", "cancel anytime") within sight of the call to action, not only at the bottom. Anonymous quotes are not proof. A small true number beats a big invented sentence.
- **The existing approved copy is the reference.** A rewrite fixes a specific finding and leaves the rest in that register. These rules stop drafts from drifting into ad copy; they are not a license to restyle the site.
- **Rewrite weak paragraphs, do not reorder.** Moving the strong paragraph first fixes nothing.
- **Repeated teasers on one page each say a different thing** in a different sentence shape.
- **Comparison pages**: describe what each product is built for, never "better" or "worse"; a missing capability is "Roadmap", never a gap; no competitor prices (they change).

## 7. Languages and i18n

- **A release leaves no language behind**: languages ship together.
- **Each language has its own tells.** In Italian, for example: calques from English ("una testimonianza di", "navigare la complessità", "sbloccare il potenziale", "immergiamoci"), inflated words ("cruciale", "imprescindibile", "panorama", "plasmare", "connubio", "all'avanguardia"), empty modifiers ("davvero", "sostanzialmente", "una vera e propria"). A project working in a language keeps its own list here.
- **The second language is a real language**: written after the first is closed and approved, as an ADAPTED translation. Idioms, openers and constructions are rendered by function with the equivalent, never literally.
- **i18n keys are for interface labels.** Content (interpretive texts, articles, generated sentences) lives in its own content system, not in the UI translation file.
- Identical text in several files = a shared key; text that differs even slightly = separate keys. Untranslated words (plan names, trademarks) stay literal, not keys.
- A sentence with an interpolated value in the middle: a key with a library-managed placeholder, never concatenations that break word order in other languages.
- Locale codes for dates and numbers are not user text: a dedicated helper, not keys.

## 8. Facts

- Where facts come from: `collaboration.md`, section 2.
- Before publishing, one pass with the only question "which sentence here could be false?".

## 9. LLM-generated text

- Every claim traces back to the provided material. If the material does not cover something, it is not invented.
- Distilling means rewriting in the product's voice, never tracing the source.
- Never reverse the meaning of the source (turning an unfavorable aspect into a "growth opportunity").
- **Adversarial check**: a second pass looks for claims the material does not support, wrong attributions and reversed meanings, then a human spot check.
- **Mechanical check against invention**: a script lists every number and proper name in the generated text that does not appear in the sources; each one is explained or removed.
- **Primary sources beat secondary ones.** Say which one a claim rests on. Names garbled by a transcription stay as written, with the likely reading in brackets.
- **Full samples, never cited**: an approved sample text is pasted verbatim in the prompt or issue as the tone reference. An agent told to "remember the approved samples" rebuilds them by ear.

## 10. Process

- Before writing new public copy, agree the rules with the owner (tone, length, outcome vs feature, what counts as proof), then draft against them.
- Reviews: one finding per turn, with where it is, which rule it breaks and the proposed fix. Wait for the decision before the next one.
- When asked to filter an external rule set, filter: keep what applies, merge duplicates, list what was dropped and why. Never translate it wholesale.
- **When a project adapts these rules, it keeps a "Dropped on purpose" section** listing each rule it removed and why, so nobody adds it back by reflex.
- **Rejected examples come from the project's own drafts**: a real sentence that broke a rule teaches more than an invented one.
- **Optional, decided at kickoff: no third-party product names** in the repo (code, docs, commits). Neutral aliases in the repo, the mapping kept outside it.
