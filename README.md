# writing

Frank's wellbeing notes, published at writing.gqz.app as a read-only
Monaco editor wearing the Monokai Dark (pioka) palette — the same
colors as the Acode plugin.

## shape

- root = the git home (pushes to frankgqz/writing)
- `source/` = the public-facing folder (the house `source` convention)
  - `index.html` — the editor page (Monaco + a custom `pioka-md`
    grammar; Monaco's built-in markdown grammar lumps the marks
    together, this one keeps # green, - yellow, > red, code orange)
  - `history.html` — /history: the repo's commits, same dark theme
  - `wellbeing.md` — the content (COPIED here by the daily publish;
    never edit this copy — the source of truth is
    `C:\Code\⌁ docs\bubbles\wellbeing.md`)

## flow

edit ⌁ docs\bubbles\wellbeing.md → daily publish (06:30) copies +
commits + pushes → Cloudflare Workers Builds deploys on push.

manual publish: `python "C:\Code\atelier\_tools\publish\publish.py"`

## one-time setup (Frank)

1. github.com → new EMPTY repo `frankgqz/writing` (no readme/license)
2. push this folder:
   cd C:\Code\craft\writing
   git branch -M main
   git remote add origin https://github.com/frankgqz/writing.git
   git push -u origin main
3. Cloudflare dashboard → Workers & Pages → Create → Worker named
   `writing` → connect the GitHub repo (Workers Builds; build command
   empty, output dir `source`) — or deploy once with `npx wrangler deploy`
   from this folder
4. writing.gqz.app → custom domain on the worker (gqz.app zone)
