/*
 * CyberGuidePost: wizard questions.
 * Copyright (C) 2026 Remote and Mobile Applications Technologies Pty Ltd
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Two groups: "level" questions place the user as Starter, Confident or
 * Technical; "business" questions decide which checklists apply.
 * type: "single" (one answer) or "multi" (tick all that apply).
 */
window.CC = window.CC || {};

window.CC.LEVELS = {
  starter: {
    name: "Starter",
    blurb: "You use computers every day but have not changed security settings. Your plan uses short steps, browser-only tools, and questions to ask your IT provider."
  },
  confident: {
    name: "Confident",
    blurb: "You can sign in to an admin page and follow step-by-step guides. Your plan adds admin-console checklists and free online checkers."
  },
  technical: {
    name: "Technical",
    blurb: "You are happy to install software and read technical output. Your plan adds open-source tools, with safe-use notes."
  }
};

window.CC.QUESTIONS = [
  // ---------- Step 1: about you (sets the level) ----------
  {
    id: "incident", group: "start", type: "single",
    text: "First, are you dealing with a suspected cyber attack, hacked account or scam right now?",
    options: [
      { v: "yes", label: "Yes, something is happening now" },
      { v: "no", label: "No" }
    ]
  },
  {
    id: "lvAdmin", group: "level", type: "single", score: true,
    text: "Have you ever signed in to the admin page of Microsoft 365, Google Workspace or your website host?",
    help: "Not your own mailbox: the page where you add users or change settings for the whole business.",
    options: [{ v: "yes", label: "Yes" }, { v: "no", label: "No" }, { v: "unsure", label: "Not sure" }]
  },
  {
    id: "lvRouter", group: "level", type: "single", score: true,
    text: "Have you ever changed a setting on your office router or Wi-Fi, other than the Wi-Fi password?",
    options: [{ v: "yes", label: "Yes" }, { v: "no", label: "No" }, { v: "unsure", label: "Not sure" }]
  },
  {
    id: "lvDns", group: "level", type: "single", score: true,
    text: "Could you add a DNS record for your business domain if a guide told you how?",
    help: "DNS records are settings at your domain registrar (for example the company you bought yourbusiness.com.au from).",
    options: [{ v: "yes", label: "Yes" }, { v: "no", label: "No" }, { v: "unsure", label: "Not sure what that is" }]
  },
  {
    id: "lvCli", group: "level", type: "single", score: true,
    text: "Have you installed or run software from a command line, such as Terminal or PowerShell?",
    options: [{ v: "yes", label: "Yes" }, { v: "no", label: "No" }]
  },
  {
    id: "lvReport", group: "level", type: "single", score: true,
    text: "Would you be comfortable reading a technical report, such as a list of open network ports?",
    options: [{ v: "yes", label: "Yes" }, { v: "no", label: "No" }, { v: "unsure", label: "Maybe, with help" }]
  },

  // ---------- Step 2: about your business ----------
  {
    id: "staff", group: "business", type: "single",
    text: "How many people work in the business, including you?",
    options: [
      { v: "1-4", label: "1 to 4" },
      { v: "5-19", label: "5 to 19" },
      { v: "20-49", label: "20 to 49" },
      { v: "50-200", label: "50 to 200" },
      { v: "200+", label: "More than 200" }
    ]
  },
  {
    id: "platform", group: "business", type: "single",
    text: "Which email and office system does the business use?",
    options: [
      { v: "m365", label: "Microsoft 365 (Outlook, Teams)" },
      { v: "google", label: "Google Workspace (Gmail with our own domain)" },
      { v: "other", label: "Something else, or personal Gmail / Outlook.com accounts" },
      { v: "unsure", label: "Not sure" }
    ]
  },
  {
    id: "domain", group: "business", type: "single",
    text: "Do you send email from your own domain (for example you@yourbusiness.com.au)?",
    options: [{ v: "yes", label: "Yes" }, { v: "no", label: "No" }, { v: "unsure", label: "Not sure" }]
  },
  {
    id: "website", group: "business", type: "single",
    text: "Does the business have a website?",
    options: [
      { v: "none", label: "No website" },
      { v: "builder", label: "Yes, on a website builder (Wix, Squarespace, Shopify and similar)" },
      { v: "wordpress", label: "Yes, a WordPress site" },
      { v: "custom", label: "Yes, custom built or I'm not sure what it runs on" }
    ]
  },
  {
    id: "shop", group: "business", type: "single",
    text: "Do customers buy or pay online through your website?",
    showIf: function (a) { return a.website && a.website !== "none"; },
    options: [{ v: "yes", label: "Yes" }, { v: "no", label: "No" }]
  },
  {
    id: "it", group: "business", type: "single",
    text: "Who looks after IT?",
    options: [
      { v: "me", label: "Me" },
      { v: "staff", label: "Someone on staff" },
      { v: "provider", label: "An outside IT provider (MSP)" },
      { v: "nobody", label: "Nobody really" }
    ]
  },
  {
    id: "devices", group: "business", type: "multi",
    text: "What devices are used for work? Tick all that apply.",
    options: [
      { v: "windows", label: "Windows PCs or laptops" },
      { v: "mac", label: "Macs" },
      { v: "mobile", label: "Phones or tablets" },
      { v: "byod", label: "Staff use their own personal devices" }
    ]
  },
  {
    id: "network", group: "business", type: "multi",
    text: "Which of these do you have? Tick all that apply.",
    options: [
      { v: "wifi", label: "Office Wi-Fi or router we manage" },
      { v: "server", label: "A server or NAS in the office" },
      { v: "remote", label: "Remote access into the office (VPN or remote desktop)" },
      { v: "none", label: "None of these" }
    ]
  },
  {
    id: "data", group: "business", type: "multi",
    text: "What sensitive information does the business hold? Tick all that apply.",
    options: [
      { v: "personal", label: "Customer personal details (names, addresses, ID documents)" },
      { v: "health", label: "Health information" },
      { v: "cards", label: "Card payments (taken by us or our website)" },
      { v: "none", label: "None of these" }
    ]
  },
  {
    id: "mfa", group: "business", type: "single",
    text: "Do all staff need a code or app approval as well as a password to get into email?",
    help: "This is called multi-factor authentication (MFA).",
    options: [
      { v: "all", label: "Yes, everyone" },
      { v: "some", label: "Some people" },
      { v: "none", label: "No" },
      { v: "unsure", label: "Not sure" }
    ]
  },
  {
    id: "backups", group: "business", type: "single",
    text: "Do you back up your important files and have you tested getting them back?",
    options: [
      { v: "tested", label: "Yes, and we've tested a restore" },
      { v: "untested", label: "We back up but have never tested a restore" },
      { v: "none", label: "No, or not sure" }
    ]
  }
];
