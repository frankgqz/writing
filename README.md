# writing

Frank's wellbeing notes, published at writing.gqz.app as a Monaco editor wearing the Monokai Dark (pioka) palette — the same
colors as the Acode plugin. Editable client-side; edits never leave the
browser ("save" menu downloads .md or .epub; Ctrl+S = .md).

## shape

- root = the git home (pushes to frankgqz/writing)
- `source/` = the public-facing folder (the house `source` convention)
  - `index.html` — the editor page (Monaco + a custom `pioka-md`
    grammar; Monaco's built-in markdown grammar lumps the marks
    together, this one keeps # green, - yellow, > red, code orange)
  - `history.html` — /history: the repo's commits, same dark theme
    (auto-publish rows carry `(+N -M) — first changed line` peeks)
  - `wellbeing.md` — the content (COPIED here by the daily publish;
    never edit this copy — the source of truth is
    `C:\Code\⌁ docs\bubbles\wellbeing.md`)

## flow

edit ⌁ docs\bubbles\wellbeing.md → daily publish (06:30) copies +
commits + pushes + runs `npx wrangler deploy` (the 432/fgg muscle —
no Cloudflare git integration, no GitHub App).

manual publish: `python "C:\Code\atelier\_tools\publish\publish.py"`

## one-time setup (Frank)

1. github.com → new EMPTY repo `frankgqz/writing` (no readme/license)
2. push this folder:
   cd C:\Code\craft\writing
   git branch -M main
   git remote add origin https://github.com/frankgqz/writing.git
   git push -u origin main
3. first deploy: `npx wrangler deploy` in this folder (wrangler logins
   you once; the daily publish deploys from then on)
4. domain: writing.gqz.app rides wrangler.jsonc (custom_domain route) —
   it attaches itself on every deploy, nothing to click
