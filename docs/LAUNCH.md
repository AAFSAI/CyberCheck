# Launch checklist: CyberGuidePost 1.0

Status as at 14 December 2026.

## Done

| Check | Result |
|---|---|
| Every external link (41) opened and confirmed official, live and free | Passed 14 December 2026; one step reworded (Scamwatch has no email alert sign-up) |
| Data validation (`node tools/validate-data.mjs`) | 9 checklists, 90 steps, 41 links, 17 questions; no errors |
| Accessibility scan (axe-core, WCAG 2 A and AA) on welcome, question and full plan screens | No violations after contrast fixes |
| End-to-end test in a browser: question flow, level change, ticks saved after reload, print layout, phone width | Passed |
| Privacy: no cookies, analytics, fonts or scripts from other sites; Content Security Policy blocks all network requests | In place |
| Single-file version (`dist/cyberguidepost.html`) opens by double-click and works offline | Passed |
| Weekly automatic link check (GitHub Actions, Mondays 9am AEST) | Added in `.github/workflows/checks.yml` |
| RAMA Technologies branding; "does not provide cyber security services" statement | On every screen footer, welcome, plan and printout |

## For the owner before going public

1. ~~Make the repository public~~ Done: confirmed public on 14 December 2026.
2. ~~Turn on GitHub Pages~~ Done 14 December 2026: live at https://aafsai.github.io/CyberCheck/.
3. **Confirm the product name** "CyberGuidePost" (working name in the strategy doc) and the document ID RMAT-CYB-UM-001.
4. **Solicitor review** of the Terms of Use v0.5 (RMAT-CYB-TC-001) and Privacy Notice v0.1 (RMAT-CYB-PN-001), especially the no-liability statement and AUD 10 cap (clauses 1 and 17), the indemnity (clause 18) and the ACL section 64A clause (16). The app already shows both and requires the "I agree" tick before use.
5. **Check the live link** on a phone and a laptop: run the check end to end, print the plan, and download the 90-day reminder.
6. **Fill in the repository's About box:** the live link in the Website field, and topics `cyber-security`, `small-business`, `australia`, `essential-eight`.
7. **Optional:** add a CyberGuidePost page or link on ramatechnologies.com.au. rDBA is on hold (owner, 14 December 2026), so no rDBA page is needed for launch.

## After launch

- Watch the weekly link-check run; fix any failures and update `checked` dates.
- Review the checklists against cyber.gov.au every quarter.
- Collect feedback from 5 to 10 pilot businesses, mixing non-technical owners and businesses with an outside IT provider, using the questions in [PILOT-FEEDBACK.md](PILOT-FEEDBACK.md). Fix what most people trip over.
- Quote or name pilot businesses only with their written permission (question 15).
- Rebuild the single file (`node tools/build-single-file.mjs`) after any change to checklists or links.
