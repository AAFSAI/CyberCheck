/*
 * CyberGuidePost: link registry.
 * Copyright (C) 2026 Remote and Mobile Applications Technologies Pty Ltd
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Every external link the wizard shows lives here, so the link checker
 * (tools/check-links.mjs) can test them all in one place.
 * "checked" is the date a person last confirmed the page is official,
 * live and still free. Update it whenever you re-check a link.
 */
window.CC = window.CC || {};

window.CC.LINKS = {
  // ---- Australian Government (ASD / ACSC, business.gov.au, ACCC, OAIC) ----
  healthCheck: {
    title: "Cyber Health Check (Australian Government, 5 minutes, anonymous)",
    url: "https://www.cyber.gov.au/cyberhealthcheck",
    owner: "Australian Government", checked: "2026-12-14"
  },
  sbHandbook: {
    title: "Small business cyber security handbook (ASD)",
    url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook",
    owner: "ASD", checked: "2026-12-14"
  },
  sbAccounts: {
    title: "Handbook: securing accounts and identities (ASD)",
    url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/securing-accounts-and-identities",
    owner: "ASD", checked: "2026-12-14"
  },
  sbDevices: {
    title: "Handbook: protecting devices, systems and networks (ASD)",
    url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/protecting-devices-systems-and-networks",
    owner: "ASD", checked: "2026-12-14"
  },
  sbThreats: {
    title: "Handbook: common cyber threats to small businesses (ASD)",
    url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/common-cyber-threats-to-small-businesses",
    owner: "ASD", checked: "2026-12-14"
  },
  sbData: {
    title: "Handbook: protecting business and customer data (ASD)",
    url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/protecting-business-customer-data",
    owner: "ASD", checked: "2026-12-14"
  },
  sbStaff: {
    title: "Handbook: educate staff on good cyber security practices (ASD)",
    url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/educate-staff-on-good-cyber-security-practices",
    owner: "ASD", checked: "2026-12-14"
  },
  sbAI: {
    title: "Handbook: using AI securely and spotting AI-enabled scams (ASD)",
    url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/using-ai-securely-in-your-business",
    owner: "ASD", checked: "2026-12-14"
  },
  howTo: {
    title: "Step-by-step how-to guides for Apple, Google and Microsoft devices (ASD)",
    url: "https://www.cyber.gov.au/guidance/how-to-guides-for-small-business",
    owner: "ASD", checked: "2026-12-14"
  },
  e8: {
    title: "Essential Eight explained (ASD)",
    url: "https://www.cyber.gov.au/publication/essential-eight-explained",
    owner: "ASD", checked: "2026-12-14"
  },
  aiSmall: {
    title: "Defending against AI-enabled cyber attacks: guidance for small businesses (ASD, July 2026)",
    url: "https://www.cyber.gov.au/publication/defending-against-ai-enabled-cyber-attacks-guidance-for-small-businesses",
    owner: "ASD", checked: "2026-12-14"
  },
  aiMedium: {
    title: "Defending against AI-enabled cyber attacks: guidance for medium-sized businesses (ASD, July 2026)",
    url: "https://www.cyber.gov.au/publication/defending-against-ai-enabled-cyber-attacks-guidance-for-medium-sized-businesses",
    owner: "ASD", checked: "2026-12-14"
  },
  helpCybercrime: {
    title: "Help during a cybercrime, including ReportCyber (ASD)",
    url: "https://www.cyber.gov.au/guidance/help-during-a-cybercrime",
    owner: "ASD", checked: "2026-12-14"
  },
  sbcrs: {
    title: "Small Business Cyber Resilience Service, free for 19 staff or fewer (business.gov.au)",
    url: "https://business.gov.au/expertise-and-advice/small-business-cyber-resilience-service",
    owner: "Australian Government", checked: "2026-12-14"
  },
  idcareSmallBiz: {
    title: "IDCARE small business support form",
    url: "https://idcare.org/smallbusiness",
    owner: "IDCARE (not-for-profit)", checked: "2026-12-14"
  },
  scamwatch: {
    title: "Scamwatch: report and learn about scams (ACCC)",
    url: "https://www.scamwatch.gov.au",
    owner: "ACCC", checked: "2026-12-14"
  },
  oaicNdb: {
    title: "Notifiable Data Breaches scheme (OAIC)",
    url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches",
    owner: "OAIC", checked: "2026-12-14"
  },

  // ---- Free online checkers (browser only) ----
  hibp: {
    title: "Have I Been Pwned: check if an email address was in a data breach",
    url: "https://haveibeenpwned.com",
    owner: "Troy Hunt", checked: "2026-12-14"
  },
  hibpDomain: {
    title: "Have I Been Pwned domain search (free for small domains; verify you own the domain)",
    url: "https://haveibeenpwned.com/DomainSearch",
    owner: "Troy Hunt", checked: "2026-12-14"
  },
  internetNl: {
    title: "Internet.nl: free website and email standards test (SPF, DKIM, DMARC, HTTPS)",
    url: "https://internet.nl",
    owner: "Dutch Internet Standards Platform (non-commercial)", checked: "2026-12-14"
  },
  sslLabs: {
    title: "SSL Labs server test: check your website's HTTPS set-up",
    url: "https://www.ssllabs.com/ssltest/",
    owner: "Qualys (free service)", checked: "2026-12-14"
  },
  observatory: {
    title: "MDN HTTP Observatory: check your website's security headers",
    url: "https://developer.mozilla.org/en-US/observatory",
    owner: "Mozilla", checked: "2026-12-14"
  },

  // ---- Vendor guidance (admin consoles) ----
  msSecurityDefaults: {
    title: "Microsoft: security defaults (turns on MFA for everyone in Microsoft 365)",
    url: "https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults",
    owner: "Microsoft", checked: "2026-12-14"
  },
  msSecureScore: {
    title: "Microsoft Secure Score (free in every Microsoft 365 tenant)",
    url: "https://learn.microsoft.com/en-us/defender-xdr/microsoft-secure-score",
    owner: "Microsoft", checked: "2026-12-14"
  },
  msDmarc: {
    title: "Microsoft: set up DMARC for Microsoft 365 domains",
    url: "https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure",
    owner: "Microsoft", checked: "2026-12-14"
  },
  gws2sv: {
    title: "Google Workspace: deploy 2-Step Verification",
    url: "https://knowledge.workspace.google.com/admin/security/deploy-2-step-verification",
    owner: "Google", checked: "2026-12-14"
  },
  gwsChecklist: {
    title: "Google Workspace security checklist for small businesses (1 to 100 users)",
    url: "https://knowledge.workspace.google.com/admin/security/security-checklist-for-small-businesses-1-100-users",
    owner: "Google", checked: "2026-12-14"
  },
  gwsDmarc: {
    title: "Google Workspace: set up DMARC",
    url: "https://knowledge.workspace.google.com/admin/security/set-up-dmarc",
    owner: "Google", checked: "2026-12-14"
  },

  // ---- Free password managers (examples, not endorsements) ----
  bitwarden: {
    title: "Bitwarden (open-source password manager, free plan)",
    url: "https://bitwarden.com",
    owner: "Bitwarden", checked: "2026-12-14"
  },
  keepassxc: {
    title: "KeePassXC (open-source, offline password manager)",
    url: "https://keepassxc.org",
    owner: "KeePassXC team", checked: "2026-12-14"
  },

  // ---- Open-source tools for the Technical level ----
  scubaGear: {
    title: "ScubaGear: checks Microsoft 365 settings against CISA baselines (PowerShell)",
    url: "https://github.com/cisagov/ScubaGear",
    owner: "CISA (US)", checked: "2026-12-14"
  },
  scubaGoggles: {
    title: "ScubaGoggles: checks Google Workspace settings against CISA baselines",
    url: "https://github.com/cisagov/ScubaGoggles",
    owner: "CISA (US)", checked: "2026-12-14"
  },
  maester: {
    title: "Maester: 200+ automated Microsoft 365 and Entra security tests",
    url: "https://maester.dev",
    owner: "Community project", checked: "2026-12-14"
  },
  checkdmarc: {
    title: "checkdmarc: command-line SPF and DMARC checker",
    url: "https://github.com/domainaware/checkdmarc",
    owner: "Community project", checked: "2026-12-14"
  },
  testssl: {
    title: "testssl.sh: detailed HTTPS / TLS checker for your own servers",
    url: "https://testssl.sh",
    owner: "Community project", checked: "2026-12-14"
  },
  wpscan: {
    title: "WPScan: WordPress vulnerability scanner (your own sites only)",
    url: "https://github.com/wpscanteam/wpscan",
    owner: "WPScan team", checked: "2026-12-14"
  },
  nuclei: {
    title: "Nuclei: template-based vulnerability scanner (your own systems only)",
    url: "https://github.com/projectdiscovery/nuclei",
    owner: "ProjectDiscovery", checked: "2026-12-14"
  },
  nmap: {
    title: "Nmap: network discovery and port scanner (your own network only)",
    url: "https://nmap.org",
    owner: "Nmap project", checked: "2026-12-14"
  },
  greenbone: {
    title: "Greenbone Community Edition (OpenVAS): vulnerability scanner",
    url: "https://greenbone.github.io/docs/latest/",
    owner: "Greenbone", checked: "2026-12-14"
  },
  hardeningKitty: {
    title: "HardeningKitty: checks Windows settings against hardening lists",
    url: "https://github.com/scipag/HardeningKitty",
    owner: "Community project", checked: "2026-12-14"
  },
  e8mate: {
    title: "e8mate: open-source Essential Eight ML1 checks for Windows (early release)",
    url: "https://github.com/boonchuan/e8mate",
    owner: "Community project", checked: "2026-12-14"
  }
};
