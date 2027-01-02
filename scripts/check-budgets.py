#!/usr/bin/env python3
"""Stage370: app.min cap 508 -> 509 KB and precache cap 725 -> 726 KB for animated game preview + cache-mix fix. Stage369: app.min cap 504 -> 508 KB and precache cap 721 -> 725 KB
for strict-audit exam/wording fixes; en2 +63 complete English keys
within its existing cap (lazy English only, never precached).
MF Stage 53 — load safeguards / file-size caps.

Run before every publish:  python3 scripts/check-budgets.py
Fails (exit 1) if a first-load file or the SW precache grows past its
cap, so a future stage cannot silently make the site heavy on phones.
Caps are current size + modest headroom; raising one is a deliberate
decision that must be noted in VALIDATION.md.

Round-10 audit (build 177): caps had not moved since Stage 140 while
the bundle grew through Stage 174, so this script failed on a healthy
build and was being ignored. Caps reconciled to build-177 size + ~4%;
CORE now lists app-manifest.webmanifest (what sw.js actually precaches,
not the legacy manifest.webmanifest alias). Added a Cloudflare Pages
free-plan file-count guard: 20,000 files/site hard limit, build 177
ships 19,837 — new audio must be sprite-packed, not added per-file.
Stage 242 deep-audit fixes: app/precache/en caps raised ~1.5% for exam-fairness + curricula code.
Build 247: en2 cap 252 -> 368 KB for 853 rewritten deep-vocab example
translations + 21 UI strings (English-mode lazy file only, gzip ~131 KB).
Build 248 CEFR/curricula audit: en2 cap 368 -> 412 KB for 206 complete
English entries (can-do/mediation, exam-format notes, gram75 audit
rules, corrected library Arabic; English-mode lazy only).
Build252 document-length audit: app.min cap 412 -> 416 KB for the
per-level document-length labelling + once/twice player; en2 cap
412 -> 460 KB for 295 English
entries (authored B2/C1 long listening/reading questions, options,
explanations, titles, once/twice UI; English-mode lazy only).
Document-length extension to A1/A2/B1/C2 (unbumped, on build252):
app.min cap 416 -> 430 KB for the four new per-level document-length
labels (sectionDesc/docNote); en2 cap 460 -> 535 KB for 600 English
entries (authored A1/A2/B1/C2 listening/reading questions, options,
explanations, titles, label chunks; English-mode lazy only, gzip
well under the raw size). New audio is one sprite file, so the
Cloudflare file count grows by exactly one.
Build257 search/placement/plan audit: app.min cap 448 -> 476 KB and
precache cap 668 -> 696 KB for search correctness (core-word index,
plural/conjugation/Arabic/English matching, library+grammar search,
did-you-mean), placement retake fairness and study-plan/dashboard
fixes. app.min gzip is ~154 KB; precache gzip grows far less than raw.
Build258 games/export/a11y/culture audit: en2 cap 545 -> 552 KB for
games/export/culture English entries (lazy English only); precache
cap 696 -> 702 KB and CORE now lists the four boot scripts sw.js
actually precaches (offline theme/language/install capture).
Build260 grammar/conjugation/account audit: en2 cap 552 -> 560 KB for
grammar+conjugation English re-keys (lazy English only, gzip ~170 KB).
Build272 search-gloss audit: en cap 5310 -> 5311 KB for 6 dual-gloss
English keys (lazy English only).
Build275 library/curricula gloss audit: en cap 5311 -> 5312 KB for 12
English keys (lazy English only).
Build280 rose-rule correction: en2 cap 560 -> 561 KB for 3 English
keys (lazy English only).
Build281 vocab/dialogue gloss corrections: en cap 5318 -> 5319 KB
(lazy English only).
Build282 dialogue/vocab alignment re-keys: en2 cap 561 -> 562 KB
(20 bytes over after 67 Arabic key corrections; lazy English only).
Build283 English completion B2: en2 cap 562 -> 655 KB for 430 complete
translations of B2 stage-unit strings that showed Arabic in English
mode (lazy English only, never precached; gzip grows ~30 KB).
Build283 English completion C1: en2 cap 655 -> 750 KB for 433 more
complete translations (C1 stage units; lazy English only).
Build283 English completion C2: en2 cap 750 -> 850 KB for 464 more
complete translations (C2 stage units; lazy English only). B2-C2
stage-unit English gap closed: 1327 strings.
Build283 library alignment re-keys: en cap 5319 -> 5323 KB (247 keys
lengthened by Arabic corrections; lazy English only).
Build284 English completion curricula+A1+B1: en2 cap 850 -> 990 KB
for 302 curricula + 446 A1/B1 complete translations (lazy English
only). Long-string English gap now closed across stage units and
curricula; remaining measured: exam78 54, a few singletons.
Build285 English completion misc: en2 cap 990 -> 1000 KB for 65
exam/grammar/task strings (lazy English only). Long-string gap
closed in every measured data file except 2 template fragments.
Build286 English completion short strings: en2 cap 1000 -> 1040 KB
for 735 short dialogue/quiz/gloss strings A1-C2 (lazy English only).
English mode now covers long and short content strings in all stage
units and curricula.
Build287 library paragraph alignment re-keys: en cap 5323 -> 5326 KB
(longer corrected Arabic keys; lazy English only).
Build288 English completion curricula short: en2 cap 1040 -> 1060 KB
for 306 curricula + 22 misc short strings (lazy English only).
Build289 library mid-ratio paragraph re-keys: en cap 5326 -> 5329 KB
Build294 library mid-ratio rounds 5-6 re-keys: en cap 5329 -> 5331 KB
(longer corrected Arabic keys; lazy English only).
Build276 broken-English round 6 (unbumped): en cap 5312 -> 5318 KB
(+6 KB, the authorised maximum) for 17 complete retranslations of
truncated 908-1100-char library texts; 31 long trap/grammar
explanations were tightened to fund the rest (net file +5,834 bytes,
gzip +3,856 bytes; lazy English only, never precached).
Build272 search audit (unbumped): app.min cap 476 -> 479 KB and
precache cap 702 -> 705 KB for 25 missing core words
(age/vie/monde/gens/chose/probleme/arabe/ensemble/partie/debut/
futur/passe/peut-etre/facon/sorte/cas/type/groupe/milieu/prochain/
passer/sentir/devenir/sembler/paraitre), Arabic/English synonyms,
feminine-plural lemma resolution, accent tie-break and
function-word flood floors. app.min 475.9 -> 477.8 KB raw,
gzip 156,559 -> 157,302 bytes.
Stage295: app.min cap 479 -> 480 KB for phonetic free-pronunciation
near-miss ranking (sound-sequence similarity) + welcome EU line.
Stage297 strict audit: app.min cap 480 -> 481 KB for balance-rank,
curricula fairness, library audio fallback, pronunciation clock fixes
(precache cap unchanged, still under it).
Stage298 strict audit: app.min cap 481 -> 482 KB and precache cap
705 -> 706 KB for uniform-rank option balancing + English confirm()
dialogs (8 were Arabic-only in English mode).
Stage296: auth.min cap 32 -> 33 KB for placement-merge fix + English
welcome (lazy-loaded, never precached; gzip grows ~60 bytes).
Stage301 strict audit: en2 cap 1060 -> 1070 KB for 55 English keys
(placeholders/toasts/install help + mistranslated values).
Stage321 English completion: en2 cap 1200 -> 1210 KB for 3 deep
paragraphs. Stage320: en2 cap 1175 -> 1200 KB for 106 C1+C2
unit keys. Stage319: en2 cap 1160 -> 1175 KB for 48 B2 unit
keys. Stage318: en2 cap 1145 -> 1160 KB for 48 B1 unit
keys. Stage317: en2 cap 1130 -> 1145 KB for 60 A2 unit
keys. Stage316: en2 cap 1115 -> 1130 KB for 69 A1 unit
keys. Stage315: en2 cap 1100 -> 1115 KB for 50 keys
(accent notes + library/curricula/deep paragraphs). Stage314: 1090 -> 1100 KB for 74 writing-
checker keys (conv209 notes/warnings). Stage313: en2 cap 1070 -> 1090 KB for 103 keys
(production-task objectives/UI + exam-format/timer texts that stayed
Arabic in English mode; English-mode lazy only, never precached).
Stage308 organised level sections: css cap 126 -> 128 KB, app.min
cap 482 -> 484 KB, precache cap 706 -> 710 KB (level button is just
the level name; units/vocabulary/grammar/audio/texts separated).
On build 323 (unpublished): en2 cap 1290 -> 1330 KB for 161 complete
English entries (144 core dialogue lines A2 1-12 + B1 1-6 and 17 core
reading paragraphs that stayed Arabic in English mode; English-mode
lazy only, never precached; en2 1321.1 KB raw, gzip ~436 KB).
On build 324 (unpublished): en2 cap 1330 -> 1450 KB for 1,159 complete
English retranslations replacing bulk-MT values (culture idioms 384,
culture notes 96, slang 192 + register labels, library titles 270,
reading-comprehension questions 216, B2 AI writing prompt; English-mode
lazy only, never precached; en2 1444.6 KB raw, gzip ~478 KB).
"""
import pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
KB = 1024
CAPS = {  # path: max bytes
    "index.html": 45 * KB,
    "css/style.min.css": 144 * KB,  # stage490: +3KB ready-pattern header + clear welcome lines
    "js/app.min.js": 515 * KB,  # build511: +5KB for 19 more conjugation verbs (61 total) + pronunciation antonym/person meaning caps;  # stage370 animated Paris preview; stage369 strict-audit fixes: explicit Pre-A1 numeric values/dedupe/heard-text guard, typed-answer invalidation, placement timer between levels, CEFR/DELF wording (+4KB over 504); stage366 stronger game motion
    "js/auth.min.js": 33 * KB,  # round-27: 30.5 KB after chat/verify/sync audit fixes; cap was already exceeded at build 245 (30.2 KB). Lazy-loaded, not precached.
    "data/meta.js": 25 * KB,
    "sw.js": 8 * KB,
}
# Everything the service worker precaches on first visit (sw.js CORE).
CORE = ["index.html", "css/style.min.css", "js/app.min.js",
        "js/boot-head.js", "js/boot-auth.js", "js/boot-route.js",
        "data/meta.js", "assets/logo-mf-book-xs.png",
        "assets/photos/welcome-eiffel-mobile500.webp",
        "app-manifest.webmanifest"]
