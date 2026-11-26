# writing — project notes (the agent's; humans read README.md)

goal: publish the wellbeing notes at writing.gqz.app — read-only Monaco
wearing the pioka palette (Monokai Dark), linked from the linktree.

## shape

- root = the git home (frankgqz/writing) — NOT source/
- `source/` = the public-facing folder (the house `/source` convention)
- `README.md` = the human doc (GitHub + future him) · this file = the
  agent's project memory

## flow

source of truth: `⌁ docs\bubbles\wellbeing.md` (edit there, always).
`source/wellbeing.md` is a PUBLISH COPY — never edit it by hand.

daily publish cron `aa0a15934fc2` (06:30, no_agent script
`daily_publish.py` → `atelier/_tools/publish/publish.py` + its
manifest.json) copies → commits → pushes → `npx wrangler deploy`
(wrangler.jsonc: static assets, dir `source`; host wrangler auth, no
GitHub App / Workers Builds). Silent when nothing changed. Content
changes deploy automatically; code edits = run publish.py or
`npx wrangler deploy` manually to ship immediately.

## decisions (locked 2026-11-26)

- display only, single doc; no write path. "Reader playground"
  (client-side edit + copy, never reaching the source) = parked, unbuilt
- engine: Monaco (the real vscode engine) + a custom `pioka-md`
  monarch grammar — Monaco's built-in markdown grammar lumps # and -
  into one token; ours keeps each mark its own color (headings green,
  dashes/labels yellow, bold/italic teal, code orange, quotes red,
  URLs white-underlined)
- search open (robots allow) · /history = the repo's commits via the
  GitHub API, same dark theme

## gotchas

- the sandbox cannot push — pushes are host-side (host git has the
  credentials); the publisher fails soft and says so
- the publisher prints only when something shipped (watchdog pattern)
