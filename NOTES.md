# NOTES.md — writing (writing.gqz.app)

*goal:* publish the wellbeing notes at writing.gqz.app — Monaco wearing
the pioka palette, editable client-side, linked from the linktree.
This file = the project's law, live state, and learned lessons — edit
freely, no approval. The old agent-notes file folded in here
2026-12-30 (AGENTS.md became the router).

## shape

· root = the git home (frankgqz/writing) — NOT source/
· `source/` = the public-facing folder (the house `/source` convention)
· `README.md` = the human doc (GitHub + future him)

## Frank's asks (transcribed)
· mobile and desktop have own values (zoom, zen zoom) that are
 visible only in mobile and desktop (2026-12-30)
· defaults: size 100% · zen zoom 150 desktop / 115 phone · default
 mode is reading (not edit or zen) (2026-12-30)

## flow

· source of truth: `⌁ docs\bubbles\wellbeing.md` (edit there, always).
 `source/wellbeing.md` is a PUBLISH COPY — never edit it by hand
· daily publish cron `aa0a15934fc2` (06:30, no_agent script
 `daily_publish.py` → `atelier/_tools/publish/publish.py` + its
 manifest.json) copies → commits → pushes → `npx wrangler deploy`
 (wrangler.jsonc: static assets, dir `source`; host wrangler auth, no
 GitHub App / Workers Builds). Silent when nothing changed. Content
 changes and code edits alike ride the cron (it deploys whenever
 anything is unpushed); a manual `npx wrangler deploy` ships instantly

## decisions (locked 2026-11-26)

· single doc; the editor is EDITABLE client-side by default (edits
 never reach the source) — "save" menu (.md / .epub / copy, built
 client-side via JSZip+marked); Ctrl+S saves .md
· engine: Monaco + a custom `pioka-md` monarch grammar — Monaco's
 built-in markdown grammar lumps # and - into one token; ours keeps
 each mark its own color (headings green, dashes/labels yellow,
 bold/italic teal, code orange, quotes red, URLs white-underlined)
· search open (robots allow) · /history = the repo's commits via the
 GitHub API, same dark theme. Auto-publish rows read
 `publish: wellbeing.md (+N -M) - first changed line` (the diff peek
 is composed by the publisher, no AI)

## spec (settled state a revision must not regress)

· mode row in the settings menu: edit · reading · zen — zen is the
 corner ○ toggle (keeps the reading spot); boot mode = reading
· tap rules: the fold arrow owns its line (no dots on fold rows) ·
 dot goes to filter · arrow folds in edit / all-headings outline in
 reading · heading text = cursor in edit / heading filter in reading ·
 everything is inert in zen
· zoom + zen zoom settings are per-device (cookies split at width 900)
· light palette (body.light — the playground state Frank blessed
 2026-12-30, "slightly more contrast"): bg `#F5F1E0` panel `#FAF6EB`
 line `#D9D3BF` edge `#BAB4A1` text `#575757` comment `#999999`
 heading `#384D0F` bold `#31635B` link `#276786` dash `#5A4E11`
 todo `#A43D0A` ref `#904753` quest `#6A4FA1`
· dark palette (:root) unchanged: bg `#1E1E1E` panel `#252526` line
 `#2C2C2C` edge `#444` text `#BFBFBF` comment `#6E6E6E` heading
 `#91CF17` bold `#5CD6C2` link `#66AACC` dash `#DAB80B` todo
 `#F68B55` ref `#D1949E` quest `#B093EC`
· palette workflow: the contrast playground dials the values
 (`craft/theme/playground/writing-contrast-playground.html`; the
 theme tooling belongs to the creation chat). The Colors sheet's
 light ladder is MASTER — its rows and the playground's seeds lag the
 blessed set above (2026-12-30)

## gotchas

· the sandbox cannot push — pushes are host-side (host git has the
 credentials); the publisher fails soft and says so
· the publisher prints only when something shipped (watchdog pattern)
· Monaco 0.52 scars (decorations, folds, tap routing, scroll anchors):
 the editor-theming skill's `references/monaco-scars.md` — read it
 before touching editor internals
· agent deploy lane: host browser_exec → scoped `git add` → commit →
 push → `cmd /c npx wrangler deploy` — never `git add -A` (working
 copies carry uncommitted noise; only the named files go in)
