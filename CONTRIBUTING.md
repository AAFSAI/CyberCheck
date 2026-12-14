# Contributing to CyberGuidePost

Thank you for helping Australian businesses stay safer. Contributions are welcome from security professionals, IT providers and business owners.

## Ground rules

- **Free means free.** No paid tiers, upsells, affiliate links, sponsored placement, trackers or analytics.
- **Official sources first.** Link to the official government page or the tool's own project page, never a mirror or a vendor's lead-capture page.
- **Plain English.** Write for someone who looks after IT but isn't a security professional. Aim for a Year 8 reading level, and explain any jargon in one line.
- **No overclaiming.** CyberGuidePost is a self-check. Never describe results as an assessment, certification or maturity level.
- **Scan only what you own.** Any tool that scans or tests systems must carry the ownership warning and be limited to the Technical level.

## Changing a checklist or link

1. Edit `data/checklists.js`, `data/links.js` or `data/tools.js`.
2. Give new items a new, unique `id`. Never rename or reuse an existing `id`, because people's saved progress depends on it.
3. Set the `checked` date on any link you add or confirm.
4. Run `node tools/check-links.mjs` and open `index.html` to try your change.
5. Open a pull request saying what changed and the source you relied on.

## Licence

By contributing you agree your contribution is released under the GNU Affero General Public License v3.0.
