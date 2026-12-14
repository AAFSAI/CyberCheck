#!/usr/bin/env node
/*
 * Checks the data files for mistakes: unknown link ids, duplicate item ids,
 * missing fields and unknown Essential Eight keys. Run before every release.
 * Copyright (C) 2026 Remote and Mobile Applications Technologies Pty Ltd
 * SPDX-License-Identifier: AGPL-3.0-only
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const ctx = { window: {} };
for (const f of ["links", "questions", "checklists", "tools", "rmat"]) vm.runInNewContext(readFileSync(`${root}data/${f}.js`, "utf8"), ctx);
const { LINKS, CHECKLISTS, TOOLS, E8, RMAT, QUESTIONS } = ctx.window.CC;
const errors = [];
const ids = new Set();
for (const cl of CHECKLISTS) {
  for (const it of cl.items) {
    if (ids.has(it.id)) errors.push(`duplicate item id ${it.id}`);
    ids.add(it.id);
    for (const k of ["title", "why", "how", "time", "who", "priority"]) if (!it[k]) errors.push(`${it.id}: missing ${k}`);
    if (it.e8 && !E8[it.e8]) errors.push(`${it.id}: unknown e8 key ${it.e8}`);
    for (const l of it.links || []) if (!LINKS[l]) errors.push(`${it.id}: unknown link ${l}`);
  }
}
for (const t of TOOLS) for (const lv of ["starter", "confident", "technical"]) for (const l of t[lv] || []) if (!LINKS[l]) errors.push(`tools ${t.area}: unknown link ${l}`);
for (const [id, h] of Object.entries(RMAT.hooks)) {
  if (!ids.has(id)) errors.push(`hook on unknown item ${id}`);
  if (!RMAT.services.some((s) => s.id === h.service)) errors.push(`hook ${id}: unknown service ${h.service}`);
}
for (const [id, l] of Object.entries(LINKS)) if (!/^https:\/\//.test(l.url) || !l.checked) errors.push(`link ${id}: needs https url and checked date`);
console.log(`${CHECKLISTS.length} checklists, ${ids.size} items, ${Object.keys(LINKS).length} links, ${QUESTIONS.length} questions.`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Data OK.");
