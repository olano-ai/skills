#!/usr/bin/env node
// Added by Olano. Writes one small HTML file per step of a built lesson, so each step can be
// photographed with an image tool that opens a file but takes no page address with a "#step=" part.
//
//   node scripts/draft-frames.mjs <page.html> [--out <folder>] [--theme light|dark]
//
// Each file frames the lesson at one step and adds ".draft-ready" a few seconds after it has loaded.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { parseArgs } from "node:util";
import { extractStudioConfigFromHtml } from "../src/contracts/embedded.mjs";

const USAGE = "node scripts/draft-frames.mjs <page.html> [--out <folder>] [--theme light|dark]";

function main() {
  const { positionals: [page], values } = parseArgs({ allowPositionals: true,
    options: { out: { type: "string" }, theme: { type: "string", default: "light" } } });
  if (!page || !["light", "dark"].includes(values.theme)) throw Error(USAGE);
  const html = resolve(page), out = resolve(values.out ?? join(dirname(html), "frames"));
  const { steps } = extractStudioConfigFromHtml(readFileSync(html, "utf8"));
  mkdirSync(out, { recursive: true });
  const source = relative(out, html).split("\\").join("/").split("/").map(encodeURIComponent).join("/");
  steps.forEach((step, k) => {
    const file = join(out, `step-${k + 1}.html`);
    writeFileSync(file, `<!doctype html><meta charset="utf-8"><title>Step ${k + 1}</title>
<style>html,body,iframe{margin:0;width:100%;height:100%;border:0;display:block;overflow:hidden}</style>
<iframe src="${source}#mode=studio&amp;mute=1&amp;step=${k}&amp;theme=${values.theme}"
  onload="setTimeout(()=>document.body.append(Object.assign(document.createElement('i'),{className:'draft-ready',hidden:true})),6000)"></iframe>
`);
    console.log(`${file}  ${step.title ?? ""}`);
  });
}

try { main(); } catch (error) { console.error("draft-frames: " + error.message); process.exitCode = 1; }
