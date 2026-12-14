Remote and Mobile Applications Technologies Pty Ltd  ·  RMAT-CYB-UM-001

# CyberGuidePost

**A free, private, step-by-step cyber security self-check for Australian small and medium businesses.**

CyberGuidePost asks about 15 short questions, works out how comfortable you are with technology and what your business runs on, then gives you a personal plan: plain-English checklists ordered by risk, each step linked to a free tool or official Australian Government guidance. It runs entirely in your web browser. Nothing you enter is sent anywhere.

| Field | Value |
|---|---|
| Document ID | RMAT-CYB-UM-001 (proposed) |
| Version | 1.2 · December 2026 |
| Date | 14 December 2026 |
| Status | Release 1.0, ready for launch (see [docs/LAUNCH.md](docs/LAUNCH.md)); all 41 links checked against cyber.gov.au, business.gov.au and vendor pages on 14 December 2026 |
| Owner | RMAT |
| Classification | Public |
| Audience / applies to | Anyone who looks after IT in an Australian business of 1 to 200 staff; contributors |
| Licence | GNU Affero General Public License v3.0 ([LICENSE](LICENSE)) |
| Source | https://github.com/AAFSAI/CyberCheck |

## Contents

1. About this manual
2. Acronyms and definitions
3. Using CyberGuidePost
4. Running or hosting it yourself
5. How it works
6. Keeping it current
7. Contributing
8. Revision history

## 1. About this manual

### 1.1 Purpose
Explains what CyberGuidePost does, how to use it, how to host it, and how to keep its checklists and links current.

### 1.2 Audience
- **Business users:** read sections 3 and 4.
- **IT providers and contributors:** read all sections.

### 1.3 Scope
Covers Phase 1: a self-help guidance wizard. It does **not** scan, test or connect to any of your systems. It is not a certified Essential Eight assessment, a penetration test or professional advice. Automated checks are planned for a later phase.

### 1.4 Conventions
Button and screen names appear in **bold**. Numbered lists are steps in order; bullet lists are facts.

## 2. Acronyms and definitions

| Term | Meaning |
|---|---|
| ACSC | Australian Cyber Security Centre, part of ASD |
| ASD | Australian Signals Directorate |
| DKIM / DMARC / SPF | Email settings that stop criminals sending email in your name |
| E8 | Essential Eight: ASD's eight baseline strategies to reduce cyber risk |
| ML1 | Essential Eight Maturity Level One |
| MFA | Multi-factor authentication: a code or app approval as well as a password |
| MSP | Managed service provider: an outside IT provider |
| SBCRS | Small Business Cyber Resilience Service, run by IDCARE, free for businesses with 19 or fewer staff |

## 3. Using CyberGuidePost

1. Open CyberGuidePost in a web browser.
2. Select **Start the check** and answer the questions. If something is happening right now, answer **Yes** to the first question to see who to call.
3. On the **Your level** screen, accept the suggested level (Starter, Confident or Technical) or pick another. The level only changes how steps are explained and which tools are offered.
4. Select **Show my plan**. Start with **Owner summary: your next five steps**.
5. Open each checklist, follow the steps, and tick each one off. Progress is saved in this browser.
6. Select **Print or save as PDF** to give the plan to the owner, your IT provider or an insurer.
7. Select **90-day reminder (calendar file)** and add it to your calendar. When it comes up, open CyberGuidePost in the same browser and update your answers.

**Where your data goes:** nowhere. Answers and ticks are stored in your browser's local storage on this device only. **Export my answers** saves a file you can keep; **Start over** clears everything.

**Known limitations:** progress is per browser, so a different computer or browser starts fresh. Clearing browser data clears your progress; export your answers first.

### The nine checklists

| Checklist | Shown to |
|---|---|
| Quick wins in one day | Everyone |
| Essential Eight Maturity Level One, in plain English | Confident, Technical |
| Email and domain protection | Confident, Technical, if you use your own email domain |
| Microsoft 365 or Google Workspace basics | Confident, Technical, if you use either |
| AI scams and staff awareness | Everyone |
| Website and online shop | Everyone with a website |
| Working with your IT provider | Starter, Confident, if you use an IT provider |
| Staff joining and leaving | Everyone with 5 or more staff |
| If something goes wrong | Everyone |

Starters whose business would benefit from a more technical checklist can select **Show them** to see it and pass it to their IT provider.

## 4. Running or hosting it yourself

CyberGuidePost is a static web page with no server, build step or database. **Business users never need GitHub:** see [docs/SHARING.md](docs/SHARING.md) for the plain-English options.

- **One file to share:** `dist/cyberguidepost.html` holds the whole wizard. Email it or share it from cloud storage; users double-click it and it opens in their browser, offline. Rebuild it after any change with `node tools/build-single-file.mjs`.
- **On your own computer:** download the repository (Code, then Download ZIP), unzip it, and open `index.html` in a browser. It works offline.
- **Free hosting with GitHub Pages:** in the repository go to Settings, then Pages, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
- **Any web server:** copy the files as they are. No configuration is needed.

