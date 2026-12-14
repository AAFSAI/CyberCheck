/*
 * CyberGuidePost: wizard app.
 * Copyright (C) 2026 Remote and Mobile Applications Technologies Pty Ltd
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * No framework, no build step, no network calls. State lives in
 * localStorage on the user's own device only.
 */
(function () {
  "use strict";

  var VERSION = "1.2.0";
  var STORE_KEY = "cybercheck.v1"; // pre-rename key, kept so saved progress still loads
  var TERMS_KEY = "cyberguidepost.terms"; // acceptance record (terms version, app version, time)
  var CC = window.CC;
  var L = CC.LEGAL;
  var SITE_URL = "https://aafsai.github.io/CyberCheck/";
  var R = CC.RMAT;
  // Services switched off in data/rmat.js (enabled: false) are hidden, with their notes.
  R.services = R.services.filter(function (x) { return x.enabled !== false; });
  Object.keys(R.hooks).forEach(function (k) {
    if (!R.services.some(function (x) { return x.id === R.hooks[k].service; })) delete R.hooks[k];
  });
  var app = document.getElementById("app");
  var embedded = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
  document.getElementById("app-version").textContent = VERSION;

  // ---------------------------------------------------------------- state
  var state = load() || freshState();

  function freshState() {
    return { screen: "welcome", q: 0, answers: {}, levelOverride: null, done: {}, showAll: false, startedAt: today() };
  }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(STORE_KEY)); return s && s.answers ? s : null; } catch (e) { return null; }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* private mode: keep in memory */ }
  }
  // Terms acceptance (RMAT-CYB-TC-001 clause 2). Kept on this device only.
  function acceptance() {
    var a = null;
    try { a = JSON.parse(localStorage.getItem(TERMS_KEY)); } catch (e) { /* storage unavailable */ }
    a = a || memAccept;
    return a && a.terms === L.termsVersion ? a : null;
  }
  var memAccept = null;
  function recordAcceptance() {
    var rec = { terms: L.termsVersion, app: VERSION, at: new Date().toISOString() };
    memAccept = rec;
    try { localStorage.setItem(TERMS_KEY, JSON.stringify(rec)); } catch (e) { /* private mode: keep in memory */ }
  }
  function niceDate(iso) {
    try { return new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return iso.slice(0, 10); }
  }
  function legalLinks() {
    return el("p", { class: "legal-links small" }, [
      el("a", { href: "#terms" }, ["Terms of Use"]), " · ",
      el("a", { href: "#privacy" }, ["Privacy Notice"]), " · ",
      el("a", { href: "https://github.com/AAFSAI/CyberCheck/blob/main/LICENSE", target: "_blank", rel: "noopener noreferrer" }, ["Open-source Licence"]), " · ",
      el("a", { href: "https://github.com/AAFSAI/CyberCheck", target: "_blank", rel: "noopener noreferrer" }, ["Corresponding Source"])
    ]);
  }

  function today() { return new Date().toISOString().slice(0, 10); }

  // ---------------------------------------------------------------- helpers
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "style") n.style.cssText = v; // CSSOM: allowed under the strict CSP
      else if (k === "text") n.textContent = v;
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    });
    (children || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }
  function render(nodes) {
    app.innerHTML = "";
    nodes.forEach(function (n) { if (n) app.appendChild(n); });
    window.scrollTo(0, 0);
  }
  function focusMain() {
    var h = app.querySelector("h1, h2");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }
  function extLink(id) {
    var l = CC.LINKS[id];
    if (!l) return null;
    return el("a", { href: l.url, target: "_blank", rel: "noopener noreferrer", title: "Last checked " + l.checked }, [l.title]);
  }

  function visibleQuestions() {
    return CC.QUESTIONS.filter(function (q) { return !q.showIf || q.showIf(state.answers); });
  }

  function computedLevel() {
    var score = 0;
    CC.QUESTIONS.forEach(function (q) { if (q.score && state.answers[q.id] === "yes") score++; });
    if (score >= 4) return "technical";
    if (score >= 2) return "confident";
    return "starter";
  }
  function level() { return state.levelOverride || computedLevel(); }
  var LEVEL_ORDER = ["starter", "confident", "technical"];

  // Which checklists and items apply to these answers and this level.
  function plan() {
    var a = state.answers, lv = level();
    return CC.CHECKLISTS.map(function (cl) {
      var applies = !cl.when || cl.when(a);
      var levelFit = cl.levels.indexOf(lv) !== -1;
      var items = cl.items.filter(function (it) {
        if (it.when && !it.when(a)) return false;
        if (it.levels && it.levels.indexOf(lv) === -1) return false;
        return true;
      });
      return { cl: cl, applies: applies, levelFit: levelFit, items: items,
        shown: applies && items.length > 0 && (levelFit || state.showAll) };
    });
  }

  function statusOf(items) {
    var n = items.length, d = items.filter(function (i) { return state.done[i.id]; }).length;
    return { n: n, d: d, label: d === 0 ? "Not started" : d === n ? "Done" : "In progress",
      cls: d === 0 ? "st-none" : d === n ? "st-done" : "st-prog" };
  }

  function howFor(it) {
    if (typeof it.how === "string") return it.how;
    return it.how[level()] || it.how.confident || it.how.starter || "";
  }

  // ---------------------------------------------------------------- screens
  function showWelcome() {
    var resume = Object.keys(state.answers).length > 0;
    render([
      el("section", { class: "card hero" }, [
        el("h1", { text: "Find out what to fix first, and which free tools to use" }),
        el("p", { class: "lead", text: "Answer about 15 quick questions. CyberGuidePost works out your comfort level and your set-up, then gives you a personal plan: plain-English checklists, ordered by risk, with links to free tools and official Australian Government guidance." }),
        el("ul", { class: "ticks" }, [
          el("li", { text: "Takes under 10 minutes. No sign-up, no email." }),
          el("li", { text: "Private: your answers stay in this browser and are never sent anywhere." }),
          el("li", { text: "Free and open source. No paid tier, no sales pitch." }),
          el("li", { text: "Built around ASD's Essential Eight and cyber.gov.au advice." })
        ]),
        termsBlock(resume)
      ]),
      el("section", { class: "card maker-card" }, [
        el("div", { class: "maker-head" }, [
          el("div", { class: "maker-badge", "aria-hidden": "true", text: "RT" }),
          el("div", {}, [el("div", { class: "eyebrow", text: "Free from " + R.shortName }), el("p", { class: "maker-line", text: R.whyWeBuiltIt })])
        ]),
        el("p", { class: "small muted", text: R.notCyber })
      ])
    ]);
    focusMain();
  }

  function termsBlock(resume) {
    var acc = acceptance();
    var startBtn = el("button", { class: "btn primary", disabled: !acc, onclick: go("q") },
      [resume ? "Start again from question 1" : "Start CyberGuidePost"]);
    var planBtn = resume ? el("button", { class: "btn", disabled: !acc, onclick: go("plan") }, ["Go to my saved plan"]) : null;
    function go(screen) {
      return function () {
        if (!acceptance()) { if (!box.checked) return; recordAcceptance(); }
        state.screen = screen; if (screen === "q") state.q = 0; save(); route();
      };
    }
    var box = el("input", { type: "checkbox", id: "accept-terms", checked: !!acc, onchange: function (e) {
      startBtn.disabled = !e.target.checked; if (planBtn) planBtn.disabled = !e.target.checked;
    } });
    return el("div", { class: "terms-block" }, [
      el("p", { class: "notice", text: "CyberGuidePost is a facilitation and planning tool. It does not assess, test, certify, monitor or secure your systems. Outputs reflect your own unverified answers. Do not rely on them as evidence of cybersecurity protection, control effectiveness or compliance. RAMA Technologies does not provide cybersecurity services. " + L.noLiability }),
      acc
        ? el("p", { class: "small accepted" }, ["You accepted the Terms of Use (version " + acc.terms + ") on " + niceDate(acc.at) + "."])
        : el("label", { class: "accept", for: "accept-terms" }, [box, el("span", { text: " I have read and agree to the Terms of Use and acknowledge the limitations of CyberGuidePost." })]),
      legalLinks(),
      el("div", { class: "actions" }, [startBtn, planBtn]),
      el("p", { class: "small muted", text: "Free to use." })
    ]);
  }

  function showLegal(which) {
    var nodes = [];
    if (which === "privacy") {
      var P = L.privacy;
      nodes.push(el("div", { class: "eyebrow", text: P.id + " · Version " + P.version + " · " + P.date }));
      nodes.push(el("h1", { text: "CyberGuidePost Privacy Notice" }));
      nodes.push(el("p", { class: "lead", text: P.intro }));
      P.sections.forEach(function (sec) {
        nodes.push(el("h2", { text: sec[0] }));
        sec[1].forEach(function (t) { nodes.push(el("p", { text: t })); });
      });
    } else {
      nodes.push(el("div", { class: "eyebrow", text: L.termsId + " · Version " + L.termsVersion + " · " + L.termsDate }));
      nodes.push(el("h1", { text: "Terms of Use, Disclaimer and Limitation of Liability" }));
      nodes.push(el("p", { class: "lead", text: "Remote and Mobile Applications Technologies Pty Ltd (RAMA Technologies). CyberGuidePost is free of charge." }));
      nodes.push(el("p", { class: "important" }, [el("strong", { text: L.important })]));
      L.terms.forEach(function (g) {
        nodes.push(el("h2", { text: g.group }));
        g.clauses.forEach(function (c) {
          nodes.push(el("h3", { text: c.title }));
          c.paras.forEach(function (t) { nodes.push(el("p", { text: t })); });
        });
      });
    }
    nodes.push(el("div", { class: "actions no-print" }, [
      el("button", { class: "btn primary", onclick: function () { history.replaceState(null, "", location.pathname + location.search); route(); } }, ["Back"]),
      el("button", { class: "btn", onclick: function () { window.print(); } }, ["Print or save as PDF"])
    ]));
    render([el("section", { class: "card legal" }, nodes)]);
    focusMain();
  }

  function showQuestion() {
    var qs = visibleQuestions();
    if (state.q >= qs.length) { state.screen = "level"; save(); return route(); }
    var q = qs[state.q];
    var ans = state.answers[q.id];
    var groupName = q.group === "level" ? "About you" : q.group === "business" ? "About your business" : "Before we start";
    var pct = Math.round((state.q / qs.length) * 100);

    var opts = el("div", { class: "options", role: q.type === "multi" ? "group" : "radiogroup", "aria-labelledby": "qtext" },
      q.options.map(function (o) {
        var checked = q.type === "multi" ? (Array.isArray(ans) && ans.indexOf(o.v) !== -1) : ans === o.v;
        var input = el("input", { type: q.type === "multi" ? "checkbox" : "radio", name: q.id, value: o.v, checked: checked,
          onchange: function (e) {
            if (q.type === "multi") {
              var cur = Array.isArray(state.answers[q.id]) ? state.answers[q.id].slice() : [];
              if (e.target.checked) {
                if (o.v === "none") cur = ["none"]; else { cur = cur.filter(function (x) { return x !== "none"; }); cur.push(o.v); }
              } else cur = cur.filter(function (x) { return x !== o.v; });
              state.answers[q.id] = cur;
              save(); showQuestion();
            } else {
              state.answers[q.id] = o.v; save();
              if (q.id === "incident" && o.v === "yes") { state.screen = "urgent"; save(); return route(); }
              next();
            }
          } });
        return el("label", { class: "option" + (checked ? " selected" : "") }, [input, el("span", { text: o.label })]);
      }));

    function next() { state.q++; save(); route(); }

    render([
      el("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(pct), "aria-label": "Progress" },
        [el("div", { class: "bar", style: "width:" + pct + "%" })]),
      el("section", { class: "card question" }, [
        el("div", { class: "eyebrow", text: groupName + " · Question " + (state.q + 1) + " of " + qs.length }),
        el("h1", { id: "qtext", text: q.text }),
        q.help ? el("p", { class: "muted", text: q.help }) : null,
        opts,
        el("div", { class: "actions" }, [
          el("button", { class: "btn", onclick: function () {
            if (state.q === 0) { state.screen = "welcome"; } else { state.q--; }
            save(); route();
          } }, ["Back"]),
          q.type === "multi"
            ? el("button", { class: "btn primary", disabled: !(Array.isArray(ans) && ans.length), onclick: next }, ["Next"])
            : (ans ? el("button", { class: "btn primary", onclick: next }, ["Next"]) : null)
        ])
      ])
    ]);
    focusMain();
  }

  function urgentPanel() {
    return el("section", { class: "card urgent" }, [
      el("h2", { text: "If something is happening right now" }),
      el("ol", {}, [
        el("li", {}, ["Call the ", el("strong", { text: "Australian Cyber Security Hotline on " }), el("a", { href: "tel:1300292371" }, [el("strong", { text: "1300 CYBER1 (1300 292 371)" })]), ". It is free and open 24/7."]),
        el("li", { text: "If money has been sent, call your bank's fraud team immediately. Speed matters." }),
        el("li", { text: "Don't turn off or wipe affected computers yet. Disconnect them from the network (unplug the cable, turn off Wi-Fi) instead." }),
        el("li", { text: "From a device you trust, change the password and turn on MFA for any account you think is affected, starting with email." }),
        el("li", {}, ["Report it through ReportCyber: ", extLink("helpCybercrime"), "."]),
        el("li", {}, ["Businesses with 19 or fewer staff can get free expert help from IDCARE: call 1800 595 170 or see ", extLink("sbcrs"), "."])
      ])
    ]);
  }

  function showUrgent() {
    render([
      urgentPanel(),
      el("div", { class: "actions" }, [
        el("button", { class: "btn", onclick: function () { state.screen = "q"; state.q = 0; save(); route(); } }, ["Back"]),
        el("button", { class: "btn primary", onclick: function () { state.screen = "q"; state.q = 1; save(); route(); } }, ["I've done what I can now. Continue the check"])
      ])
    ]);
    focusMain();
  }

  function levelPicker(onPick) {
    var lv = level();
    return el("div", { class: "level-picker", role: "radiogroup", "aria-label": "Your level" },
      LEVEL_ORDER.map(function (k) {
        var L = CC.LEVELS[k];
        return el("label", { class: "level-opt" + (lv === k ? " selected" : "") }, [
          el("input", { type: "radio", name: "level", value: k, checked: lv === k, onchange: function () {
            state.levelOverride = k === computedLevel() ? null : k; save(); onPick();
          } }),
          el("span", { class: "level-name", text: L.name }),
          el("span", { class: "level-blurb", text: L.blurb })
        ]);
      }));
  }

  function showLevel() {
    var lv = level();
    render([
      el("section", { class: "card" }, [
        el("div", { class: "eyebrow", text: "Your level" }),
        el("h1", { text: "We suggest the " + CC.LEVELS[lv].name + " plan" }),
        el("p", { text: "This only changes how each step is explained and which tools are offered. There are no wrong answers, and you can switch at any time." }),
        levelPicker(showLevel),
        el("div", { class: "actions" }, [
          el("button", { class: "btn", onclick: function () { state.screen = "q"; state.q = visibleQuestions().length - 1; save(); route(); } }, ["Back"]),
          el("button", { class: "btn primary", onclick: function () { state.screen = "plan"; save(); route(); } }, ["Show my plan"])
        ])
      ])
    ]);
    focusMain();
  }

  function itemNode(it) {
    var id = "it-" + it.id;
    var done = !!state.done[it.id];
    var meta = [
      el("span", { class: "tag", text: "⏱ " + it.time }),
      el("span", { class: "tag", text: "👤 " + it.who }),
      it.e8 ? el("span", { class: "tag e8", title: "Essential Eight strategy", text: "E8: " + CC.E8[it.e8] }) : null,
      it.priority === 1 ? el("span", { class: "tag pri", text: "Do first" }) : null
    ];
    var links = (it.links || []).map(extLink).filter(Boolean);
    return el("li", { class: "item" + (done ? " done" : "") }, [
      el("input", { type: "checkbox", id: id, checked: done, onchange: function (e) {
        if (e.target.checked) state.done[it.id] = today(); else delete state.done[it.id];
        save(); showPlan(true);
      } }),
      el("div", { class: "item-body" }, [
        el("label", { for: id, class: "item-title", text: it.title }),
        el("p", { class: "why" }, [el("strong", { text: "Why: " }), it.why]),
        el("p", { class: "how" }, [el("strong", { text: "How: " }), howFor(it)]),
        el("div", { class: "meta" }, meta),
        links.length ? el("ul", { class: "links" }, links.map(function (a) { return el("li", {}, [a]); })) : null,
        hookNode(it.id)
      ])
    ]);
  }

  // A clearly labelled note about a related RMAT service (never a cyber service).
  // Only the first matching step in each checklist shows one.
  var hooksShown = { __done: {} };
  function hookNode(itemId) {
    var h = R.hooks[itemId];
    if (!h || hooksShown.__done[itemId] === false) return null;
    var svc = R.services.filter(function (x) { return x.id === h.service; })[0];
    if (!svc) return null;
    return el("div", { class: "hook no-print", role: "note" }, [
      el("span", { class: "hook-label", text: "From " + R.shortName }),
      el("span", { text: " " + h.text + " " }),
      el("a", { href: R.site, target: "_blank", rel: "noopener noreferrer" }, ["Learn about " + svc.name.split(":")[0]])
    ]);
  }
  function pickHooks(shown) {
    // allow at most one hook per checklist
    var allowed = {};
    shown.forEach(function (x) {
      var first = x.items.filter(function (it) { return R.hooks[it.id]; })[0];
      x.items.forEach(function (it) { if (R.hooks[it.id]) allowed[it.id] = first && first.id === it.id; });
    });
    hooksShown = { __done: allowed };
  }

  function aboutRmat() {
    return el("section", { class: "card about-rmat", id: "about" }, [
      el("div", { class: "maker-head" }, [
        el("div", { class: "maker-badge", "aria-hidden": "true", text: "RT" }),
        el("div", {}, [
          el("div", { class: "eyebrow", text: "Who made CyberGuidePost" }),
          el("h2", { text: R.shortName }),
          el("p", { class: "maker-line", text: R.tagline })
        ])
      ]),
      el("p", { text: R.whyWeBuiltIt }),
      el("div", { class: "callout" }, [el("strong", { text: "Please note: " }), R.notCyber]),
      el("h3", { text: "What we do" }),
      el("ul", { class: "services" }, R.services.map(function (svc) {
        return el("li", {}, [el("strong", { text: svc.name }), el("span", { text: svc.text })]);
      })),
      el("p", {}, ["Find out more at ", el("a", { href: R.site, target: "_blank", rel: "noopener noreferrer" }, [R.siteLabel]),
        " or email ", el("span", { class: "nowrap", text: R.email }), "."])
    ]);
  }

  function topFive(p) {
    var all = [];
    p.forEach(function (x, ci) {
      if (!x.shown) return;
      x.items.forEach(function (it, ii) {
        if (!state.done[it.id]) all.push({ it: it, cl: x.cl, key: it.priority * 1000 + ci * 50 + ii });
      });
    });
    all.sort(function (a, b) { return a.key - b.key; });
    // Spread the five across checklists: at most two from any one checklist.
    var per = {}, out = [];
    all.forEach(function (f) {
      if (out.length < 5 && (per[f.cl.id] || 0) < 2) { out.push(f); per[f.cl.id] = (per[f.cl.id] || 0) + 1; }
    });
    return out;
  }

  function e8Table(p) {
    var by = {};
    Object.keys(CC.E8).forEach(function (k) { by[k] = []; });
    p.forEach(function (x) { if (x.shown) x.items.forEach(function (it) { if (it.e8) by[it.e8].push(it); }); });
    return el("table", { class: "e8table" }, [
      el("thead", {}, [el("tr", {}, [el("th", { text: "Essential Eight strategy" }), el("th", { text: "Your progress" }), el("th", { text: "Steps done" })])]),
      el("tbody", {}, Object.keys(CC.E8).map(function (k) {
        var items = by[k];
        if (!items.length) return el("tr", {}, [el("td", { text: CC.E8[k] }), el("td", { class: "muted", text: "Not in your plan yet" }), el("td", { text: "–" })]);
        var s = statusOf(items);
        return el("tr", {}, [el("td", { text: CC.E8[k] }), el("td", {}, [el("span", { class: "status " + s.cls, text: s.label })]), el("td", { text: s.d + " of " + s.n })]);
      }))
    ]);
  }

  function toolDirectory() {
    var lv = level(), upto = LEVEL_ORDER.slice(0, LEVEL_ORDER.indexOf(lv) + 1);
    var rows = CC.TOOLS.map(function (t) {
      var ids = [];
      upto.forEach(function (k) { ids = ids.concat(t[k] || []); });
      ids = ids.filter(function (v, i) { return ids.indexOf(v) === i; });
      if (!ids.length) return null;
      return el("div", { class: "tool-area" }, [
        el("h3", { text: t.area }),
        el("ul", { class: "links" }, ids.map(function (id) {
          var tech = (t.technical || []).indexOf(id) !== -1;
          return el("li", { class: tech ? "tech" : "" }, [extLink(id), tech ? el("span", { class: "tag warn", text: "Install and run" }) : null]);
        }))
      ]);
    }).filter(Boolean);
    return el("section", { class: "card", id: "tools" }, [
      el("h2", { text: "Free tools for the " + CC.LEVELS[lv].name + " level" }),
      lv === "technical" ? el("div", { class: "callout warn" }, [
        el("strong", { text: "Only scan what you own. " }),
        "Run scanners only against systems your business owns or has written permission to test. Scanning someone else's systems without permission can be an offence under Part 10.7 of the Commonwealth Criminal Code. Ask your web host or IT provider before scanning anything they run, and start with the safest, non-intrusive options."
      ]) : null,
      el("p", { class: "muted small", text: "Links go to the official project or government page. No affiliate links, no sponsored placement. Hover a link to see when it was last checked." }),
      el("div", { class: "tool-grid" }, rows)
    ]);
  }

  function showPlan(keepScroll) {
    var y = window.scrollY;
    var openIds = {};
    app.querySelectorAll("details[open]").forEach(function (d) { openIds[d.id] = true; });
    var first = !keepScroll;

    var a = state.answers, lv = level(), p = plan();
    var shown = p.filter(function (x) { return x.shown; });
    var hiddenByLevel = p.filter(function (x) { return x.applies && x.items.length && !x.levelFit; });
    var allItems = [].concat.apply([], shown.map(function (x) { return x.items; }));
    var overall = statusOf(allItems);
    var five = topFive(p);

    var header = el("section", { class: "card plan-head" }, [
      el("div", { class: "eyebrow", text: "Your personal plan" }),
      el("h1", { text: "Your cyber security plan" }),
      el("p", {}, ["Level: ", el("strong", { text: CC.LEVELS[lv].name }), " · ", String(allItems.length), " steps in ", String(shown.length), " checklists · ",
        el("strong", { text: overall.d + " done" }), " · Started " + state.startedAt]),
      el("div", { class: "overall" }, [el("div", { class: "bar", style: "width:" + (overall.n ? Math.round(overall.d / overall.n * 100) : 0) + "%" })]),
      el("div", { class: "actions no-print" }, [
        el("button", { class: "btn primary", onclick: function () { openAll(); window.print(); } }, ["Print or save as PDF"]),
        el("button", { class: "btn", onclick: downloadIcs }, ["90-day reminder (calendar file)"]),
        el("button", { class: "btn", onclick: exportJson }, ["Export my answers"]),
        el("button", { class: "btn", onclick: function () { state.screen = "level"; save(); route(); } }, ["Change level"]),
        el("button", { class: "btn", onclick: function () { state.screen = "q"; state.q = 0; save(); route(); } }, ["Edit answers"]),
        el("button", { class: "btn danger", onclick: resetAll }, ["Start over"])
      ]),
      embedded ? el("p", { class: "small muted no-print", text: "You're viewing CyberGuidePost inside another page, which may block printing and file downloads. To use them, open CyberGuidePost in its own browser tab or from the downloaded file." }) : null
    ]);

    var summary = el("section", { class: "card summary" }, [
      el("h2", { text: "Owner summary: your next five steps" }),
      five.length ? el("ol", { class: "five" }, five.map(function (f) {
        return el("li", {}, [el("strong", { text: f.it.title }), el("span", { class: "muted", text: " · " + f.it.time + " · " + f.it.who + " · " + f.cl.title })]);
      })) : el("p", { text: "Every step in your plan is ticked off. Well done. Revisit in 90 days, or switch on more checklists below." }),
      el("p", { class: "small muted", text: "Progress here is self-reported. It shows what you have done, not a formal maturity level." })
    ]);

    var progress = el("section", { class: "card" }, [
      el("h2", { text: "Progress by checklist" }),
      el("ul", { class: "cl-progress" }, shown.map(function (x) {
        var s = statusOf(x.items);
        return el("li", {}, [el("a", { href: "#cl-" + x.cl.id, onclick: function () { var d = document.getElementById("cl-" + x.cl.id); if (d) d.open = true; } }, [x.cl.title]),
          el("span", { class: "status " + s.cls, text: s.label + " (" + s.d + "/" + s.n + ")" })]);
      })),
      el("h3", { text: "Essential Eight progress" }),
      e8Table(p)
    ]);

    pickHooks(shown);
    var lists = shown.map(function (x, i) {
      var s = statusOf(x.items);
      var d = el("details", { class: "card checklist", id: "cl-" + x.cl.id, open: first ? (i === 0) : !!openIds["cl-" + x.cl.id] }, [
        el("summary", {}, [el("span", { class: "cl-title", text: x.cl.title }), el("span", { class: "status " + s.cls, text: s.d + " of " + s.n })]),
        el("p", { class: "muted", text: x.cl.intro }),
        el("ul", { class: "items" }, x.items.map(itemNode))
      ]);
      return d;
    });

    var more = hiddenByLevel.length ? el("section", { class: "card no-print" }, [
      el("h2", { text: state.showAll ? "Showing extra checklists" : "More checklists are available" }),
      el("p", { text: state.showAll
        ? "You're also seeing checklists written for other levels. Some steps may need an admin login or your IT provider."
        : hiddenByLevel.length + " more checklist(s) apply to your business but are written for a more technical level: " + hiddenByLevel.map(function (x) { return x.cl.title; }).join(", ") + ". You can show them and pass them to your IT provider." }),
      el("button", { class: "btn", onclick: function () { state.showAll = !state.showAll; save(); showPlan(true); } }, [state.showAll ? "Hide them" : "Show them"])
    ]) : null;

    var acc = acceptance();
    var cover = el("section", { class: "print-only report-cover" }, [
      el("p", {}, [el("strong", { text: "CyberGuidePost guidance and action plan" })]),
      el("p", { text: "Self-reported information. Security effectiveness has not been independently verified." }),
      el("p", { text: "Use this report for planning. Do not rely on it as evidence that systems are secure, controls are effective, or legal, regulatory, contractual, insurance or industry requirements are met. Obtain independent assessment and verification as needed. Review this report for sensitive information before sharing. Mandatory legal rights and remedies are preserved." })
    ]);
    var pfoot = el("div", { class: "print-only report-footer", text: "CyberGuidePost · Self-reported and unverified · Planning use only · Report generated " + niceDate(new Date().toISOString()) + " · App " + VERSION + " · Terms " + (acc ? acc.terms : L.termsVersion) + " · " + SITE_URL + "#terms" });
    var credit = el("p", { class: "print-only credit", text: "Prepared with CyberGuidePost, a free self-check tool from " + R.shortName + " (" + R.legalName + "), " + R.siteLabel + ". " + R.notCyber });
    render([cover, a.incident === "yes" ? urgentPanel() : null, header, summary, progress].concat(lists, [more, toolDirectory(), aboutRmat(), credit, pfoot]));
    if (keepScroll) window.scrollTo(0, y); else focusMain();
  }

  function openAll() { app.querySelectorAll("details").forEach(function (d) { d.open = true; }); }
  window.addEventListener("beforeprint", openAll);

  // ---------------------------------------------------------------- exports
  function download(name, mime, text) {
    var blob = new Blob([text], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = el("a", { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function downloadIcs() {
    var d = new Date(); d.setDate(d.getDate() + 90);
    var ymd = function (x) { return x.toISOString().slice(0, 10).replace(/-/g, ""); };
    var end = new Date(d); end.setDate(end.getDate() + 1);
    var stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    var ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//CyberGuidePost//Self-check reminder//EN", "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:cyberguidepost-" + stamp + "@local",
      "DTSTAMP:" + stamp,
      "DTSTART;VALUE=DATE:" + ymd(d),
      "DTEND;VALUE=DATE:" + ymd(end),
      "SUMMARY:CyberGuidePost 90-day review",
      "DESCRIPTION:Re-open CyberGuidePost in the same browser\\, update your answers and tick off progress. Test a backup restore while you're at it.",
      "END:VEVENT", "END:VCALENDAR", ""
    ].join("\r\n");
    download("cyberguidepost-reminder.ics", "text/calendar", ics);
  }
  function exportJson() {
    var out = { tool: "CyberGuidePost", version: VERSION, exported: today(), level: level(), answers: state.answers, done: state.done };
    download("cyberguidepost-answers-" + today() + ".json", "application/json", JSON.stringify(out, null, 2));
  }
  function resetAll() {
    if (!app.querySelector(".confirm-reset")) {
      var bar = el("div", { class: "callout warn confirm-reset" }, [
        "This clears your answers and ticks from this browser. ",
        el("button", { class: "btn danger", onclick: function () { try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ } state = freshState(); route(); } }, ["Yes, start over"]),
        " ",
        el("button", { class: "btn", onclick: function () { bar.remove(); } }, ["Cancel"])
      ]);
      app.querySelector(".plan-head").appendChild(bar);
    }
  }

  // ---------------------------------------------------------------- router
  function route() {
    var h = location.hash.replace("#", "");
    if (h === "terms" || h === "privacy") return showLegal(h);
    if (!acceptance()) return showWelcome();
    switch (state.screen) {
      case "q": return showQuestion();
      case "urgent": return showUrgent();
      case "level": return showLevel();
      case "plan": return showPlan();
      default: return showWelcome();
    }
  }
  window.addEventListener("hashchange", function () {
    var h = location.hash.replace("#", "");
    if (h === "terms" || h === "privacy" || h === "") route();
  });
  route();
})();
