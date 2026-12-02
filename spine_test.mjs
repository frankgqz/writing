// pioka-md grammar gate: compiles the live grammar with the REAL Monarch
// compiler (0.52.2) + replays the runtime group/state semantics. Run:
//   npm i monaco-editor@0.52.2 && node spine_test.mjs   (emulators lie —
// the compiler is the gate: it caught two bugs the first harness missed.)
let i = m.index + m[0].length, depth = 0, end = -1;
for (let j = i; j < html.length; j++) {
  const c = html[j];
  if (c === "{") depth++;
  else if (c === "}") { depth--; if (depth === 0) { end = j + 1; break; } }
}
const grammar = new Function("return (" + html.slice(i, end) + ")")();

const mc = await import("monaco-editor/esm/vs/editor/standalone/common/monarch/monarchCompile.js");
console.log("exports:", Object.keys(mc));
let compiled = null;
try {
  compiled = mc.compile("pioka-md", grammar);
  console.log("COMPILE OK, states:", Object.keys(compiled.tokenizer ?? compiled));
} catch (e) {
  console.log("COMPILE THREW:", e.message);
  process.exit(1);
}

// faithful tokenize loop against the COMPILED regexes (sticky, rule order)
const states = compiled.tokenizer ?? compiled;
function tokenize(lines) {
  const stack = ["root"];
  for (const line of lines) {
    let pos = 0, guard = 0; const toks = [];
    while (pos <= line.length && guard++ < 2000) {
      const st = stack[stack.length - 1];
      const rules = states[st];
      let hit = null;
      for (const r of rules) {
        if (r.matchOnlyAtLineStart && pos > 0) continue;
        const mm = r.regex.exec(line.slice(pos));
        if (!mm || mm.index !== 0) continue;
        hit = { r, mm }; break;
      }
      if (!hit) break;
      const len = hit.mm[0].length;
      const act = hit.r.action;
      if (act && act.group) {
        // group replay like the runtime: consecutive spans, per-group next
        for (let gi = 1; gi < hit.mm.length; gi++) {
          const ga = act.group[gi - 1];
          const gtok = (typeof ga === "string") ? ga : ga.token;
          const gnext = (ga && typeof ga === "object") ? ga.next : undefined;
          toks.push(`${gtok}(${JSON.stringify(hit.mm[gi])})${gnext ? "->" + gnext : ""}`);
          if (gnext === "@pop") stack.pop();
          else if (gnext) stack.push(gnext.replace(/^@/, ""));
        }
        pos += len;
        continue;
      }
      const next = (act && typeof act === "object") ? act.next : undefined;
      const token = (act && typeof act === "object") ? act.token : act;
      toks.push(`${token ?? "-"}(${JSON.stringify(hit.mm[0])})${next ? "->" + next : ""}`);
      pos += len;
      if (next === "@pop") stack.pop();
      else if (next && next !== "@popall") stack.push(next);
      if (len === 0 && !next) { toks.push("!!! ZERO-WIDTH NO STATE CHANGE"); break; }
    }
    console.log(JSON.stringify(line).padEnd(20), "[" + stack[stack.length - 1] + "]", toks.join(" | "));
  }
}
tokenize([
  "- ok *bold* ok",
  " plain 0-space stop",
  "- s2",
  " one-space stop",
  "- s3",
  "  two-space continues",
  "",
  "- s5",
  "# heading stop"
]);
