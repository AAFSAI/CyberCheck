#!/usr/bin/env node
/*
 * Builds dist/cyberguidepost.html: the whole wizard in ONE file that anyone can
 * open by double-clicking, email to a colleague, or put on any website.
 * Copyright (C) 2026 Remote and Mobile Applications Technologies Pty Ltd
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Usage: node tools/build-single-file.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (p) => readFileSync(root + p, "utf8");
let html = read("index.html");

// Inline the stylesheet and scripts. "</script" inside code is escaped so it
// cannot close the tag early.
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/, (_, href) => `<style>\n${read(href)}\n</style>`);
html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, src) =>
  `<script>\n/* ${src} */\n${read(src).replace(/<\/script/gi, "<\\/script")}\n</script>`);

// The multi-file version uses a strict CSP that forbids inline scripts. The
// single file is all inline, so it gets a policy that allows its own inline
// code but still blocks every network request.
html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/,
  `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'">`);
html = html.replace('<a href="LICENSE">GNU AGPL-3.0</a>',
  '<a href="https://github.com/AAFSAI/CyberCheck/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">GNU AGPL-3.0</a>');

mkdirSync(root + "dist", { recursive: true });
writeFileSync(root + "dist/cyberguidepost.html", html);
console.log(`Wrote dist/cyberguidepost.html (${Math.round(html.length / 1024)} KB)`);