CORE_CAP = 748 * KB  # build511: +10KB precache for the same conjugation/pronunciation growth; build510: +8KB precache for 12 more conjugation verbs (42 total) + scroll restoration; gzip growth ~2KB; stage374 story-cover card CSS (+2KB precache); stage370 preview above; stage369 app.min growth above (+4KB); stage367 exam-mode submit UI (+1KB); stage366 game motion growth above
# No single on-demand data file may exceed this, except the two named
# lazy giants below (both load on demand only, never on first paint).
DATA_CAP = 1900 * KB
DATA_EXCEPTIONS = {
    "en.js": 5450 * KB,  # stage333: +119KB documented headroom (was 9 bytes); lazy English only, split by level before growing further;  # build276 round 6: 5317.7 KB after 17 complete library retranslations, partly funded by 31 tightened explanations; English-mode only (gzip ~1.71 MB) — split by level before growing
    "en2.js": 2450 * KB,  # stage417: +805 complete English entries for conversation/curricula/exam additions (lazy English only, never precached); stage363: +2,237 complete English keys from full 986-route English-mode crawl + interactive states (lazy English only, never precached); stage362: +579 complete Pre-A1 English keys (lazy English only, never precached); stage333: +40KB documented headroom (was ~4KB); lazy English only;  # stage327: +77 English keys (dictionary/rubrics); on build324 (unpublished): +1,159 culture/slang/library-title/reading-question retranslations + B2 AI prompt (cap 1330 -> 1450); on build323: +161 core dialogue/reading keys (A2 all, B1 1-6); stage322: +504 extra-phrase/tip keys (cap 1210 -> 1290); stage321: +3 deep paragraphs; stage320: +106 C1+C2 keys; stage319: +48 B2 keys; stage318: +48 B1 keys; stage317: +60 A2 keys; stage316: +69 A1 keys; stage315: +50 keys; stage314: +74 writing-checker keys; stage313: +103 English keys (tasks84/exam78); stage301: +55 English keys (placeholders/toasts/install help that stayed Arabic, mistranslated values); build283-288 English completion (English-mode lazy only, never precached)
    "audio-map.js": 10 * KB,  # stage333: stub only since stage330 split; a regenerated monolith must fail here
}
# Cloudflare Pages free plan: 20,000 files per site, 25 MiB per file.
FILE_COUNT_WARN = 19500
FILE_COUNT_FAIL = 19900