The page sets a strict Content Security Policy: no third-party scripts, fonts, analytics or network calls.

## 5. How it works

| File | What it holds |
|---|---|
| `index.html` | Page shell, footer disclaimer and hotline |
| `assets/app.js` | Wizard logic: questions, level, plan, progress, print and exports |
| `assets/styles.css` | Styles, including print layout |
| `data/questions.js` | The questions and level descriptions |
| `data/checklists.js` | The nine checklists and their items, with Essential Eight mapping |
| `data/tools.js` | Free tool directory by area and level |
| `data/links.js` | Every external link, with its owner and last-checked date |
| `tools/check-links.mjs` | Link checker |
| `tools/validate-data.mjs` | Checks the data files for mistakes (unknown links, duplicate ids) |
| `.github/workflows/checks.yml` | Runs the data check on every push and the link check every Monday |
| `docs/LAUNCH.md` | Launch checklist and owner actions |
| `tools/build-single-file.mjs` | Builds `dist/cyberguidepost.html`, the one-file version for sharing |
| `data/legal.js` | Terms of Use (RMAT-CYB-TC-001 Part A) and Privacy Notice text shown in the app |
| `docs/PRIVACY.md` | Privacy Notice (RMAT-CYB-PN-001) |
| `docs/SHARING.md` | How to give CyberGuidePost to business users |
| `docs/PILOT-FEEDBACK.md` | Feedback questions for pilot businesses |
| `data/rmat.js` | RMAT branding text, services list and the "From RAMA Technologies" notes |

**Level:** five "about you" questions each score one point for **Yes**. 0 to 1 is Starter, 2 to 3 is Confident, 4 to 5 is Technical.

**Plan:** each checklist and item can have a `when` rule (for example "uses Microsoft 365") and a `levels` list. The owner summary picks the five highest-priority unticked steps, at most two from any one checklist.

**Progress:** each checklist and each Essential Eight strategy shows **Not started**, **In progress** or **Done**, based on the ticks. This is self-reported and never shown as a maturity level.

### Who makes it, and what RMAT does not do

CyberGuidePost is a free tool from RAMA Technologies (Remote and Mobile Applications Technologies Pty Ltd). The page says plainly that **RAMA Technologies does not provide cyber security services** and that nothing in CyberGuidePost is for sale. It credits RMAT in the header, on the welcome screen, in an "About RAMA Technologies" section at the end of every plan, and on printed plans.

A few steps carry a short, clearly labelled **From RAMA Technologies** note about a related RMAT service (for example application development beside the website-updates step). Rules: at most one per checklist, never on screen in place of the free guidance, never printed with the steps. Wording and the services list live in `data/rmat.js`. A service can be switched off with `enabled: false`, which also hides its notes; rDBA is switched off until it is ready. Links to the RMAT website carry `utm_source=cyberguidepost` so RMAT can see visits that came from the tool; CyberGuidePost itself still sends no data anywhere.

## 6. Keeping it current

Links and advice go stale. Check every link at least monthly:

```bash
node tools/check-links.mjs
```

It needs Node.js 18 or later, prints a status line for each link, and exits with an error if any fail. When you confirm a link, update its `checked` date in `data/links.js`. Prefer official government or project pages; never add affiliate or sponsored links.

## 7. Contributing

Checklists and links are plain data files, so you can suggest changes without touching the app code. See [CONTRIBUTING.md](CONTRIBUTING.md).

## 8. Revision history

| Version | Date | Author | Summary |
|---|---|---|---|
| 1.2 | 14 December 2026 | RMAT | Terms of Use acceptance checkbox (Start stays disabled until ticked; acceptance saved on the device and asked again when the terms version changes), in-app Terms of Use v0.5 (free guide, no liability to the extent the law allows) and Privacy Notice v0.1, Part B footer, printed report notice and footer |
| 1.1 | 14 December 2026 | RMAT | Product renamed from CyberCheck to CyberGuidePost (owner decision); single file is now `dist/cyberguidepost.html`; saved progress carries over |
| 1.0.1 | 14 December 2026 | RMAT | rDBA mentions switched off until the product is ready (text kept in `data/rmat.js`) |
| 1.0 | 14 December 2026 | RMAT | Release for launch: all 41 links verified, accessibility fixes (contrast), data validator, weekly automatic link check, favicon, launch checklist |
| 0.3 | 14 December 2026 | RMAT | Stronger RAMA Technologies presence: header credit, welcome panel, About section, print credit; clear statement that RMAT does not provide cyber security services; labelled notes for rDBA and other RMAT services |
| 0.2 | 14 December 2026 | RMAT | Added the single-file version (`dist/cybercheck.html`) and plain-English sharing guide for non-technical users |
| 0.1 | 14 December 2026 | RMAT | First working version of the Phase 1 wizard: level questions, nine checklists, Essential Eight progress, tool directory, print and calendar reminder |

---

© 2026 Remote and Mobile Applications Technologies Pty Ltd. Released under the GNU AGPL-3.0.
CyberGuidePost — Version 1.2
