#!/usr/bin/env node
/*
 * CyberGuidePost link checker.
 * Copyright (C) 2026 Remote and Mobile Applications Technologies Pty Ltd
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Usage:  node tools/check-links.mjs
 * Loads data/links.js, requests every URL (HEAD, then GET if needed) and
 * prints a status table. Exits with code 1 if any link fails, so it can run
 * in CI on a weekly schedule. Needs Node 18 or later (built-in fetch).
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(root + "data/links.js", "utf8"), sandbox);
const links = sandbox.window.CC.LINKS;

const UA = "Mozilla/5.0 (compatible; CyberGuidePost-link-checker)";
async function check(url) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const res = await fetch(url, { method, redirect: "follow", headers: { "user-agent": UA },
        signal: AbortSignal.timeout(20000) });
      if (res.ok) return { ok: true, status: res.status, final: res.url };
      if (method === "GET") return { ok: false, status: res.status, final: res.url };
    } catch (e) {
      if (method === "GET") return { ok: false, status: e.name || "error", final: "" };
    }
  }
}

const ids = Object.keys(links);
let failed = 0;
const results = await Promise.all(ids.map(async (id) => ({ id, ...(await check(links[id].url)) })));
for (const r of results) {
  const l = links[r.id];
  const moved = r.final && r.final.replace(/\/$/, "") !== l.url.replace(/\/$/, "") ? `  -> ${r.final}` : "";
  console.log(`${r.ok ? "OK  " : "FAIL"} ${String(r.status).padEnd(5)} ${r.id.padEnd(20)} ${l.url}${moved}`);
  if (!r.ok) failed++;
}
console.log(`\n${ids.length - failed} of ${ids.length} links OK.`);
process.exit(failed ? 1 : 0);