fail = []
for rel, cap in CAPS.items():
    size = (ROOT / rel).stat().st_size
    print(f"{rel:28s} {size/1024:7.1f} KB / cap {cap//1024} KB")
    if size > cap:
        fail.append(f"{rel} {size} > cap {cap}")
core_total = sum((ROOT / f).stat().st_size for f in CORE)
print(f"{'SW precache CORE total':28s} {core_total/1024:7.1f} KB / cap {CORE_CAP//1024} KB")
if core_total > CORE_CAP:
    fail.append(f"precache {core_total} > cap {CORE_CAP}")
for f in sorted((ROOT / "data").glob("*.js")):
    cap = DATA_EXCEPTIONS.get(f.name, DATA_CAP)
    if f.stat().st_size > cap:
        fail.append(f"data/{f.name} {f.stat().st_size} > cap {cap}")
print(f"data/*.js within caps: "
      f"{'OK' if not any('data/' in x for x in fail) else 'FAIL'}")
count = sum(1 for p in ROOT.rglob("*")
            if p.is_file() and ".git" not in p.parts)
print(f"{'site file count':28s} {count:7d} / CF Pages free limit 20000")
if count > FILE_COUNT_FAIL:
    fail.append(f"file count {count} > {FILE_COUNT_FAIL} (CF Pages free limit 20000)")
