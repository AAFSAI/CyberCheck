/*
 * CyberGuidePost: who built it, and RMAT's other services.
 * Copyright (C) 2026 Remote and Mobile Applications Technologies Pty Ltd
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Kept as data so the wording can change without touching app code.
 * Rules (owner direction, 14 December 2026):
 *  - CyberGuidePost stays free with no paywall, sign-up or data capture.
 *  - Say plainly that RMAT does NOT provide cyber security services.
 *  - Mentions of RMAT's other services are clearly labelled "From RAMA
 *    Technologies", sit beside relevant steps only, and never replace or
 *    delay the free guidance. At most one per checklist.
 *  - Service descriptions come from ramatechnologies.com.au (checked
 *    14 December 2026). rDBA per owner (14 December 2026): RMAT's
 *    cyber-encrypted, Resonance-Based Storage Architecture (RBSA) product.
 *    No rDBA web page yet, so its links go to the home page.
 */
window.CC = window.CC || {};

(function () {
  var SITE = "https://www.ramatechnologies.com.au/";
  var REF = "?utm_source=cyberguidepost&utm_medium=referral";

  window.CC.RMAT = {
    shortName: "RAMA Technologies",
    legalName: "Remote and Mobile Applications Technologies Pty Ltd",
    tagline: "We build intelligent systems, and the discipline to run them.",
    site: SITE + REF,
    siteLabel: "ramatechnologies.com.au",
    email: "info@ramatechnologies.com.au",

    whyWeBuiltIt: "We built CyberGuidePost because AI-driven attacks now hit Australian small businesses every day, and the free help that exists is scattered. We give it away so every business can make a start.",

    notCyber: "RAMA Technologies does not provide cyber security services, such as security assessments, monitoring or incident response, and nothing in CyberGuidePost is for sale. For hands-on cyber help, use the free government services listed here or a qualified cyber security provider.",

    // Services, from ramatechnologies.com.au (14 December 2026), plus rDBA.
    services: [
      // rDBA is on hold (owner, 14 December 2026: "not ready yet").
      // Set enabled: true to show it and its three notes below again.
      { id: "rdba", name: "rDBA: encrypted data storage", enabled: false,
        text: "Cyber-encrypted data storage built on our Resonance-Based Storage Architecture (RBSA)." },
      { id: "appdev", name: "Application development",
        text: "Web, mobile and enterprise applications, from new builds to modernising older systems." },
      { id: "aidev", name: "AI development",
        text: "Custom AI models and agentic systems built into real business workflows." },
      { id: "aigov", name: "AI governance",
        text: "Risk frameworks, model assurance and regulatory readiness for AI." },
      { id: "fingov", name: "Financial governance",
        text: "Budget control, risk and controls, and technology cost optimisation." },
      { id: "pm", name: "Project and change management",
        text: "Program leadership, delivery and adoption support for new systems." }
    ],

    // Contextual notes shown beside a related checklist step.
    // key = checklist item id; service = id above. Notes for a service with
    // enabled: false are kept here but not shown.
    hooks: {
      "q-backup": { service: "rdba",
        text: "Deciding where to keep your most important business data? rDBA is our cyber-encrypted storage, built on our Resonance-Based Storage Architecture." },
      "e8-bk-1": { service: "rdba",
        text: "Want a copy of important data held in encrypted storage? rDBA is our cyber-encrypted storage, built on our Resonance-Based Storage Architecture." },
      "c-backup": { service: "rdba",
        text: "Need somewhere separate from Microsoft 365 or Google to keep important data? rDBA is our cyber-encrypted storage architecture." },
      "w-updates": { service: "appdev",
        text: "Website or app built on an older platform that's hard to keep updated? Our application development team modernises older systems." },
      "s-ai-use": { service: "aigov",
        text: "Rolling out AI tools across the business? Our AI governance practice helps set the rules, risk controls and evidence." }
    }
  };
})();
