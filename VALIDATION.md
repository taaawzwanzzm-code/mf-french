# Mafrench validation report — current Stage 461 (Build 461); history below from Stage 36

Live (primary): https://mafrench-online.pages.dev/

Current numbers (Build 513): Pré-A1 10 units/30 lessons · A1–C1 60 units (C2 material outside levels only) · 10,941 unique entries by base form (C1 deep vocab 3,551, C2 2,108) · library 480 texts · conversation 84 situations/336 turns · French Café 534 videos incl. 103 long podcasts + 179 Arabic-mode / 14 English-mode course lessons · curricula 62 units/12 grades · grammar 119 rules · conjugation 61 verbs × 11 tenses = 3,840 forms · ~2,600 files (Cloudflare cap 20,000). Female Piper siwis voice for all site audio (synthetic, not human). Removed and not present: SRS/smart review, games, personal tutor, dictionary/search, graduates. App Check registered with reCAPTCHA Fraud Defense; Authentication enforcement ON (verified 13/13, 2027-01-02), Firestore monitoring only until old-client unverified requests leave the window — do not enforce Firestore blindly. Firestore rate limits in rules (progress 1/5s, public 1/2s, verify 1/60s). Stage 458: header login button/avatar re-renders on every route change even when auth.js loads after DOMContentLoaded (lazy load), so sign-out on the profile page no longer leaves the login button hidden on home until refresh; sign-out applies immediately on resolve. Pronunciation guided training (Stage 460) covers all unit sentences per level — Pré-A1 231, A1 1,561, A2 1,693, B1 1,795, B2 2,649, C1 4,628, C2 3,149 (was A1 115, A2–C2 120 dialogue lines only, no Pré-A1) — dialogue, phrases, every vocabulary example, grammar examples and every reading sentence, deduped, all with recorded female Piper siwis audio (1,448 reading/Pré-A1 clips generated Stage 460). Pronunciation controls are Listen + Slow only (no Fast). Audio map loads the level shard first; slow sprite playback uses local blob bytes with preservesPitch. Install prompt (Stage 457): phone/tablet/iPhone/iPad once per fresh entry until installed, stays at top until dismissed, no repeat while browsing or after dismiss in same visit, returns next entry; Windows/Mac/laptop once only; never after install; no install-success toast. Stage 461 pronunciation/tool accuracy: dropped unstressed function words (à/de/le/un/et/pronouns) cost a tenth of a word instead of a full word when the rest was spoken (à l'école heard école was 67%); contraction heard expanded (au→à le, du→de le and reverse), liaison split across tokens (lé zami, nou zécoutons), proper-name recognizer spelling (Paris heard pari), same-sound verb persons (viens/vient, prends/prend, fais/fait), fillers/repeats cheap, best alternative combination across recognition segments, weak-confidence recognition asks for a calm retry with no grade shown. Number cap no longer fires on cette/sans/vin homophones (was capping correct sentences at 55%); it fires only on a different number. Fully reversed sentences capped at 60. Tests: 83/83 hand good cases ≥90; core sentences all levels exact 1,844/1,844 ≥95, dropped-function-word ≥90 in 1,587/1,587, ne-drop ≥90 35/35, negation-drop ≤45 65/65, number-change ≤60 167/167, reversed <70 in 1,705/1,780 (rest short Pré-A1 with correct sub-phrases, none ≥90). Conversation: model 216/216, reversed rejected 211/211, wrong options rejected 432/432, stuffing 216/216, natural variants 862/864. Conjugation: 1,887/1,887 forms self-accepted, missing accent 328/328, extra accent rejected 683/683, wrong person rejected 1,887/1,887; distractor lengths now bracket the correct form (correct-is-longest fell from 35–39% to 5–21% per level). Free-tool research: Pronunciada (Apache-2.0, French, browser WASM) needs ~13 MB wasm + 31 MB model + 4–14 MB language file and precomputed phoneme targets per sentence — too heavy for learners' phones/data, not integrated; OpenPronounce French is experimental and server/1.2 GB models; Whisper-in-browser is 44–75 MB+ and transcription-only. No free tool fits a static site without hurting speed/data, so matching was improved instead. Section exams audited in browser (36 exams, 725 questions): no duplicate options in sampled exams, answer positions 174/192/180/179, first-option guessing scored 7–40%. Honest limit: recognizer/mic/browser quality still varies per device; no fixed 90–100% device accuracy is promised.

---

## Historical report — Stage 36 (build 37)

## What these tests can and cannot certify

Lighthouse, axe-core and HTML checks certify technical quality
(performance, accessibility, SEO, best practices). CEFR coverage is a
curriculum audit against CECRL can-do descriptors. **None of this is
official accreditation**: only France Éducation International awards
DELF/DALF, and no website test can certify that a learner has reached a
CEFR level. MF is a free learning platform aligned to CECRL, not an
accredited exam centre, and it must never claim otherwise.

## Technical scores (Lighthouse 13.8, mobile simulation, gzip server)

Measured locally with gzip (like GitHub Pages); the sandbox proxy blocks
Google Fonts, which costs the Best Practices console-error point here and
does not occur on the live site.

| Category | Before (build 36) | After (build 37) |
|---|---|---|
| Performance | 90 (64 uncompressed local) | **88–89**, LCP 3.4s → 1.8–2.1s, page weight 586 → 160 KiB |
| Accessibility | 100 | **100** |
| Best Practices | 96 (fonts blocked in sandbox) | 96 (same sandbox cause) |
| SEO | 100 | **100** |

Performance work: full level data (1.37 MB) no longer loads upfront —
`data/meta.js` stubs render home/levels/dashboard instantly and each
level's data loads on demand per route; font CSS is non-render-blocking;
mobile Eiffel hero 62 → 43 KB; idle preload delayed and slowed.

## Accessibility (axe-core, WCAG 2A/AA)

16 routes audited at 390px. Found and fixed: links inside text blocks
distinguished by colour only (levels/dashboard), locked-badge contrast
(dashboard), gold-pill contrast (culture). **Result: 0 violations on all
16 routes**, no sideways overflow anywhere.

## HTML validity

W3C Nu validator was unreachable from this environment (empty response),
so validity was checked locally: tag balance clean, no duplicate IDs
(54 IDs), no unclosed elements in index.html. This is not a substitute
for the official validator.

## CEFR/CECRL coverage matrix (summary)

Per level: 12 units, 720 vocab entries (3,978 unique lemmas site-wide),
216+ dialogue lines, 12 animated dialogue videos, 42 library texts
(83,243 French words measured site-wide; 252 texts total after Stage 73), 16 idioms, 8 slang items,
practice bank, foundation/completion pack, recorded audio everywhere.

- **A1–A2**: strongest alignment; can-do objectives, foundation start
  (alphabet/numbers/greetings), writing volume near DELF minima.
- **B1**: receptive skills solid; writing/speaking production below
  descriptor volume (DELF B1 writing = 160 words).
- **B2–C2**: exposure/grammar course, not attainment evidence — no
  long-form lectures/debates, library texts avg 355–601 words vs
  "demanding longer texts", writing targets far below DALF minima
  (C1 synthesis+essay ≈470w, C2 ≈700w), interaction unassessed.
- Mediation and online interaction (CEFR 2020 Companion Volume) absent.
- Site vocab (4,320 entries) is below cumulative word targets
  (1,000→10,000+); stated honestly on level pages.

## DELF/DALF alignment

Site exam: 26 MCQs (vocab/grammar/listening/reading), timer,
auto-submit, 50% pass + ≥5/25 floor per category, 70% MF progression
gate, anti-exit security lock, then unscored self-checked writing/oral.

Fixed this stage: **instant right/wrong feedback during the exam removed**
— answers are selectable/changeable with no feedback until submit, like a
real exam; writing word targets per level now shown (40/120/160/250/470/700).

Remaining honest gaps vs the real exam: vocab/grammar are not DELF
papers; listening is single sentences with replay/slow (real: documents
heard twice); reading items are gist/topic (real: detail + inference);
writing/speaking are unscored and excluded from pass/fail; C2 uses the
4-category style instead of the real 2×50 integrated papers; answers are
client-side and retakes unlimited. It is a DELF/DALF-style simulation,
not the exam.

## Content/audio counts (measured Stage 36)

72 units · 4,320 vocab entries (1,080 core + 3,240 deep; 3,978 unique
lemmas, 342 recycled duplicates) · 1,292 dialogue lines · 1,014 bespoke
exercises (0 invalid answer indices) · 72 animated videos · audio map
14,870 entries, 0 missing files, 0 files under 1 KB · 16,498 MP3s on disk.

## Verdict

Technically strong (Lighthouse 88–100, axe-clean, fast first paint) and
genuinely complete as a structured A1–B1-leaning course with graded
material labelled to C2. It can teach French from zero toward
professional use **as a learning platform**; it cannot certify CEFR
attainment or replace DELF/DALF, human interaction, or outside practice
at B2–C2.

Stage 36 audio fixes: sounds page 24/24 examples now pre-recorded (was TTS
fallback); truncated B1 unit-5 deep-reading audio regenerated
(100,798 → 263,967 bytes). Authored exercises total 2,828 MCQ + 144 input,
0 validation errors; answer-position skew in source data is neutralized
by render-time option shuffling.

## Stage 52 (build 55) — login + SEO + accessibility + responsive audit

- **Google login**: config present (project `mf-french`, authDomain
  `mf-french.firebaseapp.com`); Firebase 10.12.2 modules reachable.
  Flow tested headlessly with mocked Firebase (no real account):
  desktop popup success, popup-blocked → redirect fallback, iOS UA →
  redirect, unauthorized-domain error toast, redirect return success
  and error, sign-out, user menu, progress merge. Fixed: redirect
  sign-in never completed on return (nothing booted Firebase /
  `getRedirectResult` was never called) — now an `mf.authRedirect`
  flag forces boot on return; display name/photo HTML-escaped;
  progress merge unions done/tests/SRS and keeps max XP/streak so
  neither device loses progress; modal focus trap + focus return.
  Still needs a real-account tap on the live domain to confirm
  `mafrench-online.pages.dev` is in Firebase Authorized domains (the old mf-french.pages.dev domain is historical only).
- **SEO**: 13/13 pages (home + 12 landings) have unique title/
  description/canonical, one H1, OG/Twitter complete, JSON-LD parses
  (WebSite/WebPage/Course+VirtualLocation/FAQPage/Person on home;
  WebPage+BreadcrumbList on landings), sitemap = exactly the 13
  pages, robots allows all + sitemap, internal links resolve, OG
  image really 1600×1064. Fixed: landing CTA contrast, missing
  og:image dimensions/type + twitter:image:alt on landings, 404 now
  `noindex` with absolute home link.
- **Accessibility (axe-core WCAG 2A/AA + 2.1)**: 0 violations on 24
  app routes, 12 landings, 404, login modal (light+dark), drawer,
  and 9 dark-mode routes. Fixed: library double H1, modal
  link-in-text-block, modal focus trap/return, menu aria-expanded.
- **Responsive**: screenshots + overflow checks at 320/360/390/480/
  768/1024/1280/1440/1920 (home, lesson, dashboard, vocab): zero
  horizontal overflow everywhere; off-canvas drawer is
  `visibility:hidden` when closed (not focusable).

## Stage 53 (build 56) — design polish, load safeguards, retests
- **Budgets** (scripts/check-budgets.py): index 35.2/45KB, style.min
  82.4/95KB, app.min 202.5/230KB, meta 17.2/25KB, SW precache CORE
  415.2/480KB, every data file ≤1750KB — all pass.
- **Load-failure test** (headless, deep-a2 aborted, SW blocked): exactly
  2 requests (initial + 1 retry), toast shown, lesson content retained,
  no retry loop. Previously a lazy failure re-routed forever and a core
  failure was marked loaded.
- **Exam lock retest** (headless 390px): lock engages on start; copy and
  context-menu prevented; route change restores exam hash + leave-confirm
  overlay, Stay keeps attempt; first blur = warning, second blur =
  invalidated (lock released, restart offered); submit releases lock and
  shows result. All pass, zero console/page errors, zero horizontal
  overflow on home + lesson.
- **Audio spot audit**: audio map 15,419 unique files, 0 missing,
  0 under 1KB; deterministic 60-file sample all ffprobe-decode with
  positive duration; in-browser first lesson audio button plays
  (playing state observed, ends naturally).
- **Lighthouse** (mobile, local gzip, 2 runs): performance 91–98
  (VM TBT variance, as in Stage 45), accessibility 100, SEO 100,
  best practices 96 (sandbox font blocking), FCP 0.9s, LCP 1.7s,
  CLS 0–0.03, page weight 142KiB.

## Stage 55 (build 58) — final polish audit
- **Full route audit** (headless Chrome, 390px): 102 routes — home,
  levels, every level/lesson(1+12)/test/exam/culture/practice/
  foundation/library shelf+category+reader per level, placement,
  vocab, grammar, conjugation, pronunciation, sounds, review, games,
  dashboard, plan, search, about, privacy, credits, unknown route.
  Zero console/page errors, zero broken images, zero horizontal
  overflow, every route renders with one H1. Only defect found:
  invalid level in `#/lesson/ZZ/1` / `#/exam/ZZ` tried to load
  `deepZZ` → `/undefined` 404s. Fixed with level guards in the router
  lazy-need computation + a `loadLazy` unknown-name guard, and a proper
  404 document title for invalid level routes; retested clean.
- **Login modal spot**: opens, focus lands inside (Google button),
  3 focusables, Esc closes. Firebase modules are tunnel-blocked in
  this sandbox (known), so a real-account tap on the live domain is
  still the only unconfirmed login step.
- **Exam lock spot**: lock engages on start, leaving the route
  restores the exam hash and shows the leave-confirm overlay
  (screenshot-verified); overlay now carries an aria-label.
- **SEO/a11y spot**: 13/13 pages unique title/canonical (Stage 52
  state intact), robots+sitemap correct; axe-core WCAG 2A/AA+2.1:
  0 violations on home, B2 lesson, dark dashboard, C1 library, exam.
  TikTok links upgraded http→https (footer + JSON-LD sameAs).
- **Design polish** (ready patterns, original CSS): mobile
  breadcrumbs drop the home crumb (back button covers it) instead of
  truncating to «و…»; no sticky hover lift on touch; long French
  words wrap; choice options ≥48px tap target; tap highlight off.
- **Lighthouse** (mobile, local gzip, 2 runs): performance 93–98,
  accessibility 100, SEO 100, best practices 96 (sandbox font
  blocking only), FCP 0.9s, LCP 1.6–1.7s, CLS 0.03, weight ~140KiB.
- Budgets pass (index 35.2/45KB, style.min 82.7/95KB, app.min
  202.9/230KB, SW precache 415.8/480KB).

## Stage 75 (build 78) — CEFR grammar gap audit + fill

Audited taught grammar per level (unit grammar titles after stage
loaders + Stage 35 foundation packs + grammar-page supplementary cards)
against standard CECRL/DELF-DALF grammar inventories. Lesson sections
were not thin (every unit: 15 core + 45 deep vocab, 8+10 dialogue
lines, reading + deep reading, writing model, 12–15 bespoke + 10 deep
exercises, 3 reading-comp questions), so the fill targeted grammar
topics that were used in texts but never taught as rules.

Added `data/gram75.js`: 24 rules (4/level, listed in COMPLETENESS.md),
each with Egyptian-Arabic when/structure, 4 examples, 2 common-mistake
corrections and 3 quizzes (96 examples, 48 corrections, 72 quizzes).
Rendered on each level's foundation page and in the grammar reference
(which now totals 130 rules: 68 unit + 38 Stage 35 + 24 Stage 75;
previously foundation rules were absent from the grammar page and its
count). Search also matches foundation/Stage 75 rule titles.

Audio: 144 spoken texts (131 unique, 1 already recorded), 130 new
Piper MP3s (siwis/gilles alternating by rule, sha256[:12] names in
`audio/sent/`); audio map 16,028 → 16,158 entries, 0 missing files,
0 files under 1 KB. Site file count 17,860 → 17,991 (Cloudflare Pages
20,000 cap). Budgets: app.min.js cap raised 230→255KB and SW precache 480→495KB (build 77 already measured 243KB/481KB; Stage 75 wiring adds ~3.5KB). Honest limit unchanged: B2–C2 volume vs full CEFR guided
hours and self-checked production (see Stage 36 verdict).

## Stage 78 (build 81) — DELF/DALF document exams

Listening documents reuse recorded dialogue lines (verified 720/720 in
audio map; 0 new MP3s, site files 19,061 → 19,062). Builder unit tests
(30 trials × 6 levels): listening 5 docs = 15 Q, reading 3 texts = 15 Q,
exam docs 12 Q, every question 4 distinct options + valid answer +
explanation, every document line has recorded audio. Headless Chrome
390px mobile flow: B1 exam intro → start (28 Q, 2 doc players, 2 reading
passages) → document played/stopped twice then disabled → answered 28/28
with 0 feedback before submit → submit → per-skill /25 result, writing
prompt with word-target, oral prep timer running; section listening
(15 Q/5 docs), reading (15 Q/3 passages), C1 writing, A1 speaking and
A2 mixed (30 Q) all rendered; overflow 0 after settle, console errors 0.
Budgets: app.min.js 254.0/255 KB and SW precache 492.6/495 KB (Stage 78
logic lazy-loaded in data/exam78.js, exam routes only); css/style.min.css
97.6/95 KB cap was already exceeded before this stage (file untouched).
Honest limit unchanged: production self-checked, not examiner-graded;
listening documents are assembled from unit dialogues, not studio
exam recordings.

## Stage 79 (build 82) — speed + budgets
- CSS budget fixed: style.min.css 97.6KB (over 95KB cap) -> 91.0KB.
  Removed 112 dead selector branches verified unused in index/app/auth/
  landing pages (legacy .audio-btn/.audio-play/.speak/.is-playing,
  .section-head, .card-icon, .lib-stats, .pron-*/.profile-* leftovers,
  #soundBtn, @keyframes audiobar, main.page-enter, .reveal.in);
  shared rules kept their live branches and cov-stories/conversations/
  readings were kept (generated as cov-${kind}). Stronger safe minify
  in scripts/minify-css.py (attr quotes, rgba->rgb slash, :root-defined
  var() fallbacks, background:transparent->none, shrinkable hex).
- JS headroom: app.min.js 254.0KB (cap 255) -> 243.6KB by wrapping in
  an IIFE so terser mangles top-level names (all cross-script bridges
  are window.*: MF_DATA/MF_AUTH/MF78/MF78F); passes=2. SW precache
  492.6 -> 475.1KB (cap 495). Budgets all pass.
- Images: photos recompressed WebP q72 (keep-if-smaller), total
  1,450,362 -> 1,230,996 bytes (-219KB); hero-eiffel-mobile kept as-is
  (already optimal), library-sm 81.0 -> 70.3KB. Fonts already async
  display=optional with only used families; weights 600/900 synthesize
  from 700/800, no change.
- content-visibility:auto on below-fold home sections (.cv).
- Lighthouse (mobile, local gzip server, before -> after x2):
  performance 63 -> 87/91, accessibility 100, SEO 100, best practices
  96 (sandbox Google-Fonts tunnel block only), FCP 1.3 -> 0.9-1.0s,
  LCP 2.1 -> 1.8-1.9s, TBT 2590 -> 380-500ms, CLS 0 -> 0.004-0.03,
  speed index 7.2 -> 1.4-1.5s, total weight 252 -> 238KiB.
  Not 100: unused CSS/JS for other routes remains in the single
  app shell by design (no FOUC on route change).
- SEO recheck: 13/13 pages canonical = og:url = sitemap loc, unique
  title/description, one H1 each, robots.txt allows all + sitemap,
  404 noindex. Fixed stale favicon stamp v80 -> v82 on 404 + 12
  landing pages; sitemap lastmod -> 2026-12-27.
- Headless Chrome 390px: 28 routes, overflow 0, broken images 0,
  console/page errors 0 (only sandbox font tunnel failure);
  screenshots home/lesson/library/exam/pronunciation/vocab/drawer/
  dark verified styled; B1 exam start renders 2 document players +
  104 options under wrapped JS; theme toggle + drawer work.
  Site files 19,062 (< 19,600).

## Stage 80 (build 83) — idioms/slang/culture doubled
- Content: +96 original idioms (16/level -> 32/level, 192 site), +48 slang/register items (8/level -> 16/level, 96 site; 46 عامية / 31 محايد / 19 رسمي), +24 culture/Francophone notes (4/level -> 8/level, 48 site). Every item: Arabic meaning, French example + Arabic translation (notes: Arabic body). No duplicate French headwords vs existing idioms/slang (checked normalized).
- Audio: 312 new spoken texts, 308 new Piper siwis MP3s (sha256[:12] in audio/sent/), 4 reused existing recordings; audio map 17,228 -> 17,536 entries, 0 missing, 0 files under 1 KB. Site files 19,062 -> 19,370 (< 19,500 cap for this stage, Cloudflare 20k).
- Search/dictionary: slang + culture notes added to allPhrases (previously idioms only), Arabic example/note body searchable, register pill + culture link in dictionary cards; dictionary total 5,400 words + 1,488 phrases/expressions. Culture page shows honest counts (192/96/48 site, 32/16/8 per level).
- Headless Chrome 390px mobile: culture A1/B2/C2 render 48 items (32 idioms + 16 slang) + 8 notes each, headings show (32)/(8)/(16); search finds new slang (kiffer, la bagnole), new idiom (avoir un coup de cœur, avoir un chat dans la gorge) and culture note by Arabic (العلمانية); dictionary finds se barrer with register pill and example; new idiom audio button fetched MP3 200; overflow 0 on culture/search/dictionary, page errors 0 (only sandbox Google-Fonts tunnel failures). node --check clean on app.js/app.min.js/culture.js/slang.js/audio-map.js; budgets OK (app.min 244.7/255 KB, precache 476.1/495 KB).

## Stage 81 (build 84) — conjugation expansion
- 30 verbs (24 + appeler/acheter/boire/tenir/suivre/vivre) x 11 tenses/moods
  (present, impératif, passé composé, imparfait, futur, conditionnel,
  subjonctif, plus-que-parfait, futur antérieur, conditionnel passé,
  subjonctif passé) = 1,887 forms (pouvoir: no imperative, stated in UI).
  Node extraction check: every form present, compound parts join to the
  displayed form, Arabic irregular note for all 30 verbs.
- Audio: compound forms reuse two recorded clips (auxiliary + participe)
  via speakSeq; 296 new spoken texts, 288 new Piper siwis MP3s, 8
  homophone/plural reuses; audio map 17,536 -> 17,832, 0 missing for all
  1,019 unique spoken conjugation texts. Site files 19,658 (< 19,700).
- Headless Chrome 390px: conjugation renders 30 verbs / 11 tense buttons,
  every tense table + quiz correct (impératif 3 rows, others 6), boire
  plus-que-parfait seq audio fetched 2 MP3s 200, pouvoir imperative note,
  conjugation section exams A1/B2/C1 render 20 questions, overflow 0,
  page/console errors 0, failed requests 0. node --check clean
  (app.js/app.min.js/audio-map.js); budgets OK after audioCtl refactor
  (app.min under 255 KB cap).

## Stage 82 (build 85) — games + SRS + dashboard/study-plan completion
- Games 4 -> 5: new dictation/typing game (listen to recorded word audio,
  type the French, accent-insensitive, 10 rounds, level choice A1-C2,
  score + verdict, per-level best score persisted in mf.gameBest, XP).
  Memory/listening/gender/speed unchanged.
- SRS: lapses/reps tracked per card (persisted through cleanState/import);
  leech handling (forgotten >=3x listed with counts, one-tap re-learn
  resets step/lapses/due); mixed direction mode alternating FR->AR /
  AR->FR per card; due queue ordered most-overdue then most-forgotten;
  forecast adds mastered %, overdue count and next-30-days total.
- Dashboard: insights grid wrapper fixed (cards were ungridded); average
  test score + SRS mastery % cards; leech-aware daily recommendation;
  words-studied fixed to exact 75/unit (was 15/unit on dashboard because
  deep files lazy-load); plan line recomputes remaining units/finish and
  pace vs plan start (on-track/behind with expected units).
- Study plan accuracy: buildPlan now counts REMAINING work only (done
  units in range shrink hours/weeks/finish; all-done state handled);
  daily split sums to exactly the chosen minutes (largest-remainder;
  15 -> 7/3/3/2, 60 -> 27/12/12/9).
- Budget: app.min cap deliberately raised 255 -> 262 KB in
  scripts/check-budgets.py (+5KB feature code); SW precache 491.3/495 KB.
  No new files (19,658; Cloudflare 20k cap).
- Headless Chrome 390px interactive (seeded state): games 5 cards, B1
  dictation 10 inputs + 20 audio buttons, answered 10, result + best
  score stored; memory/listening still work (40 options); review mix
  mode, flip+grade increments lapses 5->6/reps, leech list + reset
  zeroes lapses/step; dashboard insights 3 cards, avg 69%, mastery 50%,
  plan pace text; plan remaining 18/24 units, split sums exact.
  Overflow 0 on games/review/dashboard/plan; page errors 0 (only sandbox
  Google-Fonts tunnel failure). node --check clean (app.js/app.min.js).

## Stage 83 (build 86) — final overnight QA

Current real totals re-measured: 72 units · 5,400 vocab (75/unit,
900/level; dictionary page itself reports "5400 words + 1488
phrases/expressions") · 252 library texts · 130 grammar rules (grammar
page renders 130 cards) · 192 idioms + 96 slang + 48 culture notes ·
conjugation 30 verbs x 11 tenses/moods (1,887 forms) · free-pronunciation
dictionary 70,616 words as displayed on site (70,000 Lexique 3.83 forms
merged with site vocabulary; earlier 70,504 count predates later
vocabulary/idiom additions) · audio map 17,832 entries, 0 missing files,
0 under 1 KB · 72 dialogue videos present · site files 19,658/20,000.

- Route sweep: 37 routes (home, levels, level A1/C2, lessons A1-1/B2-6/
  C2-12, unit test, placement, level exam, section exams incl. writing/
  speaking, vocab, grammar, conjugation, pronunciation, sounds, review,
  games, dashboard, plan, search, culture + level, practice, foundation
  A1/C1, library + shelf + reader, profile, about, privacy, credits,
  public profile, 404 routes) at mobile 390px and desktop 1280px:
  horizontal overflow 0 everywhere, page errors 0, failed local requests
  0, broken images 0, dead links 0, exactly one h1 per route, no
  unlabelled inputs, no nameless buttons/links, no positive tabindex.
  Only console errors were sandbox-blocked Google Fonts/Firebase tunnel
  failures (not present on the live site).
- Accessibility: axe-core WCAG 2A/AA on all 37 routes (light) and 12
  routes (dark) — 0 violations (contrast, labels, names, landmarks).
  Login modal focus trap cycles Google/privacy/close with a visible 3px
  focus outline; Escape closes it. Touch targets: sweep found audio
  play/stop/slow (36-38px), conjugation-table audio (36px),
  pronunciation level pills (38px), login (40px), explain toggle (43px)
  and lesson-map buttons (42px) below 44px — all raised to >=44px and
  re-swept clean at the 44px threshold (checkboxes sit inside >=44px
  labels). Overflow stayed 0 after the taller targets.
- Flows simulated headlessly: profile (logged out) -> login modal opens,
  focus lands on Google button; pronunciation guided next/prev + recorded
  MP3 fetched 200, free mode builds the 70,616-word dictionary; lesson
  exercises render; dictionary search "cafe" -> 20 words + 11 phrases;
  library reader opens (#/library/A1/stories/0); search finds bonjour;
  level exam A1: 28 questions, no right/wrong feedback before submit,
  submit confirm dialog, result with per-skill /25 scores + weak-skill
  floor message, score persisted, exam lock released afterwards.
- Offline PWA: service worker active/controlling (cache mf-v86-stage83
  after bump + mf-media-v2); with network off, reload of a visited lesson
  renders fully from cache and hash navigation to levels works offline.
- Static checks: every local src/href in index/404/12 SEO landing pages
  exists, manifest icons exist, sitemap 13 URLs all resolve locally,
  budgets OK (app.min 260.0/262 KB, style.min 91.3/95 KB, precache
  491.8/495 KB), node --check clean on app.js/app.min.js/auth.min.js.
- Fix: public profile (#/u/<uid>) hung forever on "loading" with no h1
  when Firebase was unreachable; now an 8s timeout lands in a headed
  error state with a home link (verified headlessly). Manifest icon
  stamps were stale at ?v=70; bumped with the build to ?v=86.
- Honest limits unchanged: synthetic Piper voices, self-checked exam
  production, B2-C2 guided-hours gap, real-phone verdict is the user's.

## Stage 84 (build 87) — production challenge, +216 text tasks, 0 new audio
- New data/tasks84.js (lazy, lesson routes only): 72 units x 3 authored
  tasks (guided writing / sentence transformation on the unit grammar /
  speaking-discussion) = 216 tasks, 36 per level, each with an original
  French model answer; writing targets scale A1 40-60 to C2 140-180 words.
  Data validated programmatically: 6 levels x 12 units x 6 fields, all
  non-empty.
- Wired as a new lesson step «تحدي الإنتاج (3 مهام)» in every unit:
  answer textareas save locally (state.writing, word count, persist after
  reload verified), completion button requires 3 real answers and awards
  +15 XP once. Speaking starter = existing recorded deep phrase of the
  unit; all 72 starters verified in audio map (17,832 entries, unchanged,
  0 missing, 0 new audio files; site files 19,658 -> 19,659).
- Headless mobile 390px: lessons A1/1, A1/12, A2/7, B1/3, B2/9, B2/5,
  C1/5, C2/1, C2/12 + home/level/practice — step renders with 3 boxes +
  1 starter audio control in every sampled lesson, horizontal overflow 0
  everywhere, 0 page errors (2 sandbox ERR_TUNNEL external-resource
  failures, fonts/Firebase, not app code). Interaction verified: fill 3
  answers, complete -> result + XP toast, reload -> answers and completed
  state persist.
- node --check clean (app.js, app.min.js, data/tasks84.js); budgets OK
  (app.min 260.5/262 KB, style.min 91.5/95 KB, precache 492.4/495 KB);
  stamps/SW/version bumped together to build 87/stage84, minified.

## Stages 93–96 (builds 96–99) — audit fixes + budget caps
- Stage 93 (build 96): exam gate stored as boolean (70% + no skill <20%)
  so the level page matches the exam result; best scores kept for
  unit/section/exam/placement; exam/section questions sampled without
  replacement and generated distractors deduped by word; placement text
  honest for non-contiguous/all-mastered profiles; exam + oral timers on
  deadline timestamps; cleanState tightened (unit ids 1–12, real calendar
  dates, SRS audio whitelist `audio/…​.mp3`, done=0 dropped); XP full on
  first pass, small on repeats.
- Stage 94 (build 97): prev-lesson button, mastery % in lesson header,
  exercise retry (re-render, XP once per view); trivial true/false
  replaced with a meaning check; data fixes (11 phrase head-noun genders,
  C2 douloureuse example, C1 «de la une», biais d'échantillonnage IPA,
  quintessentiel gloss); gender backfill for 124 l'/les nouns via override
  map in app.js (verified against site le/la cross-references and standard
  dictionary gender); head-word-only IPA on multiword entries marked «…».
- Stage 95 (build 98): sync merge refreshes in-memory state + re-renders
  (never mid-exam); debounced upload on save while signed in (+flush on
  hide); sign-out clears cached name/photo, different-uid sign-in resets
  local progress instead of merging the previous user's; reset/import
  tombstone (`resetAt`) respected in merge; firestore.rules hardened
  (email_verified admin, `.get('verified',false)`, admin can create public
  doc, field whitelists) — **rules file only, must be published in the
  Firebase console to take effect**; exercise option order, listening
  transcript and exercise audio moved to JS-side registries (no
  data-j/data-doc/data-speak in exam DOM); exam-lock wording softened to
  an honest training-simulation claim.
- Stage 96 (build 99): SEO landing favicon stamps current; 404 title set
  by the 404 view (invalid lesson/unknown/library index); library invalid
  kind/index renders 404; free-pronunciation text-input fallback when the
  mic/SpeechRecognition is unavailable (labelled writing check, not
  pronunciation); dashboard sync text honest for signed-in vs guest.
- Budgets: dead/duplicate CSS trimmed first (duplicate .cov-* rules,
  ~0.3 KB minified; a class-usage audit found only ~0.6 KB of truly dead
  CSS). Remaining growth is real features from stages 85–95 (header/drawer
  redesign, developer profile, sync hardening, gender map), so caps were
  raised deliberately: style.min.css 95→100 KB, app.min.js 262→274 KB,
  auth.min.js 12→15 KB, SW precache 495→518 KB. Gzipped on the wire these
  are roughly 20 KB / 86 KB / 5 KB, and precache is one-time then
  cache-first; first paint still loads only the shell + meta stubs.
- Tests per stage: node --check, minify, headless Chrome (390px) key
  routes with 0 page errors, simulated exam-gate state (82% + gate=false
  shows not-passed on next level), cleanState seeding, lesson
  prev/mastery/retry clicks, exam DOM leakage scan (0 data-j/data-doc/
  data-speak), sync-event state refresh, and Node unit tests for
  mergeState (tombstone both directions, max/gates-OR, corrupt guards).
- Not claimed: PageSpeed Insights / W3C / WAVE results for these builds
  (not measured in this pass); real Google sign-in, real mic, and the
  user's phone verdict remain the ground truth for those surfaces.

## Stage 110 budget note (2026-12-27)
Caps raised deliberately: css/style.min.css 100->104KB, js/app.min.js 274->284KB, SW precache CORE 518->532KB. Reason: stages 96-110 features (pronunciation redesign, free-pronunciation cache, guided-hours program). Transfer sizes stay small: app.min.js gzip ~88KB, style.min.css gzip ~21KB; new content data is lazy-loaded per route (hours110 only on #/plan), so first paint is unchanged.
Stage 111: data file cap 1750->1900KB for audio-map.js (18,121 entries, lazy-loaded on first audio use, not first paint).

- Stage 123: app.min.js cap 284→288 KB and SW precache cap 532→536 KB for the curricula level-card template on the homepage/curricula pages (app.min.js gzip ~91 KB).
- Stage 129: css/style.min.css cap 104→110 KB, js/app.min.js cap 288→292 KB, SW precache cap 536→544 KB for the professional bio card/editor, icon-only developer links, and detailed square sun/moon theme toggle (gzip ~22 KB CSS / ~93 KB JS).

- Stage 136: css/style.min.css cap 110→111 KB, js/app.min.js cap 292→298 KB, SW precache cap 544→551 KB for the level completion certificate (canvas PNG download/share, honestly labelled not official DELF/DALF) and admin reject/cancel verification request (gzip ~22 KB CSS / ~95 KB JS).

- Stage 138: js/app.min.js cap 298→305 KB, js/auth.min.js cap 17→19 KB, SW precache cap 551→560 KB for certificates in profile and the opt-in «خريجو MF» graduates section (B2+, explicit consent, graduate-chosen contact link, email never shown). Firestore rules for mf_graduates added to firestore.rules — must be published in Firebase console for listing/publishing to work live.
- Stage 139: graduates are verified-only + admin-approved mentors (pending request, mentor badge, pinned tip; normal users contact/ask only). Caps: css 111→112 KB, app.min.js 305→307 KB, auth.min.js 19→20 KB. Updated mf_graduates rules in firestore.rules must be published in Firebase console.

- Stage 140: in-site graduate chat + WebRTC video (request → graduate approval → messages/signaling; block/report + admin report review) and a distinct graduates band on the homepage after curricula. Caps: css 112→117 KB, app.min.js 307→326 KB, auth.min.js 20→24 KB, SW precache 560→563 KB (gzip ~23/101/7.5 KB). Firestore rules for mf_contact_requests (+messages/signals), mf_blocks, mf_reports and graduate acceptChat/acceptVideo must be published in Firebase console before live use. Video uses free Google STUN only (no TURN), so some restrictive networks may fail to connect.

- Round-15 audit (after build 183, uncommitted): SRS daily caps (40 XP,
  20 new cards/day; started reviews never held), study-plan finish
  anchored to the saved plan date, contacts ordered by last message
  with unread markers/preview, and account deletion in profile
  (reauth → delete public/verify/graduate/progress docs → delete Auth
  user; sent messages stay with the other participant, stated in UI).
  Caps: js/auth.min.js 27→30 KB (lazy-loaded auth only; app/css/precache
  caps unchanged and passing). Updated firestore.rules (contact
  last-message/read metadata update; owner delete for mf_public and
  mf_verify_requests) must be published in Firebase console — until
  then unread stamps fail silently (messages still send) and account
  deletion aborts untouched with a plain message.

- Round-17 audit (after build 185, uncommitted): Firestore rules
  hardening — all client timestamps bounded to <= server time +5min
  (a far-future lastMessageAt made a conversation unread forever; a
  future signal replayed as a phantom call), contact status
  transitions may touch only status/updatedAt/decidedAt (before they
  could rewrite inbox metadata in the same write), inbox stamps may
  move only the writer's own readBy key and only forward, new
  contacts cannot be created with pre-stamped inbox metadata,
  readBy keys limited to the two participants, an approved verify
  request cannot be flipped back to pending by its owner, and
  mf_users.progress is whitelisted to the 5 sync keys with string
  size caps. Client defense-in-depth for un-published/legacy docs:
  unread + inbox ordering cap future stamps, future signals are
  ignored, header avatar uses the same photo allowlist as profile
  avatars, breadcrumb hash segments are escaped, the exercise
  registry is capped at 2000 entries (long-session leak), and the
  memory game pairs cards by index not French text (homonyms).
  **Updated firestore.rules must be published in the Firebase
  console**; until then the client caps still prevent the unread/
  phantom-call symptoms. Note: a pre-existing poisoned doc with a
  far-future stamp would fail contactOk on any update (incl. block)
  until an admin repairs it. Verified: node --check (app/auth +
  minified), budgets OK (app.min 365.1/368 KB, auth.min 28.9/30 KB,
  precache 600.1/610 KB), headless Chrome 390px home/levels/lesson/
  games/review/dashboard/search/graduates/messages/profile +
  crafted-hash route: 0 page errors (4 sandbox ERR_TUNNEL external
  resources), no horizontal overflow, memory game pairs to 6/6.
  No build bump/commit in this round (parent decides).

- Round-18 audit (after build 186, uncommitted): stale-data fix —
  curricula114.js changed in build 181 but its lazy stamp stayed
  ?v=180, and /data/* is immutable + SW cache-first, so returning
  users would have kept the old curricula forever; stamp -> ?v=181
  (systematic stamp-vs-last-change check: this was the only stale
  one). XP economy: repeatable micro-XP (conjugation — answer visible
  in the table above, +5/2s — grammar, library, lesson sub-exercises,
  practice, foundation, curricula, lesson/placement repeats) now
  shares a 60/day practice cap like games/pron/SRS (first lesson
  completion still +50, practice/scoring unlimited); several awards
  were unconditional at 0% and now need a passing/correct score.
  Unit-test hash id normalized (#/test/A1/01 stored a key cleanState
  dropped on reload — repeatable full-XP farm + lost score); writing
  persist kept xpDone (blur+recheck refarmed +10) and textareas got
  maxlength=8000 (tail was silently cut on reload); curricula unit
  writing now saves/restores like every other writing box.
  cleanState: filter-before-cap for SRS/writing/lessonDone (poisoned
  entries crowded out legit ones), writing cap 300->600 (legit keys
  reach ~420), future lastDay/XP-cap days/certificate dates clamp to
  today (future lastDay froze the streak forever), badges deduped.
  Audio: norm index no longer built empty before the map loads
  (poisoned for the session), same-control double-tap while the map
  loads no longer queues a pause-toggle, listening-doc play is
  claimed before the await (double-tap counted both listens).
  Auth account-switch races: syncProgress/loadPublicProfile/
  loadVerifyStatus capture the uid and abort if the account changed
  mid-flight (new account's name/email/photo could land in the old
  account's doc); public/verify/private names sliced to rule caps.
  Messages/WebRTC: draft no longer carries into another conversation,
  stageObs interval no longer leaks per render, fmtTime validates
  timestamps, pendingIce capped, call start/join abort if the
  conversation changed during the camera prompt (offer/answer went
  to the newly selected conversation). Free pronunciation: a failed
  free-dict load no longer builds+caches a partial dictionary as
  complete for the whole build, and free text/voice no longer score
  against an empty dictionary. Misc: api.whatsapp.com graduate
  contact links shown again, muted requires boolean true, gameBest
  type-guarded, games level-change race, EN dictionary 15s timeout
  (hung load was unretryable), navStack capped, surrogate-safe
  avatar initials, 15MB profile-photo guard. Firestore rules:
  contact create cannot preset lastMessageText/decidedAt (fake
  preview), blockedUid/reportedUid/requestId size-capped.
  **Updated firestore.rules must be published in the Firebase
  console** to take effect. Verified: node --check (app/auth +
  minified), budgets OK (app.min 366.6/368 KB, auth.min 29.2/30 KB,
  precache 601.6/610 KB), headless Chrome 390px 29 routes incl.
  #/test/A1/01 and curricula unit: 0 page errors, no horizontal
  overflow; seeded-state checks: future lastDay clamps (streak
  preserved), badges deduped, practice cap partial award (+2 of +5
  at 58/60 with cap toast), curricula writing persists. Known
  ceiling left for a later round: mf_users.progress 900K-char rule
  cap vs ~1MiB Firestore doc limit — a heavy SRS+writing user can
  exceed it and sync then fails silently (needs sharding/compression,
  not a small patch). No build bump/commit in this round (parent
  decides).

- Round-19 audit (after build 187, uncommitted): progress-sync size
  ceiling closed client-side — syncProgress now measures the
  serialized state in BYTES (Arabic = 2 bytes/char; the 900K-char
  rule cap alone could still break the ~1MiB Firestore doc) and
  trims only the UPLOADED copy to fit (budget 940K minus other keys
  and photo): oldest writing texts first (newest 30 keep 600 chars,
  stubs keep checks/xpDone), then SRS ipa/audio extras (fr/ar +
  schedule kept), then never-reviewed/farthest-due cards as a last
  resort; a data: photo yields its mf_users copy first when state
  is big (it lives in mf_public and is never read back). Local
  progress stays complete, mergeState now restores fuller local
  writing text (same stamp, longer wins) and SRS ipa/audio so a
  trimmed remote copy cannot erase local extras, and trimming /
  size-rejection shows a one-time honest toast instead of failing
  silently. Account deletion: partial failure (docs deleted, Auth
  delete failed) now carries e.partial and the UI says part was
  deleted and to press delete again to finish (deleteDoc on a
  missing doc succeeds, so retry completes it) instead of falsely
  claiming the account is untouched. Accessibility: focus outline
  gold-bright #d97706 was 2.95:1 on the light background (<3:1
  non-text) — all 6 focus-visible outlines now use --gold
  (4.64:1 light / 11.99:1 dark); gold/navy/muted text contrast,
  icon-button aria labels, input labels, single h1, reduced-motion
  (CSS + JS) and 390px tap targets audited clean (header 38px
  icon buttons are the stage-151 design and pass WCAG AA 24px).
  SEO/PWA: 12 landing pages + index checked (unique titles/
  descriptions, canonical/OG match, JSON-LD parses, no broken
  internal links, sitemap 13 URLs all exist, robots ok, manifest
  icons/theme match); library claim corrected 252 -> 270 texts
  (library110 added 18 after the claim was written; app already
  said 270) and «صوت مسجل» (recorded voice) softened to «صوت
  فرنسي» on landing/index meta since voices are Piper-generated
  (credits page already discloses this; in-app strings untouched
  because EN dictionary keys on them). Dark theme-color aligned
  to the actual bg #0a1122 and set at first paint for returning
  dark users. French spot-check: all 10,347 deep vocab entries
  machine-checked for article/gender agreement and elision (only
  hits were correct «la une»), suffix-gender exceptions reviewed
  (compounds resolve to their head noun), 60-entry random sample
  across A1-C2 read clean, core titleFr Arabic placeholders are
  overwritten by the parts loaders for all 72 units — no content
  errors found, no data file changed. auth.js anonymous callbacks
  converted to arrows (app.js style; no this/arguments in file)
  to fund the sync code inside the existing cap. Verified:
  node --check (app/auth + minified), budgets OK (app.min
  366.8/368 KB, auth.min 29.4/30 KB, precache 601.8/610 KB,
  19,846 files), seeded oversized-state unit test (600 writing
  texts + 8,000 SRS cards, 5.7MB -> 868KB uploaded copy fits,
  xp/done/gates/writing stubs/all cards kept, merge restores full
  local text + ipa/audio; 12,000-card extreme also fits), headless
  Chrome 390px home/profile/dashboard/review/library/lesson with
  a 2.3MB seeded state + dark theme: 0 page errors, no horizontal
  overflow, MF_AUTH/deleteAccount present, theme-color correct,
  focus outline visible; landing + 404 routes render. No build
  bump/commit in this round (parent decides).

- Round-20 audit (after build 188, uncommitted): learning-engine
  correctness. Listening-document Q1 («what was actually said») drew
  distractors from the SAME document, so another option was also
  true in 58–82% of generated docs (2,000/level measured) — pool is
  now only the other unit's lines, excluding every meaning in the
  document (0/24,000 after); exam78 lazy stamp ?v=170→?v=189.
  Reading-doc guards: false-claim meaning can no longer equal the
  true meaning, wrong-evidence line must differ in text, fill-vocab
  prefers in-text words and no longer claims «في النص». cleanState
  SRS cap check was Object.keys(srs).length inside the loop —
  O(n²), 16s in Node at the 12,000-card cap (entry hang for a heavy
  reviewer); counter now, and addUnitToSrs respects the cap instead
  of adding cards cleanState would silently drop on reload.
  Vocab-exercise distractors exclude the twin entry (same French,
  other Arabic sense, B2/C1/C2 pools) that was also a correct
  meaning; games pool dedupes twin French (memory pairs/questions)
  and level change now loads that level's deep words too (was
  core-only 180). Repeat-pass XP for unit/section/level exams joins
  the 60/day practice cap (was uncapped farmable); writing
  self-check +10 now needs ≥5 written words (ticking boxes on an
  empty box paid). Dictionary: Arabic hamza search fixed (NFD in
  foldFr decomposed إ/أ/ؤ/ئ past foldAr's strip range — «إسلام»
  found nothing, «اسلام» did), meaning matches now outrank
  example-sentence matches («قهوة»→le café first, «مدرسة»→l'école
  first), 1-char dictionary query asks for 2+ like site search,
  search inputs maxlength=80, grammar search is accent/Arabic-folded
  («passe»→27 rules). Audited clean, no change: answer-position
  distribution (200k shuffles, chi²=5.51 on 3df), 300 generated
  exams per level/type + 1,200 placement generations (0 duplicate
  options, 0 bad answer indices, exact question counts; identical
  prompt text across listening documents is per-document by design), all grammar/bespoke/RC/
  practice/deep/curricula question data (only intentional
  accent-spelling distractors), 70% gate + 20% skill-minimum math
  (level exam 20/28, each skill ≥2), placement mapping (≥3/4 per
  level, guessing P≈5%/level, must answer all 24, result saved),
  SRS intervals (new hard +1d/good +3d, forget +1d + same-session
  requeue, cap 20 new/day with started/overdue never held, local
  dates), games XP cap 60/day + timer cleanup, conjugation 30×11
  (53 irregular tables spot-checked vs standard French, 0
  mismatches; falloir/pleuvoir are not in the 30-verb trainer),
  XSS escaping for bio/name/chat/writing/search/graduates.
  Verified: node --check (app/exam78 + minified), budgets OK
  (app.min 367.3/368 KB, auth.min 29.4/30 KB, precache 602.3/610 KB,
  19,846 files), headless Chrome 390px review/games/vocab/grammar/
  conjugation/placement/section-vocab/level-exam/search: 0 page
  errors, no horizontal overflow, seeded SRS queue holds 10 new
  cards past the daily cap, placement/section/exam answer-and-submit
  flows save results, search XSS payload renders as text, and a
  seeded 12,000-card review loads in ~1s. No build bump/commit in
  this round (parent decides).

- Round-21 audit (after build 189, uncommitted): full-route crawl +
  assets + scoring/performance. Headless Chrome 390px crawled 389
  hash routes (home/levels/6 level plans/72 lessons/72 unit tests/
  6 level exams/section exams all kinds/placement/tools/library
  shelves+kinds+texts/culture/practice/foundation/curricula 12
  grades+48 units+term/full exams/profile/graduates/messages/
  developer/settings/legal/404s) opening all 1,154 lesson sections:
  0 page errors, 0 horizontal overflow, 0 empty/skeleton/broken-image
  renders, 0 local 4xx (only sandbox ERR_TUNNEL for external
  fonts/Firebase); back chain home→levels→level→lesson→step→back
  verified. Asset integrity: audio-map 20,063 entries (17,849 plain
  + 2,214 sprite), all files exist; every sprite reference in the
  whole site (14,268 refs / 164 sprite files incl. curricula
  curr130) has start<end and end within the file's ffprobe duration;
  18,917 unique plain audio refs, 72/72 videos, manifest icons,
  photos — 0 missing (fonts are Google-hosted, display=optional).
  Dictation scoring was positional: one extra/missing word shifted
  the rest (extra first word 18%, missing first word 0%); now LCS
  alignment with % over the longer side (extra/missing ≈73–82%,
  exact/no-accents 100%, dumping the whole dialogue 100%→33%),
  hyphen/apostrophe tokenization and typed digits ("2" = deux)
  normalized. Exam/vocab generation on low-end: sample()/optsFor()
  shuffle-sorted the whole level pool per question and allWords()
  rebuilt ~11.4k word objects per vocab question/dictionary
  keystroke (C1 vocab question 5.3ms desktop, ~107ms per 20-question
  section before DOM); now rejection sampling (distinct
  indices/values, chi² distractor 99.8/99df, answer-position
  4.26/3df over 120k, 0 duplicate options, tiny-pool safe) plus
  cached allWords/levelWords/allPhrases invalidated on any
  core/lazy load — vocab question ~0.002ms, optsFor pool-1800
  16.3s→8.8ms per 20k. English mode: 47 main routes 0 errors/
  overflow LTR; dictionary-load failure used to leave Arabic text
  in a mirrored LTR layout silently — now Arabic RTL is kept, a
  bilingual toast shows once, next route retries; curricula exam
  card Arabic subtitle sat in a .fr element excluded from
  translation (now conditional), library word counts/message dates
  follow site language, ~30 dynamic-template fragments added to
  UI_EN (routes with Arabic fragments 22→18 of 47; remainder are
  long template sentences/content meanings + developer name).
  Pronunciation edges: empty/punctuation-only/Arabic/emoji
  transcripts score 0 without crashing; years now expand
  ("2026" vs deux mille vingt-six 39%→100%, 1100 likewise);
  repeated extra words no longer zero a half-correct sentence
  (extra penalty capped at half the earned credit, 0%→25%);
  word-pair similarity memoized + transcript capped (270-word
  scoring 2,855ms→276ms desktop). Funded inside the existing cap
  by removing verified dead bytes (15 duplicate UI_EN keys, 5
  duplicate PRON_SOUND_TIPS keys, 15 UI_EN entries identical to
  en.js) and extracting the duplicated router skeleton/load-fail
  HTML. No lazy data file changed (en.js stamp ?v=182 untouched).
  Verified: node --check (app + minified), budgets OK (app.min
  368.0/368 KB — only ~49 bytes headroom, next round must reclaim
  before adding; auth.min 29.4/30 KB, precache 603.0/610 KB,
  19,846 files), Node unit tests (dictation/pronunciation cases,
  uniformity), post-change EN crawl + EN-blocked + interaction
  pass (C1 vocab section 20 exercises, dictation check flow, all
  four games start, dictionary «قهوة»→le café first, 0 errors).
  No build bump/commit in this round (parent decides).

- Round-22 audit (after build 190, uncommitted): headroom reclaimed —
  298 of 311 UI_EN entries moved from js/app.js into data/en.js
  (Object.assign at its end, same values; enTranslateText only runs
  after that dictionary loads, so behaviour is unchanged — proven by
  a 4,061-string corpus comparison old vs new: 0 strings with more
  Arabic after, 126 improved to full English). Only 14 short keys
  (<3 chars, excluded from dictionary fragment matching) stay in
  app.js. app.min 376,783 -> 368,571 bytes (359.9/368 KB, ~8.1 KB
  headroom; precache 603.0 -> 595.0/610 KB). English fragments:
  ~340 long-sentence/chunk translations added to en.js (plan,
  privacy, level intros + all 6 grammar specs, exam hub/intro,
  curricula summaries/unit lines/exam intros/notes, exam78 writing
  + oral prompts, word-target and timer strings); en.js stamp
  ?v=182 -> ?v=191. EN crawl routes with Arabic fragments 18/47 ->
  2/47, both the intentional developer name/initial. Curricula
  accuracy vs official books (ministry/Azhar notes + web check):
  m1 ministry book is 6 first-term modules and s1 Club @dos 1 plus
  is 4 first-term units, but MF labelled units 3-4 "second term" —
  now all four MF units are term 1 in data (currTerm reads u.term),
  grade/track/home wording and empty-term card say the second-term
  book is not covered yet, unit nav generalised, m1/s1 exam2 routes
  now 404 honestly instead of testing first-term units as term 2;
  s2 Clé d'avenir is 6 units (3+3) and MF covers 4 — note now names
  the missing free-time and seasons units; s3 matches its 4 units;
  a1 term-2-only matches; p4-p6/m2/m3/a2/a3 have no official topic
  list in repo notes, progression sampled plausible, not verified
  against a book. s1 grammar/vocab are original around the official
  unit titles, not the book's lesson contents — disclosed in its
  note, full alignment left for a content round. curricula stamp
  ?v=181 -> ?v=191. CEFR/DELF credibility (France Éducation
  international + Council of Europe): lesson objectives sampled
  A1-C2 align with can-do progression; hours wording corrected —
  CECRL defines can-do, not hours, so 100-1200h now labelled common
  French-school estimates everywhere. Oral speaking times fixed to
  official (B1 12 -> 15, B2 18 -> 20, C1/C2 25 -> 30 min; A1 10/5
  and A2 10/7 already inside official ranges); C2 writing floor
  650 -> 700 words (official minimum) with prompts reworded; word
  target no longer calls the MF training cap an official maximum;
  level-exam intro/results now state writing/speaking are
  self-assessed and outside the percentage, and the pass rule is
  "same principle as the real exam (50/100 + per-section minimum)"
  instead of claiming the MF 4-section split is the official one
  (C2 officially 2x50). Simulation disclaimer unchanged. exam78
  stamp ?v=190 -> ?v=191. Writing checker sampled A1/B1/C1/C2
  (too short, punctuation-only, off-topic, copy-of-model, own
  text): word counters no longer count punctuation-only tokens
  ("Bonjour ! Je vais bien ." = 4 words, "! ? . ," = 0), targets
  correct per level, off-topic text is not detected (self-check
  checklist only, stated in UI — no fake grade), and the lesson
  production challenge now refuses a near-copy (>85% model-word
  overlap) of the guided-writing/speaking model instead of paying
  XP for it; transformation task exempt (one correct answer).
  tasks84 stamp ?v=165 -> ?v=191. External checks retried honestly:
  PageSpeed Insights API still 429 quota-exceeded
  (RESOURCE_EXHAUSTED, project_number:583797351490) and W3C Nu
  validator returns its "System intrusion" status page / 307 — no
  PSI/W3C numbers claimed. Verified: node --check (app + minified
  + en/exam78/tasks84/curricula data), budgets OK (app.min
  359.9/368 KB, auth.min 29.4/30 KB, precache 595.0/610 KB, en.js
  within 5300 KB cap, 19,846 files), headless Chrome 390px full
  Arabic crawl 389 routes + 1,154 lesson sections (0 page errors,
  0 overflow, 0 bad routes; only sandbox ERR_TUNNEL for external
  fonts/Firebase), EN crawl 47 routes 0 errors, curricula
  m1/s1/s2/a1 grade + unit + term-exam routes and writing/t84
  interactions checked live. No build bump/commit in this round
  (parent decides; lazy stamps already at ?v=191 for next build).

## Round 23 — content quality/accuracy deep sample (2026-12-28)
- Grammar: all 24 gram75 reference rules read in full — clean (à vélo
  teaching choice, il est probable que + indicatif, passé surcomposé
  example all standard). All 38 found35 rules + intros + level
  conversations read; all 72 unit grammar rules (stage loaders
  applied) scanned for titles/mistake claims/quizzes. Clear errors
  fixed: four ambiguous quizzes where a second option was also
  correct French (found35 A1 prépositions: derrière le sac also
  valid -> à côté, which needs de; found35 A2 conditionnel: je veux
  réserver also grammatical -> stem now asks for polite form; A1u3
  articles: un/le/la collègue all possible -> stylo/n'importe
  lequel; A2u7: elle est couchée also correct -> option est
  replaced), one malformed quiz (A1u10 double est-ce que in the
  correct answer), and two misleading explanations (found35 A1
  impératif why claimed ouvrir is an -er verb — it conjugates like
  one; found35 C2 passé antérieur called plus-que-parfait
  «الماضي الأقرب», which implies passé récent).
- Dialogues/reading: units 1/3/6/9/12 dialogue + reading read in
  full at every level — natural French, FR/AR meanings match, no
  Arabic inside French strings anywhere (programmatic check, 0
  hits), reading length grows A1 51-68 words to C2 109-127, A1u6
  price arithmetic correct. No changes.
- Library: 270 texts confirmed (A1/A2/B1 42 each = 16 stories/14
  conversations/12 readings; B2/C1/C2 48 each = 18/16/14). Grading
  monotonic: mean length 147.9 words (A1) to 542 (C2), mean
  sentence 8.1 to 19.4 words. All 828 comprehension questions have
  a valid answer index and distinct options (programmatic). 18
  texts read in full (story+conversation+reading per level):
  questions answerable from the text with one correct option.
  Fixed: heroine Lina was rendered ليلى (Laylā) in two A1 items
  (13+4 occurrences) -> لينا; Leïla items untouched; en.js keys
  mirrored and EN value "Lily" -> "Lina" (7 occurrences). No
  U+FFFD anywhere in the repo.
- Expressions/slang/culture: all 192 culture idioms, 48 culture
  notes and 96 slang entries read; register labels sound (en
  revanche as رسمي accepted). Wrong facts fixed: Mali note claimed
  French is still the official language — Mali's 2023 constitution
  (art. 31, promulgated 22 July 2023) made the 13 national
  languages official and French a working language
  (constituteproject.org/constitution/Mali_2023;
  azertag.az/en/xeber/mali_drops_french_as_its_official_language-2707432);
  huitante is not pan-Swiss — Vaud/Valais/Fribourg only, Geneva/
  Neuchâtel/Jura say quatre-vingts, septante/nonante general in
  Romandie and Belgium, Belgium keeps quatre-vingts
  (numbersinfrench.com/numbers-in-swiss-french). Also coup de cœur
  example gender (عجبتني القرية) and se mettre à gloss (no
  «فجأة» — suddenness is se mettre soudainement à). Québec
  déjeuner/magasiner, Haiti first independent republic in Latin
  America, and verlan items verified as stated.
- Foundation: A1 alphabet/numbers 0-100/greetings checked. Letter
  G gloss was wrong for Egyptian readers (جي = /g/, French G name
  is /ʒe/) -> «ژي (صوت ژ، زي J بس أقصر)». A1u5/u9 vocab: argenté
  gender مؤنث -> مذكر (runtime only backfills —/جمع, so the wrong
  gender displayed); midi gloss/gender fixed (الضهر, مذكر). Audio
  refs verified against audio-map (20,063 entries): A/B/G/J, zéro,
  quatre-vingts, Bonjour!, Enchanté!/Enchantée!, Je suis égyptien.
- Curricula leftovers researched (official topic lists, indexes
  only, no textbook text copied). Provable mismatches found for
  p4/p5/m2/m3/a2/a3, so MF_CURR_NOTES now name the official book
  and state plainly that MF's 4 units are an original foundation/
  practice progression, not the book's units in order (same honesty
  pattern as round-22 s1; full book alignment would be a future
  content round, not a relabel, since unit contents differ):
  p4/p5 = Alex et Zoé (language schools); p4 term 1: Bonjour!
  Comment tu t'appelles? / Tu as quel âge? / Qu'est-ce que c'est?
  (fournitures, couleurs) / Qu'est-ce que tu fais?
  (fr.scribd.com/document/1041536039); p5 term 1: Qu'est-ce que tu
  prends au petit-déjeuner? / Quelle heure est-il? (vêtements,
  jours) (fr.scribd.com/document/1041536067). m2/m3 = Ensemble,
  apprenons le français, 3 modules/term; m2 term 1: Mes vêtements
  / Chez moi / Je prends le train pour Alexandrie, then Ma journée
  / Dans ma ville / Qu'est-ce que tu manges? (mozkratgahza.com/pdf/7063
  teacher-guide index; nezakr.net/edu/p/3226; cursati.com Bravo
  index); m3 term 1: Mes activités de loisir / Tu veux aller à la
  fête de la musique? / Je vais au restaurant, then Faire une
  recette de cuisine / Demain, il va faire beau / C'est mon ami, il
  est très sympa (nezakr.net/edu/p/3227). a2/a3 (Azhar, current
  system) share the ministry Club @dos plus 2 (citadins/
  photographes/lookés/décorateurs) and Club @dos plus 3
  (sportifs/gourmands/explorateurs/voyageurs) with general
  secondary (yamister.com/583;
  uaojalofc5.beacon.host/subject/2-sec-french/index.html; Azhar
  exam mlzma.mozkrty.com/pdf/6124). p6: no single official topic
  list verifiable (book varies by school type) — note says so and
  keeps MF units disclosed as original foundation. English
  translations of all 7 new notes added to en.js; Arabic-string
  changes mirrored into en.js keys so EN matching does not break.
- Lazy stamps bumped to ?v=192 for changed files only: en,
  library-a, culture, found35-a, found35-c, curricula114 (exam78/
  tasks84 stay ?v=191; core level files ride MF_BUILD). Verified:
  node --check on all changed files, minify-js.sh, budgets OK
  (app.min 359.9/368 KB, auth.min 29.4/30 KB, precache 595.0/610
  KB, 19,846 files, no new files), headless Chrome 390px smoke of
  15 changed routes (foundation A1/C2, culture, library A1 + story,
  curricula p4/p5/m2/m3/a2/a3, lessons A1/3, A1/9, A1/10, A2/7):
  0 page errors, 0 horizontal overflow, new G gloss and curricula
  book names rendered. Leftovers: p6 official list unverifiable
  (disclosed); p4-p6/m2/m3/a2/a3 MF units remain original, not
  book-aligned; a few EN dictionary values still carry machine-
  translation name errors (e.g. Layla) beyond the Lily->Lina fix.
  No build bump/commit in this round (parent decides).

## Round 24 — offline/PWA, import/export, dashboard math, storage, chat/video, first-load perf (2026-12-28)
- Offline/PWA (headless Chrome, server killed after warm cache — CDP
  offline emulation does not block SW fetches, so it was not trusted):
  warm home/lesson/library offline reloads, cached audio range
  (206 slices, suffix range, 416) and media-element playback all
  passed. Clear bugs fixed: (1) auth scripts and the desktop hero
  were fetched before the SW controlled the first visit, so a
  first-visit offline reload had no login/avatar, a broken hero
  (naturalWidth 0) and the profile route looped its skeleton
  forever — the page now re-fetches auth-config/auth.min and the
  hero actually in use through the SW once it controls the page
  (HTTP cache makes it ~free; precache budget cannot hold them),
  requests persistent storage, and the auth-wait route caps at ~5s
  into an honest unavailable message with retry; (2) a range
  cache-miss offline rejected the fetch instead of the honest 504
  other assets get; (3) slow HTML losing the 2.5s navigate race was
  thrown away — the cache-put now rides the network promise, so it
  still refreshes the cache in the background; navigate with no
  cached shell returns an honest Arabic offline page instead of a
  network error; (4) 404.html dropped from precache (SW never served
  it; navigate fallback is the shell) and check-budgets CORE updated
  to match. Cache caps verified: 135 stamped fetches settle at
  exactly 120 ASSETS entries, CORE untouched. Update flow: the
  version check ran once at load and was skipped entirely if an
  exam was locked then, while the new SW already claimed the tab
  (old JS lazy-loading new-build data). It now rechecks on return
  to the tab (60s throttle), reloads at once only when idle, and
  defers to the next navigation when an exam is locked or the user
  is mid-exercise (router applies the pending build, never
  mid-exam; once-per-build session guard, storage-denial safe).
  Verified: served build 193 to a build-192 tab -> exactly one
  reload, no loop; no reload during a running exam.
- Import/export: round-trip is exact (state incl. certificates,
  streak, plan, writing, lessonDone, XP-cap ledgers, pron, gameBest;
  only resetAt bumps for sync). Corrupt JSON, arrays, wrong-format
  and oversized files all fail honestly with state untouched;
  hostile values clamp (xp, done keys/scores, cert pct/date/name,
  SRS audio path, badges, streak, plan target). Fixed: a full-SRS
  export pretty-printed to 2.56MB, past the 2MB import cap — MF
  could not re-import its own backup. Export is now compact
  (1.53MB for 10,843 cards) and the import cap is 8MB (cleanState
  caps still bound everything); a future mfExport>1 file is refused
  with an update-first message instead of importing half-silently;
  imported pron stats are sanitized on write like gameBest already
  was; the confirm summary now also shows streak and certificates.
- Dashboard/plan/streak/badges (seeded states, reload each): streak
  today/yesterday alive, 2-days-dead 0, future lastDay clamped,
  undated 0; badge thresholds exact (xp 499/500, done 9/10, 35/36,
  72 + streak7) and stored badges stable across reloads (award
  once); dashboard numbers match seeded state (XP, 13/72, test
  rows, pron best, average of bests); plan math exact per level
  (A1 100h/17wk at 60minx6, A1->C2 1100h/184wk, remaining-work
  per-level hours, target-below-level clamp with notice, finish =
  today + weeks*7, fractional perWeek stored); dashboard pace
  on/behind correct against baseline at 14 days. No XP-level or
  weekly-goal system exists beyond badges/plan pace — nothing to
  fix there. No changes needed in this scope.
- Storage pressure: filling localStorage to quota made plan+XP
  toasts claim success while nothing saved (reload lost the plan,
  silently). store.set now reports failure and save() warns once
  per session (immediately and again after 3.2s, since the +XP
  toast overwrote the first warning), pointing at export; a later
  good save re-arms the warning. Storage-denied (localStorage
  getter throws): profile route crashed into the router error page
  via unwrapped reads in waitForAuth/certificateName/profile bio —
  all wrapped; home/dashboard/lesson/plan/profile now render with
  0 errors, as does setItem-throws private mode.
- Chat/video/graduates (fake MF_AUTH + fake RTC/media, client only;
  no Firestore rules change, nothing to publish): CRITICAL — an
  answered outgoing call never left 'calling', so the 45s ring
  timer killed connected calls with a "no answer" toast and an end
  signal. Answer/ontrack/connection-state now mark it connected.
  Also fixed: joining had no timeout (45s now, with cleanup+toast);
  ICE arriving before its offer (clock skew/glare) was dropped —
  candidates are buffered per session and drained on join/answer;
  a second offer during a call rang out — it is declined at once;
  switching conversation/status mid-call sent no end signal (and
  would have sent it to the newly selected conversation) — cleanup
  now ends the call to the old conversation; a generation guard
  invalidates stale async start/join (glare during camera prompt,
  navigate mid-setup) so a superseded attempt cannot kill or
  hijack the live call; join button re-enabled on cleanup.
  Transitions verified with the fake: pending-for-me first, unread
  = pending-incoming + approved-other-newer (2 dots + header count,
  own-last-message read), approve/cancel/report/block all dispatch
  correctly, mark-read on open. Rules re-read: status transitions,
  message/signal creation and block/report are participant- and
  state-bound as intended. auth.js: a block whose status stamp
  fails after the block doc lands no longer reports the block as
  failed (rules already stop messages/signals). Leftovers (not
  fixed): watchContacts limit(100) without orderBy can miss a
  pending request past 100 contacts (orderBy needs a composite
  index created in the console); messages show latest 200 with no
  earlier-history paging; duplicate contact requests are only
  client-checked (two-tab race); reports are not deduplicated.
- First-load performance (local headless, gzip server; PageSpeed
  API retried once, still 429 RESOURCE_EXHAUSTED quota — no PSI
  numbers claimed): mobile 390px Slow-4G + 4x CPU first load was
  FCP/LCP ~0.99s, DCL ~2.0s, 230KB transfer / 9 requests; after
  the round FCP ~0.76s, LCP ~0.93s, 228KB (single-run local
  numbers, fonts unreachable in the sandbox so font bytes are not
  in either figure; font CSS is async display=optional). Desktop
  LCP ~0.41s, 269KB (1600w hero). Repeat visit FCP ~0.08-0.13s,
  ~32KB. Safe wins only, no design change: logo-mf-book-sm.png
  resized 176->144w (still 2x its largest 72px display size,
  22.8->19.1KB, also shrinks precache) and low-priority preloads
  for data/meta.js + js/app.min.js so they download in parallel
  with the render-blocking CSS without competing with the hero.
  Render-blocking CSS (120.8KB raw / ~24KB gz), app.min.js
  (362.8KB / ~114KB gz) and the 4 font families are the remaining
  weight; splitting any of them is a design/architecture decision,
  not done here.
- Verified: node --check (app, auth, sw), minify-js.sh, budgets OK
  (app.min 362.8/368 KB, auth.min 29.5/30 KB, precache 592.6/610
  KB, 19,846 files, no new files, no lazy data changed so no stamp
  bump), headless Chrome 390px smoke of 23 routes (0 page errors,
  0 horizontal overflow) plus the offline/import/state/storage/
  chat/update suites above, all 0 errors. No build bump/commit in
  this round (parent decides).

## Round 25 — visual/design audit, screenshots all surfaces (2026-12-28)
- Method: headless Chrome (local server), 29 surfaces (home, level
  A1/C2, lesson menu + vocab/grammar/exercises sections, curricula
  track/grade/unit, library shelf/text, pronunciation sentence+free,
  profile, settings, graduates, exam, exams, dashboard, dictionary,
  search, games, grammar, conjugation, placement, plan, review) x
  360/390/768/1280px x light+dark = 232 viewport screenshots in
  /tmp/r25/shots/ (not repo), each with a programmatic audit:
  horizontal overflow, elements beyond viewport, clipped text, tap
  targets <40px, contrast (direct-text, color-mix aware), font-size
  census, broken images, bidi direction, interactive overlap, page
  errors. Plus 10 extra surfaces at 390 (lesson C2, culture, sounds,
  foundation, practice, test, about, developer, levels, messages),
  motion checks and full-page 390 shots. Result before fixes: 0
  horizontal overflow, 0 beyond-viewport, 0 clipped, 0 broken images,
  0 bidi violations, 0 page errors in all 232 combos; type hierarchy
  sane (h1 21-27px mobile, body 16.5px, min text 10.9px brand small
  print only). Dark mode readable on every surface, no light-only
  cards. Motion: theme disc/ring reveal completes with no overflow,
  reduced-motion emulation gives instant flip (no disc), 0s
  transitions and visible reveals; button :active scale present with
  reduced-motion opt-out. No drawer exists (stage 151, gear opens
  settings).
- Clear defects found and fixed (CSS only, appended round-25 block in
  css/style.css, minified; no identity change, no new clutter):
  (1) lesson title squeezed into a narrow 3-line column beside its
  pills on phones (flex row anonymous text item) — pills now wrap
  under a full-width title; (2) vocab/dictionary audio label+control
  pairs were ungrouped flex items, so the second label sat on row 1
  while its control wrapped to row 2 (all widths) — grid pairs now
  keep each label with its control; (3) curricula grade/unit eyebrow
  reused the navy-hero gold #f3c96b on the light page (1.45:1) — now
  the theme gold token off-hero; (4) contrast: status-pill "ابدأ من
  هنا" 4.23:1 in light darkened, dashboard reset button white on
  dark-theme --bad #f87171 (2.77:1) now #991b1b in dark; (5) tap
  targets: header theme/gear 38px -> 44px (360 header still fits, 0
  overflow), inline links measured 20-27px (dictionary lesson links,
  plan roadmap/routine links, dashboard level + placement links,
  lesson plan link, level unit title links, muted-paragraph links)
  now >=40px; (6) level meta icon centered against the multi-line
  first item floated mid-paragraph — aligned to first line;
  (7) conjugation tense buttons centered as label+pill units;
  (8) tabular numbers on stats/percent/exam bar/lesson progress.
- Re-verified after fixes (SW unregistered first — it served the old
  CSS): fixed surfaces re-screenshotted light+dark at 390
  (/tmp/r25/shots/fixed-*.png), contrast flags cleared on
  curricula/level/dashboard (remaining home/library flags are white
  text over hero photos, visually verified), small-tap counts 0 on
  home/lesson/dictionary/curricula/level/dashboard/conjugation,
  390px smoke of 23 routes: 0 page errors, 0 overflow.
- Leftovers (not defects / not changed): stretched-card link overlaps
  its card buttons geometrically on curricula/levels (buttons remain
  the top layer, standard pattern); exam intro is a long text wall
  (content, redesign would risk identity); settings options stack
  full-width by design; pronunciation dialogue dash sits at the line
  end in RTL (cosmetic); full-page screenshots blank the
  content-visibility sections (capture artifact, viewport shots
  fine); login modal could not be opened headless (auth CDN
  unreachable in sandbox) — profile/graduates signed-out states were
  screenshotted instead.
- Budgets: css min 121.8/126 KB, app.min unchanged 362.8/368 KB,
  precache 593.6/610 KB, 19,846 files, no new files, no JS/data
  change so no stamp bump. No build bump/commit in this round
  (parent decides).

## Round 26 — security/privacy audit (2026-12-28)
- Repo secret scan (git grep over js/html/md/json/py/sh/rules/xml/txt
  + full-history filename scan): only hit is the Firebase web apiKey
  in js/auth-config.js (public project identifier by design, access
  gated by Auth + Firestore rules) and the public OAuth client id.
  No tokens/passwords/private keys/.env ever committed. Personal data:
  developer name/socials/WhatsApp are the intended public footer info;
  the developer login email is hard-coded in js/auth.js (DEV_EMAIL)
  and firestore.rules (isAdmin) — visible to anyone reading source.
  Leftover: swap email -> Firebase UID in both places (needs the UID
  from Firebase console > Authentication; transition is safe because
  old rules check the token email, new client would check uid).
  FIXED: repo had no .gitignore at all — added one (.env*, *.pem/key/
  p12/keystore, credentials/service-account json, .wrangler/,
  node_modules/). +1 file (19,847/20,000).
- Headers live (curl -I): HTML 200 max-age=0 must-revalidate; HSTS
  1y includeSubDomains, nosniff, Referrer-Policy
  strict-origin-when-cross-origin, X-Frame-Options SAMEORIGIN,
  Permissions-Policy camera/mic self + geo/payment off, CSP
  Report-Only (unchanged, per instruction). data/js stamped files
  immutable 1y, audio 30d, sw.js no-cache, 404 no-store — all as
  _headers intends. FIXED in _headers: Permissions-Policy now also
  usb/bluetooth/serial/hid/midi/display-capture/xr-spatial-tracking
  off; X-Permitted-Cross-Domain-Policies: none. COOP deliberately
  NOT added (same-origin would sever the Google sign-in popup opener
  channel; same-origin-allow-popups needs a real-phone login test
  first — noted in _headers). CF default ACAO:* on static files is
  fine (public content, no credentials).
- Firestore rules full re-read (all 8 collections + catch-all deny):
  owner/admin/verified/developer/graduate logic sound — no
  self-verify, self-developer or self-graduate (owner writes pin
  verified/developer to existing values; graduate create/update
  forces status pending + verified public doc; admin approval is the
  only path to approved). Chat participant-only reads/writes,
  approved-status gate for messages/signals, block checks both ways
  on create/message/signal, contact transitions restricted to
  decision fields with role checks, inbox stamps participant-only
  with own-read-stamp/forward-only rules, report create requires
  both uids be participants of the named request, notFuture bounds
  (+5min) on all client timestamps, field whitelists + type/size
  caps everywhere. FIXED (NEEDS CONSOLE PUBLISH — parent/mo):
  (1) photoOk() allowlist — every photo field (mf_public, mf_users,
  mf_verify_requests, mf_graduates, contact requester/graduate)
  now accepts only '' / data:image/(jpeg|png|webp|gif);base64,… /
  https://*.googleusercontent.com/… (was: any string to size cap;
  rendering already allowlisted, storage now matches; client only
  ever writes conforming values, so no breakage before/after
  publish); (2) status enums on mf_verify_requests and
  mf_graduates (pending/approved/rejected — was any string);
  (3) mf_reports admin update may touch ONLY status/resolvedAt
  with resolvedAt notFuture (was: admin write could rewrite
  reporter/reason/details). Regex unit-checked locally (accepts
  canvas data: + lh3 googleusercontent, rejects javascript:,
  evil.com, data:text/html, svg data:, lookalike host); braces
  balanced. No rules emulator in sandbox — syntax is conservative
  (same constructs already in file).
- Client XSS re-scan: esc() covers name/bio/tip/intro/message text/
  lastMessageText/contact link/uid in every innerHTML template
  (profile, public profile, graduates, admin lists, messages);
  avatar allowlist identical in app.js profileAvatarHTML and
  auth.js safePhoto (data:image or googleusercontent only,
  referrerpolicy=no-referrer) — no tracking-pixel/javascript:/
  data:text/html path; graduate contact links host-allowlisted in
  both render sites + rules; all target=_blank carry rel=noopener
  (noreferrer on graduate contact); no eval/new Function/
  document.write; hash params never decodeURIComponent'd and never
  reach location.href/assign (no open redirect; uid/request-id
  hash segments cannot contain '/' by construction); certificate
  name esc()'d in the input value, canvas fillText only, share
  text excludes the name, filename fixed. SW caches same-origin
  GET only, /__/auth/ excluded, cross-origin (Firestore) untouched.
- Privacy: email exists only in owner-only mf_users doc + the
  DEV_EMAIL check above; never in mf_public/graduates/contact/
  reports, never rendered. No analytics/tracking code (no
  gtag/GTM/hotjar/clarity/plausible/sentry/measurementId).
  Third-party requests inventory: Google Fonts (css2 + gstatic
  font files, disclosed), Firebase SDK from gstatic + Auth/
  Firestore googleapis (only after sign-in intent / account
  surfaces), GIS accounts.google.com (login modal only), Google
  STUN for WebRTC video (media peer-to-peer, no TURN relay),
  speech recognition to Google in Chrome (disclosed), social
  links click-only. FIXED dishonest privacy wording: page claimed
  name/photo "مش بنشاركهم مع حد" while mf_public is world-readable
  — now says progress is private, name/photo/bio are public on the
  profile, email never shown; "مفيش تتبع" narrowed to "مفيش
  إعلانات ولا أدوات تتبع من MF" (fonts/hosting are third-party).
  Account-deletion wording already matched deleteAccount()
  (public/verify/graduate/private docs + Auth user deleted;
  messages stay with the other participant, disclosed).
- Auth flows: signOut clears customPhoto/signedIn/displayName/
  isDev/bio (progress stays local by design for guest continuity;
  mf.lastUid kept only as partition marker). Account switch clears
  state/pron/gameBest/srsDir/srsDone(+day)/bio before sync;
  FIXED: direct switch (no sign-out) now also drops the previous
  account's cached photo. Mid-flight account-switch guards present
  in loadPublicProfile/syncProgress. Admin UI gated on real
  isDev(authUser) (not the mf.isDev localStorage flag, which
  nothing reads for gating) and every admin action re-checks
  isDev client-side AND isAdmin() in rules — no client-only check.
- Tests: minify-js.sh run; node --check app/auth + minified OK;
  budgets OK (app.min 362.9/368 KB, auth.min 29.5/30, css
  121.8/126, precache 593.7/610, 19,847 files). Headless 390px
  smoke (CDP Fetch-intercepted local files, sandbox has no
  network): home/privacy/profile/graduates/levels/developer/
  u/messages/settings/about — 0 page errors, 0 overflow, new
  privacy wording rendered. No data change, no stamp bump.
  No commit/build bump (parent decides). Rules changes above need
  Firebase console publish to take effect.

## Round 27 — vocabulary data integrity audit (2026-12-28)
- Method: automated pass over ALL effective vocab entries (core 72
  units with parts/sample overrides applied as loadCore does + deep),
  plus curricula (48 units/584 entries), culture idioms (192), slang/
  register (96), deep phrases/dialogue/reading (720/720/72), EN dict.
  Before fixes: 11,427 entries; cumulative unique French forms
  1050/2132/3120/5077/8698/10881 — site claims (1050/2130/3112/5071/
  8660/10843) had drifted. No missing fr/base/ar/ipa/ex/exAr anywhere
  (10 number entries carry digit meanings, intended); no TODO/
  placeholder/Latin garbage in meanings (6 legitimate Latin terms:
  ATM/DNA/RNA/ABBA/vous/en aveugle). IPA present on all, plausible
  charset only (optional-schwa parens, Aufhebung ʊ/ŋ kept); 5 ASCII
  /r/ fixed to /ʁ/ (riz in parts, enfouir, dépeindre, accélérateur,
  combattre).
- Gender/article: article-vs-gender mismatches 109 -> 0. 106 plural
  les/des entries labelled singular مذكر/مؤنث now جمع مذكر/جمع مؤنث;
  wrong ones corrected: les soldes جمع مذكر, les promesses…
  جمع مؤنث, les qualia جمع مذكر, la majoration… مؤنث (was جمع مؤنث),
  le cas échéant مذكر. Core wrong genders fixed: l'acte de naissance
  مؤنث->مذكر (B2 deep already مذكر); verb/adverb entries no longer
  gendered by their object (pleuvoir, prévoir, en effet, évidemment,
  faire une présentation, vérifier une information, respirer
  profondément, mettre de l'argent de côté, changer de vie, défendre
  une idée -> —). Remaining same-lemma gender differences are all
  — vs correct value, and every l'/جمع case is covered by the runtime
  GENDER_FIX table (77/77, 47/47, 0 uncovered); poste/critique d'art
  m/f pairs are distinct senses, kept.
- Duplicates: 19 exact duplicates within a unit (12 core+deep,
  7 deep+deep: B2 réforme/opposition/majorité/inflation/concurrence/
  crise économique/faillite/pouvoir d'achat/philosophie/carte
  d'électeur, C1 terrain d'entente/perception/inconscient/
  refoulement, C2 rasoir d'ockham/regard d'autrui/expansion de
  l'univers/trait d'esprit/sondage d'opinion) — deep copies removed.
  Entries now 11,408 (A1 1050, A2 1166, B1 1083, B2 2090, C1 3731,
  C2 2288); unique forms unchanged 10,881. Claims updated to exact
  recomputed numbers: LEVEL_HOURS cumulative unique
  1050/2132/3120/5077/8698/10881, home 10881, LEVEL_VOCAB, README
  (11,408 entries / 10,881 unique). Dictionary header renders the
  live count (verified 11408).
- Examples: stem heuristic flagged 89; 67 are conjugated/feminine/
  plural forms (correct). 22 true mismatches fixed: A2-12 deep
  pronoun-only examples (appartement…préavis, several with wrong-
  gender Arabic pronouns) and A2-5 taille — replaced with sentences
  containing the word, chosen from existing recorded audio-map
  sentences so audio stays recorded, with new Arabic translations
  (+EN entries).
- Audio: word + example audio resolves to a recorded file/sprite for
  11,408/11,408 entries at every level (0 TTS fallback, 0 broken
  refs); audio-map 20,063 entries, 0 broken files, 0 bad sprite
  ranges; curricula vocab 584/584 recorded.
- Deep dialogue/reading/phrases gloss alignment: 0 missing glosses;
  length-ratio outliers all legitimate short replies. Idioms 192
  (32/level, 0 dup, examples use conjugated forms), slang 96 with
  register on all (عامية 46/محايد 31/رسمي 19); spot-checked A1/B2/C2
  dialogue+reading and idiom/slang samples — aligned.
- EN dictionary: 10,987 unique Arabic meanings, exact EN hit for all
  but the 10 digit meanings. Name scan found لينا mistranslated as
  Layla/Leila in 4 sentences — fixed to Lina. 110 override entries
  appended to data/en.js: sampled + egregious beginner meaning fixes
  (garlic press, filter bubble, culture shock, shoe sole, mosque…),
  10 missing meanings, 22 new A2 example translations. Leftover:
  EN meanings are machine-translated and still contain many weak
  renderings (566 verb meanings start with a pronoun, e.g. "He
  asks."); a full human re-translation pass is beyond one round —
  sampled/egregious ones fixed, rest honestly left.
- Curricula: 48 units, 584 vocab, 0 missing Arabic, 0 within-unit
  duplicates; 72 repeats across grades are spiral revision with
  consistent meanings (tableau سبورة/لوحة both valid); article vs
  main-site gender conflicts only epicene une artiste/une élève
  (valid). Curricula vocab carries no IPA/gender fields by design
  (fr+ar+audio UI); audio 584/584 recorded.
- Stamps: deep-a1/a2/b1/b2/c1/c2 and en.js -> ?v=196 (changed lazy
  files only). Core a2/b1/b2 + parts/s2-a1a ride the ?v=MF_BUILD
  stamp (parent build bump covers them).
- Tests: minify-js.sh; node --check app/app.min + all changed data;
  budgets OK (app.min 362.9/368, auth.min 29.5/30, css 121.8/126,
  precache 593.7/610, 19,847 files, no new files); headless Chrome
  390px smoke home/level B2+C1/lesson A2-12+A2-5+B2-1+C1-7+B1-12/
  vocab/curricula — 0 page errors, 0 overflow; deep-vocab steps
  opened and new examples/gender chips verified rendered; dictionary
  shows 11408. No commit/build bump (parent decides).

## Round 28 — exercises/skills/EN-meanings/phonetics/certificates (2026-12-28)
- Exercises: automated pass over 2,577 lesson-bank items (72 units:
  bespoke 12–15/unit, grammar quiz, deep exercises, reading-comp,
  practice31 drills, gram75, found35) + 32,400 simulated generated
  exam items (listening doc/order/TF-justify, reading doc/TF-justify/
  sentence-matching). 0 empty prompts, 0 duplicate options, 0 invalid
  answer indices, 0 missing explanations; 1,310 fill-blank (10
  multi-blank, all solvable), 144 typed-input (accept list + why on
  all), 72 listening (audio word = answer on all), gender/meaning
  questions cross-checked against vocab tables (synonyms only).
  No true ordering/matching lesson type exists; ordering = first/last
  sentence listening, matching = sentence completion (unique tails,
  reconstructable) + memory game. FIXED: 2 deep exercises duplicated
  the same unit's bespoke item verbatim (B1-3 subjonctif, B1-6 futur
  antérieur) — replaced with new variants; A1-3 answer now
  «une professeure»; latent generated-lesson gender question was
  unsolvable for A1-6/7/8 (no gendered vocab) — now skipped there
  (all 72 units currently use bespoke sets). Leftover: correct option
  is the unique longest in 47.2% of MC (length cue; options are
  shuffled, distractor rewrite is a content round of its own).
- Skills per lesson: all 72 units have core dialogue (8 lines),
  reading (57–119 words avg by level) + Arabic, writing prompt+model,
  deep dialogue (10 lines, listening + dictation steps), deep reading
  (124–255 words) + Arabic, RC questions, phrases, tasks84 production
  (216 tasks, all prompts+models, model word counts in range).
  Objective/explain/writing/reading/dialogue/deep texts are 72/72
  unique — no template filler. Instructions clear Egyptian Arabic.
  Fusha sample (15 strings): meaning preserved overall; FIXED lexicon
  gaps (من غير ما→دون أن, تبص على→تنظر إلى, دوس تحقق→اضغط تحقق,
  بالظبط→بالضبط, ودنك→أذنك, +7). Known Fusha limits remain
  (عايز person ambiguity, تاني again/other). EN sample: UI/lesson
  list translate (headless verified, LTR), but effective
  objective/explain/writing-prompt/grammar-when/form texts (360
  strings, ~100k chars, parts overrides) are NOT in en.js — EN mode
  shows fragment MT there. Honest leftover: batch-translate by level
  in coming rounds; base-template versions in dict do not cover them.
- EN meanings: 305 pronoun-start core+deep vocab meanings fixed via
  appended overrides in data/en.js (263 hand-written incl. egregious/
  profane MT: déconner, banaliser, le tiers, la cantine, le meurtre,
  tenir à quelqu'un…; 42 safe auto infinitive transforms, sample-50
  verified, 2 auto bugs caught: dies→die, second-verb agreement).
  Pronoun-start vocab meanings 305→1 (force est de constater, correct
  as-is). Keys are vocab meanings only; UI strings untouched.
- Phonetics: SOUNDS examples/IPA/liaison/nasal sets verified correct;
  ill now «غالبًا ي» (ville/mille exception), /y/ tip now rounded-lips
  articulation. Alphabet FIXED misleading letter names: G ژه vs J جي,
  P پيه (voiceless, was same as B), Q كو مضمومة (was /ku/), V فيه.
  Pronunciation sound tips checked accurate for Arabic speakers.
- Certificates headless (390px, seeded B1 87% dated 2026-11-15):
  level page shows saved cert, PNG download works (1600×1131,
  184,558 bytes), canvas visually verified name/level/score and
  ORIGINAL date kept on re-download (15 novembre 2026), share text
  French with no URL, internal/non-official disclaimer on cert.
  Saved-certs list is in signed-in profile; guests re-download from
  the level page.
- Stamps: en.js, found35-a, deep-b1 -> ?v=197 (changed lazy files);
  parts/s2-a1a rides MF_BUILD. Tests: minify-js.sh; node --check
  app/app.min + changed data; budgets OK (app.min 363.3/368,
  auth.min 29.5/30, css 121.8/126, precache 594.1/610, 19,847 files,
  no new files); headless Chrome 390px home/level B1/profile/lesson
  B1-3+B1-6+A1-3+A1-1(EN)/foundation A1/sounds — 0 JS errors
  (3 external tunnel failures, sandbox has no network), 0 overflow.
  No commit/build bump (parent decides).

## Round 29 — EN lesson texts A1–B1 / MC length cue / Fusha / search (2026-12-28)
- EN lesson texts: effective objective/explain/writing-prompt/grammar
  when+form strings re-extracted after parts/sample overrides: 360
  total, 355 missing from en.js (~99k chars). Hand-translated all
  A1+A2+B1 (175 strings, appended as exact-key overrides in
  data/en.js, stamp ?v=198) plus EN for 29 trimmed bank answers.
  Re-extraction: A1/A2/B1 missing 0/0/0; remaining exactly 180
  strings (B2 60 + C1 60 + C2 60, 59,616 chars) for next round.
  Headless EN lesson sections A1-2/A2-1/B1-3/B1-12 render full
  English objective ("By the end of the unit…"), LTR, 0 Arabic
  chars in the open section, 0 overflow.
- MC length cue: generated questions already symmetric (~23.4%
  unique-longest over 24,000 simulated vocab/listening items, since
  the answer is drawn from the distractor pool); optsFor now prefers
  length-similar distractors from a 24-candidate random set with
  jitter, and conjugation/curricula-quiz/exam78 builders route
  through it (exam78 stamp ?v=198). Simulation after: unique-longest
  20.0%, unique-shortest 13.4%, length-rank 23.8/28.7/27.4/20.1
  (no middle-length collapse), answer position uniform, 0 duplicate
  options, 0 missing answers. Bank: 2,379 items, unique-longest
  47.2% -> 46.6%; egregious (>2x longest distractor) 288 -> 260
  after trimming 33 answers where wording could shorten without
  meaning change (slash alternatives, redundant qualifiers; options
  only, vocab/reading/explain untouched, sample-checked). Remaining
  egregious are mostly reading-comp detail/list answers and
  definition answers where trimming would change meaning — left.
- Fusha: converted all A1+C1 lesson strings (1,128: objective/
  explain/writing/grammar/dialogue/reading/examples/mistakes/
  exercises). Fixed broken conversions: عشان/علشان لأن->لكي
  (purpose), بس فقط->لكن with مش بس->ليس فقط, إيه ما->ماذا with
  إيه اللي/معنى phrases, يعني أي->يعني (re-conversion bug).
  Engine: optional و/ف clitic prefix (ومش/وكمان/وإيه never
  converted before) and Arabic-letters-only boundary (؟/، blocked
  conversion; diacritics still block, تمامًا intact; وحدة/وزير/
  وديعة/فيلم false-positive sample clean). ~110 frequent leftover
  entries added (بنقول/بنستخدم/بياخد/احنا/إنت/كام/مين/لما->عندما…;
  a few low-frequency ones dropped again for the app.min budget).
  Headless Fusha A1-2/C1-1 converted (ستستطيع تصف/تتحدث، وأيضًا،
  عندما يعني), no ومش left; Egyptian default re-verified unchanged
  (هتقدر توصف…/خد بالك). Known limits remain: syntax stays
  Egyptian-order in places (ستستطيع تصف), عايز person ambiguity.
- Search: sample queries Arabic/French/English over 11,408 words +
  1,488 phrases. English returned 0 (coffee/school/house/love) —
  dictIndex now indexes the EN meaning when en.js is loaded
  (word-boundary scoring, a/the/period normalised so merci does not
  match commercial), and site search lazy-loads en.js on a Latin
  no-result query in AR mode. Relevance: ال+query and Arabic
  word-boundary bonuses (بيت->la maison first, كتاب->le livre
  first); duplicates removed from results (maison/livre repeats,
  dup-in-top-30 now 0 on all samples; browse-all unaffected).
  coffee/school/book/cat/love now top-hit correctly; house still
  tops بيت شعر items (la maison EN meaning is "Home" — synonym gap
  left). Keyboard: ArrowDown input->first result link, ArrowUp/Down
  move between result links (headless-verified), Tab order natural.
- Stamps: en.js, exam78, deep-a1/a2/b1/b2 -> ?v=198; parts ride
  MF_BUILD. Tests: minify-js.sh; node --check app/app.min + all
  changed data; budgets OK (app.min 367.8/368 KB — tight, Fusha
  lexicon is the cost; auth.min 29.5/30, css 125.6/126, precache
  602.4/610, 19,847 files, no new files); headless Chrome 390px
  home/lesson A1-2 AR+EN+Fusha+EG, EN A2-1/B1-3/B1-12, Fusha C1-1,
  search coffee + arrow keys — 0 page errors, 0 overflow.

## Round 30 — EN lesson texts B2–C2 / app headroom / search synonyms / settings (2026-12-28)
- EN lesson texts: hand-translated the remaining 180 effective
  objective/explain/writing-prompt/grammar when+form strings
  (B2 60 + C1 60 + C2 60, 59,616 Arabic chars) as exact-key
  overrides in data/en.js (stamp ?v=199). Re-extraction over all
  360 lesson strings: missing 0 at every level A1–C2. Headless EN
  lessons B2-1/B2-12/C1-1/C1-12/C2-1/C2-12: goal + writing
  sections full English (0 Arabic chars), grammar when/form
  English, LTR, 0 overflow, 0 page errors. Honest leftover:
  grammar example translations, mistake/quiz explanations inside
  the grammar section are still Arabic in EN mode (outside the
  180-string scope); EN meanings overall remain partly MT.
- en.js size: the 180 keys+translations (+165 KB) would have
  broken the 5,300 KB data cap, so 763 dead entries were dropped
  (641 keys overridden by a later chunk + 122 overridden by this
  round) and objects re-serialised compactly. Verified against
  git HEAD: 0 keys removed, 182 added (180 lessons + 2 sound
  toasts), 110 changed (the synonym fixes below), everything else
  byte-identical values. en.js 5,260.8/5,300 KB.
- App headroom: Fusha lexicon (518 entries, ~15 KB) moved out of
  js/app.js into existing lazy data/extra.js as window.MF_FUSHA
  (stamp extra ?v=199), loaded via ensureFusha() only when Fusha
  is selected/persisted; extra also dropped from idle preload so
  Egyptian default never fetches it on first load (headless:
  EG home loads neither extra.js nor en.js; Fusha lesson loads
  extra.js?v=199 and converts). 62 identity/duplicate lexicon
  entries dropped (456 kept): conversion equivalence vs the old
  lexicon = 0 diffs over 19,397 corpus strings (app + lesson
  parts + all vocab meanings, 2,027 changed by conversion).
  app.min 367.8 -> 354.5/368 KB, precache 602.4 -> 589.1/610 KB.
- Search synonyms: 124 EN meaning overrides for top beginner
  words (house/home, table, train, garden, head, sky, snow,
  family, friend, child, day/today, evening, telephone/phone,
  flower, fire, hour, eye, music, film, happy/sad/hot/cold and
  ~55 verb glosses to infinitive form), fixing egregious MT
  (الترابيزة "The dust", القطر "Cats", الجنينة "The fetus",
  الراس "Race", السما "The poison", التلج "The clutch",
  العيلة "Empty"). dictIndex now matches EN slash-synonym
  segments and to/a/the prefixes as whole segments (word-boundary
  safe: merci still does not match commercial); voiture gets a
  code-side "car" segment because العربية must stay "Arabic"
  (settings language name), and Arabic Fusha synonyms سيارة/
  قطار match voiture/train. 12 competing exact-segment meanings
  narrowed (foyer, parc, idée, clair, salle, siège, sol, soir,
  emploi, chariot, ouvert, fauteuil). Simulation over 11,408
  words, 151 EN/AR/FR sample queries: top hit correct on all
  except bonjour (phrase-only, not a vocab word); "car" tops the
  French conjunction car (= because, exact French) with la
  voiture second — kept, French exact match wins by design.
  Headless site search (AR mode): house/train/garden/snow/
  family/phone/see/coffee/school/بيت/سيارة/قطار/maison/
  voiture/café all top-hit correctly.
- Settings disclosure rows audit (360px, AR/EN/Fusha/dark):
  interactions, one-open-at-a-time, collapse-on-pick, persistence
  (theme/muted/explain/sitelang across reload) and 0 overflow
  verified headless. FIXED clear defects: (1) Fusha lexicon
  converted the site-language value العربية -> السيارة (car) —
  that row is now data-no-fusha, label stays العربية;
  (2) disclosure toggles had no accessible name (value only) —
  aria-label "Setting: value" on all four, updated on pick;
  (3) Escape now closes an open row and returns focus to its
  toggle; (4) EN toasts for explain/sound showed MT garbage
  ("Explain to the hospital") — exact overrides added;
  (5) developer name in the settings row was machine-translated
  in EN mode — now skipped like the profile name, and its dict
  entry corrected to Mahmoud Essam Salah. Left: شغالة/مقفولة
  stay Egyptian in Fusha mode (lexicon entries would break
  door/female-worker senses elsewhere); explain row remains
  visible in EN mode (choice persists and applies back in AR).
- Stamps: en.js, extra.js -> ?v=199 (changed lazy files only);
  app.js rides MF_BUILD (parent bump). Tests: minify-js.sh;
  node --check app/app.min/en/extra; budgets OK (app.min
  354.5/368, auth.min 29.5/30, css 125.6/126, precache
  589.1/610, 19,847 files, no new files); headless Chrome
  390px EN lessons B2/C1/C2 + EG home + Fusha A1-2 + search,
  360px settings AR/EN/Fusha/dark — 0 page errors, 0 overflow.
  No commit/build bump (parent decides).

## Round 31 — EN grammar A1–B1 / CSS headroom / videos / audio / images (2026-12-28)
- EN grammar section: extracted all 577 effective unit grammar
  strings (examples/mistakes/quiz why, base+parts overrides).
  Before: exact EN keys A1 9/97, A2 0/96, B1 0/96, B2 1/96,
  C1 0/96, C2 0/96. Hand-translated the 280 missing A1+A2+B1
  strings + 4 grammar-reference quiz notes (found35/gram75 A1/B1)
  as exact-key overrides in data/en.js (stamp ?v=200); fixed 9
  existing MT values in place (Arab->Arabic, "With je end - e by
  B", التركيب "Installation"->"Structure", فعلا être وavoir
  "Indeed"->"The verbs…", common-mistakes heading). After:
  A1 97/97, A2 96/96, B1 96/96 exact, 0 Arabic chars in EN
  grammar sections A1-2/B1-12 headless. Remaining: B2–C2 unit
  grammar 287 strings (95+96+96) + 4 reference quiz notes
  (B2 x3, C1 x1); EN elsewhere still partly MT (e.g. breadcrumb
  fragments). en.js: 12 dead entries overridden by the round-30
  search chunk dropped (405 B); verified vs git HEAD 0 keys
  removed, 283 added, 9 changed. en.js 5,299.2/5,300 KB —
  only ~0.8 KB headroom: B2–C2 batch will need dead-key
  reclamation or a split, not a silent cap raise.
- CSS headroom: selector-usage scan over app/auth/index/data
  (488 classes; cov-stories/conversations/readings kept — they
  are generated as cov-${kind}). Removed 93 dead rules/trims
  (lesson-map/toc, feat/cta-band/split, explain-toggle,
  menu-dev/small, footer-groups, settings-dev card/subtitle,
  grad/lib-home-chips): css min 125.6 -> 119.2/126 KB
  (-6.6 KB, target <=123 met), precache 589.1 -> 582.9/610.
  Screenshots home/grammar/level/library/settings unchanged.
- Videos: all 72 present, h264 960x540 + AAC, 26.8–46.9 s
  (avg 37.9), 1.10–1.91 MB (avg 1.50, total 107.8 MB),
  285–376 kbps, moov before mdat (faststart) on all.
  preload="none", no autoplay anywhere; headless lesson video
  played (readyState 4, t=1.46 s). Subtitles are burned-in
  (FR karaoke + Arabic, frame-checked a1-1/c1-5); there is no
  <track>/subtitle stream — adding 72 .vtt files was not done
  (no-new-files rule); dialogue text sits beside the video.
  FIXED: lesson dialogue video had no poster (navy box) — now
  uses the same photo rotation as the level-page grid (12/12
  posters there). Posters are generic photos, not first frames.
- Audio sample: 300 clips (30 deep-vocab sprite clips/level
  A1–C2 + 60 exam sprites + 60 plain sentence mp3s),
  ffmpeg volumedetect: mean volume avg ≈ -16 dB every group
  (quietest clip -19.3 dB), no silent/very-quiet clips;
  silencedetect (-45 dB) on 60: max silence 0.34 s. 19 clips
  peak at -0.1..0.0 dB; astats on the three 0.0 dB clips:
  Flat_factor 0, Peak_count 2 (mp3 decode overshoot to
  +0.03..+0.60 dB, no flat clipping) — no regeneration, levels
  are uniformly normalised.
- Images: hero responsive (mobile 640w 42 KB preload, 800/1600w
  srcset), home library lazy + 480/800/1600w, study 480/800/
  1600w, meaningful alts, avatar alt="" decorative beside name.
  FIXED: library landing hero lacked the 480w candidate —
  added library-480.webp (29 KB) to its srcset. No CSS
  background images; big logo (129 KB) loads only for the
  certificate canvas.
- Stamps: en.js -> ?v=200 (changed lazy file only); app/css
  ride MF_BUILD (parent bump). Tests: minify-js.sh,
  minify-css.py, node --check app/app.min/en, budgets OK
  (app.min 354.7/368, auth.min 29.5/30, css 119.2/126,
  precache 582.9/610, 19,847 files, no new files); headless
  Chrome 390px AR home/level/library/settings + EN A1-2/B1-12
  grammar + lesson video — 0 page errors (only sandbox-blocked
  Google Fonts/Firebase loads), 0 overflow. No commit/build
  bump (parent decides).

## Round 32 — EN grammar B2–C2 complete / dead-key reclamation (2026-12-28)
- Space first, no split needed: en.js had 41,168 keys at
  5,299.2/5,300 KB. Corpus = 62 app/data/HTML source files
  (9.19M chars, en.js excluded); 682 keys (151.6 KB) are absent
  as substrings. Candidates len>=40 with no digits/$/%: 209;
  translator equivalence over 47,042 corpus Arabic strings
  (data values + app/auth/index literals and template fragments)
  proved 35 of them live as mixed second-lookup intermediates
  (kept), 174 dropped (56.9 KB). Second tier len 30–39: 51
  candidates, 12 live intermediates kept, 39 dropped (4.0 KB).
  Total 213 provably dead entries dropped, 0 corpus regressions;
  data/en2.js split therefore not needed, file count unchanged
  (19,847). One regression caught by the equivalence diff and
  fixed with an exact key (تكرار الأصوات, whose mixed
  intermediate depended on the old الأصوات="Voices").
- EN grammar: hand-translated the remaining 287 unit strings
  (B2 95 + C1 96 + C2 96; examples/mistakes/quiz why) + 4
  grammar-reference quiz notes (B2 x3, C1 x1) as exact-key
  overrides (stamp ?v=201). Re-extraction: grammar EN missing
  0 at every level A1–C2 (577 unit strings; the one remaining
  reference string differs only by a trailing space and is
  trim-matched). Headless EN grammar sections B2-1/B2-12/
  C1-1/C1-12/C2-1/C2-12: 0 Arabic chars, LTR, 0 overflow.
  en.js 5,295.8/5,300 KB after all additions.
- Breadcrumb/fragment sample (13 EN routes headless): library
  crumbs now "Library ‹ Shelf B2" (exact رف/مستوى/وحدة/
  اختبار وحدة + level/unit combos; رف "Raf."->"Shelf",
  اختبار وحدة "One test."->"Unit test", ملف طالب->"Student
  profile", امتحانات الأقسام->"Section exams", إكمال
  المستوى->"Level completion", الأصوات->"Sounds", مسار
  التنقل->"Breadcrumb", الترم الأول/الثاني->"Term 1/2").
  Fixed sampled leftovers: sounds title "Voices, ties and
  loyalties"->"Sounds, linking and spelling", level-page
  guidance sentence and LEVEL_SPEC grammar lists A1/B1/B2
  (exact; B2 level page now 0 Arabic nodes), grammar-reference
  advanced-negation heading, dictionary count line
  ("Full dictionary: 11408 words + 1488 phrases and
  expressions — results: ... showing 60 words of them").
  Honest leftovers: curricula unit-title lists and some vocab
  example sentences still partly Arabic/MT in EN; lesson title
  fragment lowercase ("unit 12 C2 — MF"); EN elsewhere still
  partly MT. Global #breadcrumbs element does not exist in
  index.html (renderBreadcrumbs is a no-op; back button only,
  library .crumbs are the real crumbs) — noted, not redesigned.
- Regression: AR home/lesson fetched no en.js; EN fetched
  data/en.js?v=201 once, service worker cached it in
  mf-assets-v1, EN reload made 0 server hits for it, and
  offline EN reload of lesson C2-12 after warm cache rendered
  LTR English with 0 Arabic in the grammar section. Tests:
  minify-js.sh, node --check app/app.min/en, budgets OK
  (app.min 354.7/368, auth.min 29.5/30, css 120.0/126,
  precache 583.7/610, 19,847 files, no new files); headless
  Chrome 390px AR/EN routes above — 0 page errors, 0 overflow.
  No commit/build bump (parent decides; stage 198 landed
  during the round, en.js is the only uncommitted change).

## Round 33 — EN curricula/A1 vocab / error states / onboarding / deep links (2026-12-28)
- EN leftovers extracted: curricula unit titles 17/48 exact (31
  missing), grade-card joined term lists 12/12 still Arabic,
  vocab example sentences (exAr) core 26/1080 exact (1013 still
  partly Arabic; A1 core 19/180) + deep 10305/10310 exact
  (5 missing). Lesson title fragment lowercase ("unit 12 C2").
- Space: another dead tier reclaimed, no split. 215 candidates
  (absent from 71-file source corpus via Aho-Corasick, len>=10,
  no digits/$/%); instrumented translator over 45,397 corpus
  Arabic strings proved 63 live mixed second-lookup intermediates
  (kept), 152 dropped (15.9 KB). Equivalence with the original
  enTranslateText before/after removal: 0 diffs. Verified vs git
  HEAD: 152 removed (all in dead set), 199 added, 15 values
  changed in place (term labels + egregious title MT: "First
  tram…trampoline", "Greetings and knowledge", "My house and my
  life", "Travel and communications" etc).
- EN fixes: hand-translated 31 curricula unit titles + 2 term-list
  fallbacks (joined lists now 12/12 full English, e.g. "Term 1:
  Greetings and introductions, In the classroom. Term 2: My
  family, Colours and numbers."), ALL 161 missing A1 core vocab
  example sentences (A1 core now 180/180 exact) + 5 deep
  leftovers (deep now 10310/10310). Remaining vocab examples:
  core A2–C2 870 still partly Arabic/MT. en.js 5,297.3/5,300 KB
  (~2.7 KB headroom; next batch needs another reclaim or split).
  Stamp en.js ?v=204 (parent published build 203/stage200 during
  the round with the old en.js at ?v=203, so 204 busts that cache).
- EN polish in translator: joined lists kept Arabic punctuation
  ("Greetings.، In class..") — ،/؛ and doubled terminal
  punctuation normalised once no Arabic letters remain (ellipsis/
  decimals untouched). Document title capitalised only when it
  starts lowercase: "Unit 2 A1 — MF"; other titles untouched
  (caught "LEarn" from a first-lowercase-anywhere replace).
- Error/empty states headless (390px): invalid hash/level/unit/
  grade already 404 with recovery, but culture/practice/
  foundation/exams/library invalid level, exams invalid kind,
  pronunciation invalid mode, curricula invalid grade and #/u/
  silently fell back to A1/landing — all now honest Arabic 404;
  valid no-arg defaults unchanged. Offline lazy-load failure left
  skeleton/"loading" placeholders forever (curricula, culture,
  library, practice, foundation, exams writing) with only a
  toast — now full LOAD_FAIL state with retry (verified blocked
  curricula/culture, retry recovers after unblock); culture no
  longer renders fake 0 counts while loading; plan hours box
  gets an honest inline failure line. Graduates Firebase-
  unreachable heading said "no graduates yet" — now distinct
  load-failed heading + retry; messages list/thread errors get
  retry buttons and drop the Firestore-rules jargon. Verified
  already-good: empty/blank search, SRS empty + no-due, signed-
  out profile/messages prompts, public-profile unreachable,
  mic denied (message + button restored), speech-recognition
  unsupported, clipboard denied on certificate share (toast +
  download recovery, button restored).
- First-visit onboarding (fresh profile): home CTA placement
  first + try-lesson, no login modal nag; placement 24 questions
  answered end-to-end, guest result/placement/XP saved to
  localStorage, level page -> lesson menu -> finish section
  saves lessonDone; reload keeps placement and home CTA switches
  to continue-lesson (no placement nag).
- Deep-link/share: OG/Twitter tags present in index.html
  (title/description/url/image 1200x630 verified on disk, live
  page fetch shows matching title/description; hash routes share
  the static preview since fragments never reach the server).
  Lesson sections were not browser-history aware: back left the
  lesson. Now each opened section pushes a history state
  (#/lesson/LV/N/step-xxx, no router re-render), browser
  back/forward walk sections<->menu, in-app back returns to the
  menu, and a shared step deep link opens that section directly
  (invalid step 404 once lazy data has loaded; deep sections
  resolve after lazy load instead of flashing 404).
- Tests: minify-js.sh; node --check app/app.min/auth.min/en;
  budgets OK (app.min 356.8/368, auth.min 29.5/30, css
  120.9/126 incl. parent stage-200 CSS, precache 589.1/610,
  19,847 files, no new files); headless Chrome 390px invalid
  routes, onboarding, history, EN curricula (0 Arabic chars in
  main) + EN A1-2 vocab, empty/error/offline/mic/clipboard
  states, AR/EN smoke home/lesson/curricula/library — 0 page
  errors (only sandbox-blocked Firebase), 0 overflow.
  No commit/build bump (parent decides).

## Round 34 — EN A2+B1 vocab examples via en2.js split / slow network / keyboard / print (2026-12-28)
- Space first: en.js headroom was ~2.7 KB. The last no-digit
  dead tier is nearly exhausted: 71 keys absent from the 71-file
  source corpus (7.3 KB), instrumented translator over 45,407
  corpus Arabic strings proved 55 live mixed second-lookup
  intermediates (kept), 16 provably dead dropped (1.4 KB).
  That cannot fit A2 (~22 KB), so the split was implemented:
  new data/en2.js (42.7 KB, MF_LAZY en2 ?v=205, budget cap
  160 KB in check-budgets.py; en.js stamp also ?v=205). en2
  stores window.MF_EN2 and app.js merges it into MF_EN —
  en.js assigns MF_EN wholesale, so writing there directly was
  wiped when en2 landed first (caught headless, fixed). English
  is ready only once en.js lands; en2 loads in parallel, its
  failure is graceful (English works from en.js alone, examples
  fall back to fragment MT, retry on later route after 30 s /
  reload), Arabic fetches neither file, and both are SW
  cache-first stamped assets (offline EN warm-cache verified).
- EN content: hand-translated ALL 179 missing A2 + 180 B1 core
  vocab example sentences (A2 180/180, B1 180/180 exact; A1
  already 180/180) into en2.js, plus the new audio-loading
  label; fixed the one existing A2 MT value in en.js
  (PIN sentence). Corpus equivalence old vs new dictionary:
  exactly 360 diffs = 359 new examples + PIN fix, 0
  regressions. Remaining core examples: B2 176 + C1 179 +
  C2 179 = 534 exact-missing (513 still partly Arabic after
  fragment MT); they append to en2.js within its cap.
  Headless EN A2-1/A2-12/B1-1/B1-12/A1-2 vocab sections:
  15/15 examples English, 0 Arabic chars; en2-blocked EN
  still LTR English and recovers after unblock+reload.
- Slow network (CDP throttling, local uncompressed server so
  pessimistic vs Cloudflare gzip): Slow 4G home hero ~2.2 s,
  full content ~3.7 s, CLS 0; 3G home content ~13.5 s, CLS
  0.0004. Lesson skeleton is honest (role=status, Arabic
  loading text, verified with 4 s delayed core file, rows
  after). FIXED: library landing showed fake 0 counts while
  lazy files loaded — now an honest ellipsis until data lands
  (blocked-library verified; failure toast unchanged). FIXED:
  sentence audio first loads the audio map and the tap showed
  nothing for seconds — the control now shows بيجهّز… /
  aria-busy / .loading until playback starts (5 s delayed map
  verified; word audio with a direct file plays <1 s on
  Slow 4G and restores its label).
- Keyboard-only (390 px headless, real Tab/Enter/Space/Escape):
  skip link visible on focus and lands on main; visible gold
  focus outline on every stop sampled; home/lesson/exam/
  settings tab order sane, no hidden-section stops; lesson
  row Enter + Space on an option answers with feedback;
  settings row Enter opens, Tab enters options, Escape closes
  and returns focus; login modal traps Tab and Escape returns
  focus to the login button. FIXED: exam guard overlay claimed
  aria-modal but Tab walked out to the exam behind and Escape
  did nothing — now Tab is trapped, Escape takes the safe
  stay/continue button, and closing restores focus to the
  previously focused option. FIXED: keyboard Enter on a lesson
  row / finish / menu button dropped focus to <body> (focused
  button hidden) — focus now lands on the section heading /
  menu progress (keyboard activation only, mouse untouched).
- Print: dark theme printed near-white text on dropped
  backgrounds (unreadable), reveal/cv sections could print
  blank, and audio controls/video/hero photos wasted ink.
  Print block now forces light tokens + white body (the
  index.html critical-CSS dark body rule needed !important),
  hides topbar/backbar/footer/buttons/audio/video/hero
  images, un-hides reveal/cv content, and keeps cards
  break-inside avoid. Verified print-emulated lesson +
  library in light and dark: white bg, black text, no dark
  sections; lesson PDF 1.17 MB -> 422 KB.
- Tests: minify-js.sh, minify-css.py, node --check app/en/
  en2, budgets OK (app.min 358.3/368, auth.min 29.5/30, css
  121.7/126, precache 591.3/610; en.js 5,295.9/5,300 KB,
  en2.js 41.8/160 KB; 19,849 files — en2 is the one new file
  from this round, parent stage-202 added
  functions/lessons/[[path]].js during the round); headless
  Chrome 390 px AR/EN smoke home/lesson/library/settings/
  exam/levels + EN split/blocked/offline + throttled
  Slow 4G/3G + keyboard + print — 0 page errors, 0 overflow.
  No commit/build bump (parent decides; en/en2 stamps are
  ?v=205 ready for build 205).

## Round 35 — EN B2-C2 core examples complete / SEO lessons real content / claims (2026-12-28)
- EN content: hand-translated ALL 534 remaining core vocab example
  sentences (B2 176 + C1 179 + C2 179) into data/en2.js as three
  Object.assign batches; stamp en2 ?v=206 (app.js MF_LAZY only).
  Re-extraction (core data + parts overrides applied, exact-key
  lookup in en.js+en2.js): A1-A2-B1-B2-C1-C2 all 180/180 — core
  examples exact 1080/1080 at every level. en2.js 41.8 -> 114.7 KB
  of its 160 KB cap (894 entries). Equivalence: old en2 entries
  0 removed / 0 changed, 534 added, 0 Arabic in new values; real
  enTranslateText old-vs-new over 4,614 Arabic strings from merged
  A1+B2+C1+C2 units: 527 diffs, 513 Arabic->full English, 14
  fragment-MT English replaced by equal/better hand translations
  (incl. one garbage MT), 0 regressions. Headless EN vocab
  B2-1/12, C1-1/12, C2-1/12: 95/95 examples English (core+deep in
  DOM), 0 Arabic chars, LTR; core section alone B2-5/C1-7/C2-9:
  15/15 English.
- SEO lessons function DEFECT found live: /lessons/<lv>/<id>/ rendered
  the raw base data/<level>.js, whose objective/dialogue/vocab
  examples are templated placeholders ("J'apprends le mot…",
  "Tu peux m'expliquer… c'est lié à <Arabic topic>") — the
  hand-written content lives in data/parts/ overrides the app
  applies but the function ignored, all 72 pages. FIXED in
  functions/lessons/[[path]].js: fetches base + the unit's parts
  half in parallel, parses the JS literal with a small safe parser
  (Workers cannot eval; objects/arrays/strings/numbers/booleans),
  merges exactly like the stage loaders, falls back to the base unit
  if the override cannot be read. Page now shows real objective,
  explain, grammar when/form + all examples, all 15 vocab with
  example sentences, full dialogue and reading (was 12 vocab / 6
  dialogue lines / no examples): min 655 words/page, 72 unique
  titles, 72 unique descriptions, 0 template markers. Also: gender
  "(—)" no longer printed; URL variants (/lessons/A1/1/,
  /lessons/a1/01/, no trailing slash) 301 to the canonical;
  invalid lesson is now an HTML 404 with noindex + recovery links
  (was bare text). Design/CSS/head unchanged. Verified by running
  the function locally over all 72 lessons + 8 invalid + 3 variant
  URLs. NOTE: live still serves build-205 function until parent
  publishes; A1-1 SEO title/objective follow the parts override,
  not the app-only sample-lesson title tweak.
- Sitemap/robots/share: live sitemap 85 URLs, no duplicates, all
  85 return 200; robots.txt Allow: / + sitemap line; og-image.jpg
  live 200, 1200x630 JPEG, referenced by home, all 13 landing pages
  and lesson pages (og/twitter/canonical checked live + local).
  Dark SEO lesson + landing pages headless: theme applies, body
  rgb(10,17,34) / text rgb(238,242,251), card rgb(17,26,48),
  0 overflow at 390px; light landing likewise readable.
- Claims spot-check vs source: 72 units (6x12) exact; library
  270 texts exact (A1-A2-B1 42 each, B2-C1-C2 48 each, merged as
  the app merges); unique words 10,881 exact (fr trimmed/lower/
  apostrophe-normalised, cumulative 1050/2132/3120/5077/8698/
  10881, 11,408 entries) — landing copy (72 وحدة, 270 قصة) and
  home/LEVEL_HOURS claims all match; no copy change needed.
- Tests: minify-js.sh; node --check app/app.min/en2/lessons
  function; budgets OK (app.min 358.3/368, auth.min 29.5/30, css
  121.7/126, precache 591.3/610, en2 within cap, 19,849 files, no
  new files from this round); headless Chrome 390px EN vocab above
  + AR/EN smoke home/lesson/library/settings + dark/light SEO —
  0 page errors, 0 overflow. No commit/build bump (parent decides;
  en2 stamp ?v=206 ready for build 206). Concurrent parent edits
  to landing pages/boot scripts were present in the tree during
  the round and were not touched.

## Stage 206 / build 208 — external report (MF.pdf) fixes
- Font: removed CSP-blocked inline onload preload swap in index.html;
  Google Fonts is a normal stylesheet link. CSP style-src now also
  allows https://accounts.google.com/gsi/style (Google button).
- English: long sentences translate only via full-sentence entries
  (fragment word-by-word disabled over 7 Arabic words); full-sentence
  overrides added for home/privacy/dashboard/lesson list in en2.js.
- Audio: the 576 "unused" dialogue clips were dynamically referenced
  (72 units x 8 lines), not unused. Packed into 6 level sprites
  (audio/sprite/dialogue-*.mp3) with exact offsets; originals backed
  up outside the site (mf-site-backups/dialogue-576-2026-12-28.tar.gz).
  Site file count drops by 570, away from the 20,000 CF cap.
- Age safeguard: chat/video request, approval, sending and calls now
  require an explicit 18+ or guardian-consent declaration.
- Video: network-failure fallback message (try Wi-Fi/other network
  or text chat) on failure/timeout and in the call box.
- Graduates: admin approval gated by a manual-review checkbox with a
  warning that level/% are device-reported, not server-verified.
- localhost: still in Firebase Authorized domains (default). Remove
  it in Firebase Console > Authentication > Settings after local dev
  is done — console-only action, cannot be done from the repo.