elif count > FILE_COUNT_WARN:
    print(f"WARNING: only {20000 - count} files of headroom — "
          "sprite-pack new audio instead of adding per-file mp3s")
# Stage333: no file may exceed Cloudflare's 25 MiB per-file cap, and
# every ?v= stamp in HTML/sw.js must match version.json build.
import json, re
build = json.loads((ROOT / "version.json").read_text())["build"]
big = [(str(p.relative_to(ROOT)), p.stat().st_size) for p in ROOT.rglob("*")
       if p.is_file() and ".git" not in p.parts and p.stat().st_size > 25 * 1024 * 1024]
if big:
    fail.append(f"files over 25MiB: {big}")
stale = []
for p in list(ROOT.rglob("*.html")) + [ROOT / "sw.js"]:
    if ".git" in p.parts: continue
    for m in re.findall(r"\?v=(\d+)", p.read_text(errors="ignore")):
        if int(m) != build: stale.append(f"{p.relative_to(ROOT)} ?v={m}")
if stale:
    fail.append(f"stale version stamps (build {build}): {stale[:10]}")
footer = re.search(r"Build (\d+)", (ROOT / "index.html").read_text(errors="ignore"))
if not footer or int(footer.group(1)) != build:
    fail.append(f"footer Build {footer.group(1) if footer else 'missing'} != build {build}")
sprites = [(str(p.relative_to(ROOT)), p.stat().st_size) for p in (ROOT / "audio" / "sprite").glob("*.mp3")
           if p.stat().st_size > 2300 * 1024]
if sprites:
    fail.append(f"sprite files over 2.3MB (decode memory): {sprites}")
print(f"max file / stamp check   build {build}, stale stamps {len(stale)}")
if fail:
    print("BUDGET FAIL:", *fail, sep="\n  ")
    sys.exit(1)
print("BUDGET OK")
