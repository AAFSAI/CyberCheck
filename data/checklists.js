/*
 * CyberGuidePost: the nine Phase 1 checklists (outline v0.3, section 8).
 * Copyright (C) 2026 Remote and Mobile Applications Technologies Pty Ltd
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Plain data so partners and the community can propose changes without
 * touching app code. Each checklist:
 *   id, title, intro, levels (who sees it by default), when(answers) optional
 * Each item:
 *   id         stable id (used to save progress; never reuse or renumber)
 *   title      what to do, as an instruction
 *   why        one sentence on why it matters
 *   how        string, or { starter, confident, technical } for level-specific steps
 *   time       rough effort ("15 min", "1 hour", "half a day", "project")
 *   who        who usually does it
 *   e8         Essential Eight strategy key, if it maps to one (see E8 below)
 *   priority   1 = do first, 2 = soon, 3 = when you can
 *   links      ids from data/links.js
 *   levels     optional: only show at these levels
 *   when       optional: function(answers) -> true to show
 */
window.CC = window.CC || {};

(function () {
  // Small helpers for "when" conditions.
  function has(a, key, v) { return Array.isArray(a[key]) && a[key].indexOf(v) !== -1; }
  function is(a, key, v) { return a[key] === v; }
  function ownDomain(a) { return a.domain === "yes" || a.platform === "m365" || a.platform === "google"; }
  function hasSite(a) { return a.website && a.website !== "none"; }
  function bigger(a) { return a.staff === "20-49" || a.staff === "50-200" || a.staff === "200+"; }

  window.CC.E8 = {
    patchApps: "Patch applications",
    patchOS: "Patch operating systems",
    mfa: "Multi-factor authentication",
    admin: "Restrict administrative privileges",
    appControl: "Application control",
    macros: "Restrict Microsoft Office macros",
    hardening: "User application hardening",
    backups: "Regular backups"
  };

  window.CC.CHECKLISTS = [
    // =====================================================================
    {
      id: "quick", title: "Quick wins in one day",
      intro: "The handful of steps that stop most attacks on small businesses. Start here, whatever your level.",
      levels: ["starter", "confident", "technical"],
      items: [
        {
          id: "q-healthcheck", title: "Take the government's 5-minute Cyber Health Check",
          why: "It gives you a baseline score you can compare against in three months.",
          how: "Answer the questions honestly. It is anonymous. Save or screenshot your result.",
          time: "5 min", who: "You", priority: 1, links: ["healthCheck"]
        },
        {
          id: "q-mfa-email", title: "Turn on multi-factor authentication (MFA) for every email account",
          why: "Stolen passwords are the most common way in. MFA stops most of these attacks even when the password is known.",
          how: {
            starter: "Ask your IT provider to switch MFA on for everyone, or follow the how-to guide for your system. Use an authenticator app rather than text messages where you can.",
            confident: "Microsoft 365: turn on security defaults or Conditional Access. Google Workspace: enforce 2-Step Verification. Check that no account is left out, including shared mailboxes people sign in to.",
            technical: "Enforce MFA tenant-wide (security defaults or Conditional Access / enforced 2SV), block legacy authentication, and prefer phishing-resistant methods (passkeys, FIDO2) for admins."
          },
          time: "1 hour", who: "You or your IT provider", e8: "mfa", priority: 1,
          links: ["sbAccounts", "msSecurityDefaults", "gws2sv"]
        },
        {
          id: "q-mfa-other", title: "Turn on MFA for banking, accounting software, cloud storage and social media",
          why: "These accounts hold money and data, and attackers target them next after email.",
          how: "Go to the security settings of each service and turn on two-step or multi-factor sign-in. Start with banking and accounting.",
          time: "30 min", who: "You", e8: "mfa", priority: 1, links: ["sbAccounts"]
        },
        {
          id: "q-updates", title: "Turn on automatic updates on every computer, phone and tablet",
          why: "AI tools let attackers find and use known weaknesses within days of a fix being released.",
          how: "Turn on automatic updates for the operating system, web browsers and apps. Restart devices at least weekly so updates install.",
          time: "30 min", who: "You or your IT provider", e8: "patchOS", priority: 1, links: ["howTo", "sbDevices"]
        },
        {
          id: "q-old-devices", title: "Find and replace devices that no longer get security updates",
          why: "Unsupported systems (for example Windows 10 without paid extended updates) stay open to every new attack.",
          how: "List each device and its operating system version. Anything the maker no longer updates should be upgraded or replaced.",
          time: "1 hour", who: "You or your IT provider", e8: "patchOS", priority: 2, links: ["sbDevices"]
        },
        {
          id: "q-password-manager", title: "Start using a password manager",
          why: "It lets everyone use a long, different password for every account without remembering them.",
          how: "Pick a reputable password manager, protect it with a long master password and MFA, and move your most important accounts in first.",
          time: "1 hour", who: "You", priority: 2, links: ["sbAccounts", "bitwarden", "keepassxc"]
        },
        {
          id: "q-hibp", title: "Check whether your email addresses appear in known data breaches",
          why: "Breached passwords are tried automatically against your accounts.",
          how: {
            starter: "Type each work email address into Have I Been Pwned. If one shows up, change that password everywhere it was used and turn on MFA.",
            confident: "Use the free domain search to see every breached address on your domain at once (you must prove you own the domain).",
            technical: "Set up domain search notifications so you hear about new breaches automatically."
          },
          time: "15 min", who: "You", priority: 2, links: ["hibp", "hibpDomain"]
        },
        {
          id: "q-admin", title: "Make sure day-to-day accounts are not administrator accounts",
          why: "If an admin account is phished, the attacker controls everything.",
          how: "Give admin rights only to the people who need them, and have them use a separate admin account only for admin tasks.",
          time: "30 min", who: "You or your IT provider", e8: "admin", priority: 2, links: ["sbAccounts"]
        },
        {
          id: "q-backup", title: "Back up important data, keep one copy offline, and test a restore",
          why: "A tested backup is what lets you recover from ransomware without paying.",
          how: "Follow the 3-2-1 rule: three copies, on two kinds of storage, one kept offline or offsite. Then restore one file to prove it works. Repeat the test every quarter.",
          time: "half a day", who: "You or your IT provider", e8: "backups", priority: 1,
          when: function (a) { return a.backups !== "tested"; }, links: ["sbData"]
        },
        {
          id: "q-backup-retest", title: "Schedule a quarterly restore test",
          why: "Backups fail silently; the only proof is a restore.",
          how: "Put a recurring calendar reminder in for a restore test every three months, and write down the result.",
          time: "15 min", who: "You or your IT provider", e8: "backups", priority: 3,
          when: function (a) { return a.backups === "tested"; }, links: ["sbData"]
        },
        {
          id: "q-wifi", title: "Change the router's default admin password and update its firmware",
          why: "Routers with default passwords or old firmware are scanned for and taken over automatically.",
          how: "Sign in to the router, set a long unique admin password, turn on WPA2 or WPA3, update the firmware, and use a separate guest network for visitors.",
          time: "1 hour", who: "You or your IT provider", priority: 2,
          when: function (a) { return has(a, "network", "wifi"); }, links: ["sbDevices"]
        }
      ]
    },

    // =====================================================================
    {
      id: "e8", title: "Essential Eight Maturity Level One, in plain English",
      intro: "ASD's eight baseline strategies, written as practical steps. Ticking these off is a self-check, not a formal maturity assessment.",
      levels: ["confident", "technical"],
      items: [
        { id: "e8-pa-1", title: "Turn on automatic updates for browsers, Office, PDF readers and other apps",
          why: "Internet-facing apps are the most attacked software.", how: "Check each app's update settings; remove any app that can't update itself.",
          time: "1 hour", who: "You or your IT provider", e8: "patchApps", priority: 1, links: ["e8"] },
        { id: "e8-pa-2", title: "List installed software and remove what you don't use or that is no longer supported",
          why: "Every unused program is an extra way in.", how: "Use the Settings / Apps list on each machine, or your IT provider's management tool, to make the list.",
          time: "half a day", who: "You or your IT provider", e8: "patchApps", priority: 2, links: ["e8"] },
        { id: "e8-pa-3", title: "Patch internet-facing services (VPN, firewall, remote desktop, website) within two weeks, or 48 hours if exploited",
          why: "These are scanned constantly; AI has shortened the time from fix to attack.", how: "Ask your IT provider how fast they patch these, and get it in writing. Turn off anything internet-facing you no longer use.",
          time: "1 hour", who: "Your IT provider", e8: "patchApps", priority: 1, links: ["aiSmall", "e8"],
          when: function (a) { return has(a, "network", "remote") || has(a, "network", "server") || hasSite(a); } },
        { id: "e8-po-1", title: "Apply operating system updates within two weeks of release",
          why: "Known OS weaknesses are exploited quickly once fixes are published.", how: "Check update history on each device; enforce updates through device management if you have it.",
          time: "1 hour", who: "You or your IT provider", e8: "patchOS", priority: 1, links: ["e8"] },
        { id: "e8-po-2", title: "Replace operating systems that are no longer supported",
          why: "No updates means every new weakness stays open.", how: "Plan upgrades or replacements for any unsupported device.",
          time: "project", who: "You or your IT provider", e8: "patchOS", priority: 2, links: ["e8"] },
        { id: "e8-mfa-1", title: "Require MFA for email, admin accounts, remote access and online services holding important data",
          why: "MFA is the single most effective control against account takeover.", how: "Confirm in each admin console that MFA is enforced, not just offered.",
          time: "1 hour", who: "You or your IT provider", e8: "mfa", priority: 1, links: ["e8", "sbAccounts"] },
        { id: "e8-mfa-2", title: "Prefer phishing-resistant MFA (passkeys or security keys) for admins",
          why: "AI-written phishing pages can now trick people into handing over one-time codes.", how: "Register passkeys or hardware keys for admin accounts first.",
          time: "1 hour", who: "You or your IT provider", e8: "mfa", priority: 3, links: ["e8"] },
        { id: "e8-ad-1", title: "Review who has admin rights and remove anyone who doesn't need them",
          why: "Fewer admins means fewer high-value accounts to steal.", how: "Check admin roles in Microsoft 365 / Google and local admin on PCs.",
          time: "1 hour", who: "You or your IT provider", e8: "admin", priority: 1, links: ["e8"] },
        { id: "e8-ad-2", title: "Use separate admin accounts, without email or web browsing, for admin work",
          why: "Admins reading email with admin rights is how a single click becomes a full breach.", how: "Create admin-only accounts; keep everyday work on a normal account.",
          time: "1 hour", who: "You or your IT provider", e8: "admin", priority: 2, links: ["e8"] },
        { id: "e8-ac-1", title: "Ask your IT provider about application control (only approved programs can run)",
          why: "It stops most malware and ransomware from running at all.", how: "Windows has built-in options (Smart App Control, App Control for Business). Ask what fits your set-up.",
          time: "project", who: "Your IT provider", e8: "appControl", priority: 3, links: ["e8"] },
        { id: "e8-mac-1", title: "Block Microsoft Office macros from the internet",
          why: "Macros in emailed documents are a long-standing malware delivery trick.", how: "Set the Office policy to block macros in files from the internet; allow only signed or trusted macros if a business process needs them.",
          time: "30 min", who: "You or your IT provider", e8: "macros", priority: 2, links: ["e8"],
          when: function (a) { return a.platform === "m365" || has(a, "devices", "windows"); } },
        { id: "e8-uh-1", title: "Harden web browsers and PDF readers",
          why: "Browsers are where most attacks land.", how: "Block ads and pop-ups from untrusted sites, remove unneeded browser extensions, turn off Java and Flash leftovers, keep only one up-to-date PDF reader.",
          time: "1 hour", who: "You or your IT provider", e8: "hardening", priority: 3, links: ["e8"] },
        { id: "e8-bk-1", title: "Back up important data daily or weekly, keep copies offline or immutable, and test restores",
          why: "Backups are your recovery plan for ransomware and mistakes.", how: "Write down what is backed up, where, how often, and when it was last restored.",
          time: "half a day", who: "You or your IT provider", e8: "backups", priority: 1, links: ["e8", "sbData"] },
        { id: "e8-tech-1", title: "Run an Essential Eight ML1 self-check on a sample Windows PC",
          why: "Automated checks find settings people miss.", how: "Try e8mate (early release) or HardeningKitty on a test machine first, and read the output with the E8 guide beside you.",
          time: "1 hour", who: "You", priority: 3, levels: ["technical"], links: ["e8mate", "hardeningKitty"],
          when: function (a) { return has(a, "devices", "windows"); } }
      ]
    },

    // =====================================================================
    {
      id: "email", title: "Email and domain protection",
      intro: "Stops criminals sending email that looks like it came from you, a common start to invoice fraud.",
      levels: ["confident", "technical"],
      when: ownDomain,
      items: [
        { id: "em-test", title: "Test your domain's email settings with a free checker",
          why: "Shows in one minute whether SPF, DKIM and DMARC are set.", how: "Enter your domain in the Internet.nl email test and note anything marked red.",
          time: "5 min", who: "You", priority: 1, links: ["internetNl"] },
        { id: "em-spf", title: "Publish one correct SPF record listing every service that sends email for you",
          why: "SPF tells other mail servers which systems may send as your domain.", how: "Include your email provider and any newsletter, invoicing or CRM tools. Only one SPF record is allowed.",
          time: "30 min", who: "You or your IT provider", priority: 1, links: ["msDmarc", "gwsDmarc"] },
        { id: "em-dkim", title: "Turn on DKIM signing in your email provider",
          why: "DKIM proves your messages weren't altered and came from your provider.", how: "Microsoft 365 and Google Workspace both have a DKIM switch in the admin console; it needs DNS records added.",
          time: "30 min", who: "You or your IT provider", priority: 1, links: ["msDmarc", "gwsDmarc"] },
        { id: "em-dmarc", title: "Publish a DMARC record, starting with monitoring (p=none) and moving to quarantine or reject",
          why: "DMARC tells receivers what to do with fake email using your name.", how: "Start with p=none and a reporting address, review reports for a few weeks, then tighten.",
          time: "1 hour", who: "You or your IT provider", priority: 1, links: ["msDmarc", "gwsDmarc"] },
        { id: "em-parked", title: "Lock down domains you own but don't send email from",
          why: "Unused domains are easy to spoof.", how: "Publish 'v=spf1 -all' and a DMARC reject record on domains that never send email.",
          time: "15 min", who: "You or your IT provider", priority: 3, links: ["internetNl"] },
        { id: "em-rules", title: "Check mailboxes for forwarding rules you didn't create",
          why: "Attackers who get into a mailbox often add hidden rules to forward or delete invoices.", how: "Look at inbox rules and forwarding for key mailboxes, especially accounts and owners.",
          time: "30 min", who: "You or your IT provider", priority: 2, links: ["sbThreats"] },
        { id: "em-registrar", title: "Turn on MFA and a registrar lock at your domain registrar",
          why: "Whoever controls your domain controls your email and website.", how: "Sign in to your registrar, turn on MFA, check contact details are current, and enable the transfer lock.",
          time: "15 min", who: "You", priority: 2, links: ["sbAccounts"] },
        { id: "em-checkdmarc", title: "Check all your domains from the command line",
          why: "Faster when you have several domains.", how: "Install checkdmarc and run it against each domain; fix any warnings.",
          time: "30 min", who: "You", priority: 3, levels: ["technical"], links: ["checkdmarc"] }
      ]
    },

    // =====================================================================
    {
      id: "cloud", title: "Microsoft 365 or Google Workspace basics",
      intro: "Settings in your cloud admin console that close the most common gaps.",
      levels: ["confident", "technical"],
      when: function (a) { return a.platform === "m365" || a.platform === "google"; },
      items: [
        { id: "m-defaults", title: "Turn on security defaults (or equivalent Conditional Access policies)",
          why: "One switch enforces MFA and blocks old, insecure sign-in methods.", how: "Microsoft Entra admin centre, then Properties, then Manage security defaults.",
          time: "15 min", who: "You or your IT provider", e8: "mfa", priority: 1, links: ["msSecurityDefaults"],
          when: function (a) { return is(a, "platform", "m365"); } },
        { id: "m-score", title: "Open Microsoft Secure Score and work through the top recommendations",
          why: "It is free in every tenant and lists your highest-impact fixes.", how: "Microsoft Defender portal, then Secure Score. Do the top five actions first.",
          time: "1 hour", who: "You or your IT provider", priority: 1, links: ["msSecureScore"],
          when: function (a) { return is(a, "platform", "m365"); } },
        { id: "m-admins", title: "Keep two to four Global Administrators, each with MFA",
          why: "Too many admins means more high-value targets; one admin risks lock-out.", how: "Check Roles and admins; remove extras and give people the narrowest role that works.",
          time: "30 min", who: "You or your IT provider", e8: "admin", priority: 1, links: ["msSecureScore"],
          when: function (a) { return is(a, "platform", "m365"); } },
        { id: "m-forward", title: "Block automatic forwarding of email to outside addresses",
          why: "A common way attackers quietly copy your mail.", how: "Set the outbound spam policy to block automatic external forwarding, with exceptions only where needed.",
          time: "15 min", who: "You or your IT provider", priority: 2, links: ["msSecureScore"],
          when: function (a) { return is(a, "platform", "m365"); } },
        { id: "m-audit", title: "Make sure audit logging is on",
          why: "Without logs nobody can tell what an attacker did.", how: "Check that unified audit logging is enabled in Microsoft Purview.",
          time: "15 min", who: "You or your IT provider", priority: 2, links: ["msSecureScore"],
          when: function (a) { return is(a, "platform", "m365"); } },
        { id: "m-tools", title: "Run a free automated check of your tenant",
          why: "Checks hundreds of settings against published baselines.", how: "Run Maester or ScubaGear with a read-only admin account and review the report.",
          time: "half a day", who: "You", priority: 3, levels: ["technical"], links: ["maester", "scubaGear"],
          when: function (a) { return is(a, "platform", "m365"); } },

        { id: "g-2sv", title: "Enforce 2-Step Verification for all users",
          why: "Stops most account takeovers.", how: "Admin console, then Security, then 2-Step Verification. Allow enrolment, then enforce from a set date.",
          time: "30 min", who: "You or your IT provider", e8: "mfa", priority: 1, links: ["gws2sv"],
          when: function (a) { return is(a, "platform", "google"); } },
        { id: "g-checklist", title: "Work through Google's small business security checklist",
          why: "Google's own list of recommended settings for 1 to 100 users.", how: "Do the account, email and sharing sections first.",
          time: "half a day", who: "You or your IT provider", priority: 1, links: ["gwsChecklist"],
          when: function (a) { return is(a, "platform", "google"); } },
        { id: "g-admins", title: "Limit super admins to two or three people, each with 2SV",
          why: "Super admin accounts control everything.", how: "Admin console, then Account, then Admin roles. Use narrower roles for day-to-day tasks.",
          time: "30 min", who: "You or your IT provider", e8: "admin", priority: 1, links: ["gwsChecklist"],
          when: function (a) { return is(a, "platform", "google"); } },
        { id: "g-sharing", title: "Review Drive sharing settings and warn on external sharing",
          why: "Files shared with 'anyone with the link' leak easily.", how: "Set sharing outside your organisation to warn or restrict, and review files already shared publicly.",
          time: "1 hour", who: "You or your IT provider", priority: 2, links: ["gwsChecklist"],
          when: function (a) { return is(a, "platform", "google"); } },
        { id: "g-tools", title: "Run ScubaGoggles against your Workspace",
          why: "Checks your settings against published baselines.", how: "Follow the project's set-up guide with a read-only account and review the report.",
          time: "half a day", who: "You", priority: 3, levels: ["technical"], links: ["scubaGoggles"],
          when: function (a) { return is(a, "platform", "google"); } },

        { id: "c-thirdparty", title: "Review which third-party apps can access your business data",
          why: "Malicious 'consent' apps can read mail without needing a password.", how: "Check enterprise or connected apps in the admin console and remove any you don't recognise.",
          time: "30 min", who: "You or your IT provider", priority: 2, links: ["sbAccounts"] },
        { id: "c-backup", title: "Check that your cloud email and files are actually backed up",
          why: "Sync and recycle bins are not backups; deletions and ransomware sync too.", how: "Confirm with your provider what is retained and for how long, and consider a separate backup service.",
          time: "30 min", who: "You or your IT provider", e8: "backups", priority: 2, links: ["sbData"] }
      ]
    },

    // =====================================================================
    {
      id: "scams", title: "AI scams and staff awareness",
      intro: "AI now writes convincing emails and can clone voices and faces. These habits stop most scams, whatever the technology.",
      levels: ["starter", "confident", "technical"],
      items: [
        { id: "s-callback", title: "Agree a rule: any change to bank details is confirmed by phone on a number you already have",
          why: "Fake invoices and 'new account details' emails are the costliest scam for businesses.", how: "Never use the phone number in the email asking for the change. Write the rule down and tell suppliers.",
          time: "15 min", who: "You", priority: 1, links: ["sbThreats", "sbAI", "scamwatch"] },
        { id: "s-urgent", title: "Treat urgent requests for money, gift cards or passwords as suspicious, even from the boss",
          why: "Pressure and secrecy are the signature of business email compromise.", how: "Make it normal, and safe, for staff to pause and check.",
          time: "15 min", who: "You", priority: 1, links: ["sbThreats", "sbAI"] },
        { id: "s-deepfake", title: "Set up a verification step for voice or video requests",
          why: "Criminals can clone a voice from a short recording.", how: "Agree a code word or a call-back rule for any unusual request made by phone or video.",
          time: "15 min", who: "You", priority: 1, links: ["sbAI", "sbThreats"] },
        { id: "s-two-person", title: "Require two people to approve large or unusual payments",
          why: "One tricked person shouldn't be able to send money alone.", how: "Set it up in your banking or accounting software where possible.",
          time: "30 min", who: "You", priority: 2, links: ["sbThreats"],
          when: function (a) { return a.staff !== "1-4"; } },
        { id: "s-report", title: "Tell staff how to report a suspicious email or call, and thank them when they do",
          why: "Fast reporting limits the damage.", how: "Name a person or inbox for reports. No blame for clicking; blame only for hiding it.",
          time: "15 min", who: "You", priority: 2, links: ["sbStaff"] },
        { id: "s-brief", title: "Run a 15-minute team briefing on current scams",
          why: "Short, regular reminders work better than a yearly course.", how: "Use the handbook chapters on scams and AI, and current Scamwatch alerts, as talking points.",
          time: "30 min", who: "You", priority: 2,
          links: ["sbAI", "sbStaff", "scamwatch"] },
        { id: "s-ai-attacks", title: "Read ASD's one-page AI-enabled attacks guidance for small businesses",
          why: "AI speeds up how attackers find unpatched and forgotten systems.", how: "Check the recommended actions against your plan; most are already in the Quick wins list.",
          time: "15 min", who: "You", priority: 3, links: ["aiSmall"],
          when: function (a) { return !bigger(a); } },
        { id: "s-ai-use", title: "Agree what staff may and may not paste into AI tools",
          why: "Customer and business data typed into public AI tools may leave your control.", how: "Write a short rule: no customer personal details, passwords or confidential data in public AI tools unless approved.",
          time: "30 min", who: "You", priority: 2, links: ["sbAI"] },
        { id: "s-socials", title: "Review what the business and key staff share publicly",
          why: "Org charts, voices and travel plans help criminals build convincing scams.", how: "Check the website and social accounts for details that help impersonation.",
          time: "30 min", who: "You", priority: 3, links: ["sbAI"] },
        { id: "s-scamwatch", title: "Check Scamwatch's news and alerts once a month",
          why: "Free warnings about scams currently hitting Australians.", how: "Bookmark the Scamwatch news and alerts page, or follow Scamwatch on social media, and share anything relevant with staff.",
          time: "5 min", who: "You", priority: 3, links: ["scamwatch"] },
        { id: "s-medium", title: "Read ASD's AI-enabled attacks guidance for medium-sized businesses with your managers",
          why: "AI lets attackers find and exploit weaknesses faster; this guide sets out what medium businesses should do about it.", how: "Pick three actions to adopt this quarter.",
          time: "1 hour", who: "You", priority: 2, links: ["aiMedium"], when: bigger }
      ]
    },

    // =====================================================================
    {
      id: "website", title: "Website and online shop",
      intro: "Your website is public, so automated tools scan it every day.",
      levels: ["starter", "confident", "technical"],
      when: hasSite,
      items: [
        { id: "w-mfa", title: "Turn on MFA for your website, hosting and domain accounts",
          why: "A hijacked website can be used to steal customer data or spread malware.", how: "Turn on MFA for the site builder or CMS, the hosting control panel and the domain registrar.",
          time: "30 min", who: "You", e8: "mfa", priority: 1, links: ["sbAccounts"] },
        { id: "w-updates", title: "Keep the website software, theme and plugins updated automatically",
          why: "Outdated WordPress plugins are among the most exploited weaknesses on the web.", how: {
            starter: "Ask your web developer or host to confirm updates are automatic and who checks them.",
            confident: "Turn on automatic updates for WordPress core, plugins and themes. Delete plugins you don't use.",
            technical: "Automate updates, remove unused plugins, and check your own site with WPScan."
          },
          time: "30 min", who: "You or your web host", e8: "patchApps", priority: 1, links: ["sbDevices"],
          when: function (a) { return a.website === "wordpress" || a.website === "custom"; } },
        { id: "w-builder", title: "Check your website builder account's security settings",
          why: "Hosted builders patch the platform for you, but your account is still yours to protect.", how: "Review who has access, remove old staff, turn on MFA.",
          time: "15 min", who: "You", priority: 2, links: ["sbAccounts"],
          when: function (a) { return a.website === "builder"; } },
        { id: "w-https", title: "Check your HTTPS set-up with a free test",
          why: "Weak HTTPS settings can expose customer data in transit.", how: "Run SSL Labs against your domain. Aim for A; ask your host to fix anything lower.",
          time: "5 min", who: "You", priority: 2, links: ["sslLabs", "internetNl"] },
        { id: "w-headers", title: "Check your website's security headers",
          why: "Headers help browsers block common attacks on your visitors.", how: "Run the MDN HTTP Observatory and send the results to your developer or host.",
          time: "5 min", who: "You or your web host", e8: "hardening", priority: 3, links: ["observatory"] },
        { id: "w-backup", title: "Confirm the website is backed up and you can restore it",
          why: "Hacked or broken sites need a clean copy to go back to.", how: "Ask your host how often backups run, how long they're kept, and how to restore.",
          time: "15 min", who: "Your web host", e8: "backups", priority: 2, links: ["sbData"] },
        { id: "w-payments", title: "Use a reputable payment provider and never store card numbers yourself",
          why: "Card data is a prime target; letting the provider hold it reduces your risk and obligations.", how: "Use hosted checkout pages from your payment provider. Ask your provider about PCI DSS obligations.",
          time: "30 min", who: "You or your web host", priority: 1, links: ["sbData"],
          when: function (a) { return a.shop === "yes" || has(a, "data", "cards"); } },
        { id: "w-scan", title: "Scan your own site with open-source tools",
          why: "Finds known weaknesses before attackers do.", how: "Only scan sites you own, and ask your host first. Try testssl.sh, WPScan (WordPress) or Nuclei with safe templates.",
          time: "1 hour", who: "You", priority: 3, levels: ["technical"], links: ["testssl", "wpscan", "nuclei"] }
      ]
    },

    // =====================================================================
    {
      id: "provider", title: "Working with your IT provider",
      intro: "Questions to ask and what to get in writing. You don't need to know the technical answer, only that there is one.",
      levels: ["starter", "confident"],
      when: function (a) { return a.it === "provider"; },
      items: [
        { id: "p-mfa", title: "Ask: is MFA enforced on every account, including yours as our provider?",
          why: "Attackers target IT providers to reach all their clients.", how: "Ask for a yes or no, and for any exceptions to be listed.",
          time: "15 min", who: "Your IT provider", e8: "mfa", priority: 1, links: ["sbAccounts"] },
        { id: "p-patch", title: "Ask: how quickly do you install security updates, and how do you report it?",
          why: "Patching speed is your main defence against AI-speed exploitation.", how: "Two weeks for normal updates and 48 hours for actively exploited ones is a good benchmark.",
          time: "15 min", who: "Your IT provider", e8: "patchOS", priority: 1, links: ["e8"] },
        { id: "p-backup", title: "Ask: what is backed up, where, and when did you last test a restore?",
          why: "You want evidence, not assurance.", how: "Ask for the date and result of the last restore test.",
          time: "15 min", who: "Your IT provider", e8: "backups", priority: 1, links: ["sbData"] },
        { id: "p-admins", title: "Ask for a list of everyone with admin access to our systems",
          why: "You should know who holds the keys.", how: "Include provider staff, ex-staff and any service accounts.",
          time: "15 min", who: "Your IT provider", e8: "admin", priority: 2, links: ["e8"] },
        { id: "p-e8", title: "Ask: which Essential Eight strategies are in place for us today?",
          why: "It gives you a shared language and a roadmap.", how: "Share ASD's Essential Eight page and ask for a one-page answer.",
          time: "15 min", who: "Your IT provider", priority: 2, links: ["e8"] },
        { id: "p-incident", title: "Ask: what happens if we're attacked, who do we call, and what does it cost?",
          why: "Out-of-hours response and costs are often unclear until it's too late.", how: "Get the after-hours number and response times in writing.",
          time: "15 min", who: "Your IT provider", priority: 1, links: ["helpCybercrime"] },
        { id: "p-access", title: "Make sure you, not only the provider, can get into your accounts",
          why: "If the relationship ends, you need your domain, email admin and backups.", how: "Keep a break-glass admin account and registrar login under the owner's control, stored safely.",
          time: "30 min", who: "You", priority: 2, links: ["sbAccounts"] },
        { id: "p-remote", title: "Ask: which remote access tools do you use, and are they protected by MFA?",
          why: "Remote management tools are a favourite target.", how: "Ask for the tool names and confirm MFA and logging.",
          time: "15 min", who: "Your IT provider", priority: 2, links: ["sbDevices"] },
        { id: "p-contract", title: "Check your contract covers security updates, backups and incident help",
          why: "Unwritten expectations cause gaps.", how: "Look for these three in the service agreement; ask for them to be added if missing.",
          time: "30 min", who: "You", priority: 3, links: ["sbHandbook"] },
        { id: "p-review", title: "Book a six-monthly security review with your provider",
          why: "Regular check-ins keep progress going.", how: "Bring this plan to the meeting and tick items off together.",
          time: "15 min", who: "You", priority: 3, links: ["sbHandbook"] }
      ]
    },

    // =====================================================================
    {
      id: "people", title: "Staff joining and leaving",
      intro: "Most access problems come from accounts that were never set up properly or never switched off.",
      levels: ["starter", "confident", "technical"],
      when: function (a) { return a.staff !== "1-4"; },
      items: [
        { id: "j-own", title: "Give every person their own account; avoid shared logins",
          why: "Shared accounts can't have MFA properly and leave no trail.", how: "Where a shared mailbox is needed, give people access to it from their own account.",
          time: "1 hour", who: "You or your IT provider", e8: "mfa", priority: 1, links: ["sbAccounts"] },
        { id: "j-start", title: "Set up new starters with MFA and a password manager on day one",
          why: "Habits set in the first week stick.", how: "Make it part of a written starter checklist.",
          time: "15 min", who: "You or your IT provider", e8: "mfa", priority: 2, links: ["sbAccounts"] },
        { id: "j-least", title: "Give new starters only the access their role needs",
          why: "Less access means less damage if their account is compromised.", how: "Add access as needed rather than copying a long-serving colleague's rights.",
          time: "15 min", who: "You or your IT provider", e8: "admin", priority: 2, links: ["sbAccounts"] },
        { id: "j-brief", title: "Brief new starters on scams and how to report them",
          why: "New staff are targeted because they don't yet know who is who.", how: "Cover the bank-details call-back rule and who to tell.",
          time: "15 min", who: "You", priority: 2, links: ["sbStaff"] },
        { id: "j-leave", title: "Switch off a leaver's accounts on their last day",
          why: "Old accounts are a common way back in.", how: "Disable email, cloud, software and building access; transfer mailbox and files as needed.",
          time: "30 min", who: "You or your IT provider", priority: 1, links: ["sbAccounts"] },
        { id: "j-shared", title: "Change shared passwords and Wi-Fi keys when someone leaves",
          why: "Anything they knew still works until it's changed.", how: "Keep a list of shared secrets in the password manager so you know what to change.",
          time: "30 min", who: "You", priority: 2, links: ["sbAccounts"] },
        { id: "j-devices", title: "Collect and wipe business devices from leavers",
          why: "Devices hold data and saved sign-ins.", how: "Wipe or reset devices before reissuing them.",
          time: "30 min", who: "You or your IT provider", priority: 2, links: ["sbDevices"] },
        { id: "j-byod", title: "Set basic rules for personal devices used for work",
          why: "Personal phones and laptops hold business email and data.", how: "Require a screen lock, updates and MFA; remove business accounts when someone leaves.",
          time: "30 min", who: "You", priority: 2, links: ["sbDevices"],
          when: function (a) { return has(a, "devices", "byod"); } }
      ]
    },

    // =====================================================================
    {
      id: "incident", title: "If something goes wrong",
      intro: "A one-page plan so you know who to call before you need to.",
      levels: ["starter", "confident", "technical"],
      items: [
        { id: "i-hotline", title: "Save the Australian Cyber Security Hotline: 1300 CYBER1 (1300 292 371), 24/7",
          why: "Free help from ASD, day or night.", how: "Put it in your phone and on the one-page plan.",
          time: "5 min", who: "You", priority: 1, links: ["helpCybercrime"] },
        { id: "i-plan", title: "Write a one-page incident plan: who to call, in what order",
          why: "In a crisis nobody remembers phone numbers or passwords.", how: "List your IT provider, bank, insurer, the hotline and key staff. Print it and keep a copy off the computer.",
          time: "30 min", who: "You", priority: 1, links: ["helpCybercrime"] },
        { id: "i-bank", title: "Know how to contact your bank's fraud team fast",
          why: "Money sent to criminals can sometimes be recovered if the bank acts within hours.", how: "Add the fraud number to your plan.",
          time: "5 min", who: "You", priority: 1, links: ["helpCybercrime"] },
        { id: "i-report", title: "Know how to report: ReportCyber for cybercrime, Scamwatch for scams",
          why: "Reports help police and warn other businesses.", how: "Bookmark both pages.",
          time: "5 min", who: "You", priority: 2, links: ["helpCybercrime", "scamwatch"] },
        { id: "i-idcare", title: "Register with IDCARE's free Small Business Cyber Resilience Service",
          why: "Free expert help to build a plan and recover from incidents, for businesses with 19 or fewer staff.", how: "Fill in IDCARE's form or call 1800 595 170 (Mon to Fri, 8am to 6pm AEST).",
          time: "15 min", who: "You", priority: 2, links: ["sbcrs", "idcareSmallBiz"],
          when: function (a) { return a.staff === "1-4" || a.staff === "5-19"; } },
        { id: "i-ndb", title: "Check whether the Notifiable Data Breaches scheme applies to you",
          why: "Some businesses must tell affected people and the OAIC about serious data breaches.", how: "It applies to many businesses over $3 million turnover and to health service providers, among others. Check the OAIC page.",
          time: "15 min", who: "You", priority: 2, links: ["oaicNdb"],
          when: function (a) { return has(a, "data", "personal") || has(a, "data", "health"); } },
        { id: "i-insurance", title: "Check whether your insurance covers cyber incidents",
          why: "Many policies exclude cyber losses unless you have specific cover.", how: "Ask your broker; insurers often ask about MFA, backups and updates, which this plan covers.",
          time: "15 min", who: "You", priority: 3, links: ["sbHandbook"] }
      ]
    }
  ];
})();
