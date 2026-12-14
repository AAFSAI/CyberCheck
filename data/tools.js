/*
 * CyberGuidePost: free tool directory by level (outline v0.3, section 6).
 * Copyright (C) 2026 Remote and Mobile Applications Technologies Pty Ltd
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Each area lists link ids (data/links.js) per level. A user sees their
 * own level and every level below it.
 */
window.CC = window.CC || {};

window.CC.TOOLS = [
  { area: "Overall health",
    starter: ["healthCheck", "sbHandbook"], confident: ["e8"], technical: ["e8mate"] },
  { area: "Breached accounts and passwords",
    starter: ["hibp", "bitwarden", "keepassxc"], confident: ["hibpDomain"], technical: [] },
  { area: "Email and domain spoofing",
    starter: ["internetNl"], confident: ["msDmarc", "gwsDmarc"], technical: ["checkdmarc"] },
  { area: "Website",
    starter: ["sslLabs", "observatory"], confident: [], technical: ["testssl", "wpscan", "nuclei"] },
  { area: "Microsoft 365 / Google Workspace",
    starter: ["msSecurityDefaults", "gws2sv"], confident: ["msSecureScore", "gwsChecklist"], technical: ["maester", "scubaGear", "scubaGoggles"] },
  { area: "Computers, phones and updates",
    starter: ["howTo"], confident: ["sbDevices", "aiSmall", "aiMedium"], technical: ["hardeningKitty", "e8mate"] },
  { area: "Network and Wi-Fi",
    starter: ["sbDevices"], confident: [], technical: ["nmap", "greenbone"] },
  { area: "Scams and staff",
    starter: ["sbAI", "sbThreats", "scamwatch", "sbStaff"], confident: [], technical: [] },
  { area: "Help and incidents",
    starter: ["helpCybercrime", "sbcrs", "scamwatch"], confident: ["oaicNdb"], technical: [] }
];
