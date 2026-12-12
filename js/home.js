/* Hub Zone — home page.
   Part 1: the 3 newest OPEN jobs, read from data/jobs.js (Spanish from
   data/jobs-es.js). Same card as Find a Job; each one links to
   find-a-job.html#<job id>, which opens that job there. Follows the EN/ES switch.
   Part 2 (v3): the "choose your path" gate + tabs. See the second block below. */
(function () {
  "use strict";
  var HOW_MANY = 3;
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var T = {
    en: {
      all: function (n) { return n === 1 ? "See the 1 open job" : "See all " + n + " open jobs"; },
      view: "View job", today: "Posted today", day: "Posted 1 day ago",
      days: function (n) { return "Posted " + n + " days ago"; },
      months: function (n) { return n === 1 ? "Posted 1 month ago" : "Posted " + n + " months ago"; },
      jobType: {}, work: {}, cats: {}
    },
    es: {
      all: function (n) { return n === 1 ? "Ver el empleo abierto" : "Ver los " + n + " empleos abiertos"; },
      view: "Ver empleo", today: "Publicado hoy", day: "Publicado hace 1 día",
      days: function (n) { return "Publicado hace " + n + " días"; },
      months: function (n) { return n === 1 ? "Publicado hace 1 mes" : "Publicado hace " + n + " meses"; },
      jobType: { "Full-time": "Tiempo completo", "Part-time": "Medio tiempo", "Contract": "Contrato" },
      work: { "On-site": "Presencial", "Hybrid": "Híbrido", "Remote": "Remoto" },
      cats: { "Accounting & Finance": "Contabilidad y Finanzas", "Engineering": "Ingeniería", "Sales": "Ventas", "Information Technology": "Tecnología (IT)", "Human Resources": "Recursos Humanos" }
    }
  };
  function lang() { return document.documentElement.lang === "es" ? "es" : "en"; }
  function tr(map, v) { return (map && map[v]) || v; }
  function ago(d, L) {
    var days = Math.max(0, Math.round((Date.now() - new Date(d + "T12:00:00")) / 864e5));
    if (days === 0) return L.today;
    if (days === 1) return L.day;
    if (days < 30) return L.days(days);
    return L.months(Math.max(1, Math.round(days / 30)));
  }
  function inLang(j) {
    var es = lang() === "es" && window.HZ_JOBS_ES && window.HZ_JOBS_ES[j.id];
    return es ? Object.assign({}, j, es) : j;
  }

  function render() {
    var grid = document.getElementById("home-jobs");
    var allText = document.getElementById("home-jobs-all-text");
    if (!grid) return;
    // Same rule and order as the Find a Job page: open jobs, newest first.
    var open = (window.HZ_JOBS || []).filter(function (j) { return j.status === "open"; })
      .sort(function (a, b) { return b.postedAt.localeCompare(a.postedAt); });
    var section = document.getElementById("open-jobs");
    if (!open.length) { if (section) section.hidden = true; return; }
    var L = T[lang()];
    grid.innerHTML = open.slice(0, HOW_MANY).map(inLang).map(function (j) {
      return '<a class="job-card" href="find-a-job.html#' + esc(j.id) + '">' +
        '<span class="card-top"><span class="cat">' + esc(tr(L.cats, j.category)) + "</span></span>" +
        "<h3>" + esc(j.title) + "</h3>" +
        '<p class="sum">' + esc(j.summary) + "</p>" +
        '<span class="chips"><span class="chip">' + esc(j.city) + ", " + esc(j.region) + '</span><span class="chip">' + esc(tr(L.jobType, j.workType)) + "</span>" +
        (j.workplace ? '<span class="chip plain">' + esc(tr(L.work, j.workplace)) + "</span>" : "") + "</span>" +
        '<span class="foot"><span>' + esc(ago(j.postedAt, L)) + '</span><span class="go">' + esc(L.view) + ' <span aria-hidden="true">→</span></span></span>' +
        "</a>";
    }).join("");
    if (allText) allText.textContent = L.all(open.length);
  }

  document.addEventListener("DOMContentLoaded", function () {
    render();
    // main.js swaps the page text when <html lang> changes; redraw after it.
    new MutationObserver(function () { setTimeout(render, 0); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });
})();

/* ---------- v3: choose your path (gate + side switch) ----------
   The gate has two big links (#hiring / #jobs). Picking one hides the gate
   completely and opens that side at the top of the page.
   Ways back to the gate: the "Start over" button, the logo (or Home in the
   menu), and the browser Back button. None of them reload the page.
   The side switch ("For Companies | For Job Seekers") sits in the page, above
   the hero, and scrolls away with it. NOTHING here is sticky and the script
   never scrolls the page, except one jump to the top when a side is opened.
   The choice lives in the URL hash, so index.html#jobs opens straight on the
   Job Seekers side (good for ads and emails).
   Without JavaScript both sides simply show one after the other. */
(function () {
  "use strict";
  var KEY = "hz-path";
  var NAMES = ["hiring", "jobs"];
  var paths, tabs, gate, current = null;

  function fromHash() {
    var h = (location.hash || "").slice(1);
    if (h === "how-hiring") return "hiring"; // the "How it works" link inside the Companies side
    return NAMES.indexOf(h) > -1 ? h : null;
  }
  function toTop() { window.scrollTo({ top: 0, behavior: "instant" }); }

  // Gate on = only the gate shows (slim header). Gate off = the chosen side + full menu.
  function showGate(on) {
    if (!gate) return;
    gate.hidden = !on;
    paths.hidden = on;
    document.body.classList.toggle("gate-done", !on);
    if (on) current = null;
    closeMenu();
  }

  function select(name) {
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-path") === name;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (!panel) return;
      var was = panel.hidden;
      panel.hidden = !on;
      panel.classList.remove("is-entering");
      if (on && (was || name !== current)) {
        void panel.offsetWidth; // restart the fade
        panel.classList.add("is-entering");
      }
    });
    current = name;
    try { localStorage.setItem(KEY, name); } catch (e) { /* storage blocked */ }
  }

  // Open a side. how: "push" adds a Back step, "replace" swaps the current one, null leaves the URL alone.
  function openSide(name, how, focus) {
    if (how && fromHash() !== name && window.history && history.pushState) {
      history[how === "push" ? "pushState" : "replaceState"](null, "", "#" + name);
    }
    showGate(false);
    select(name);
    if (focus) {
      var tab = document.getElementById("tab-" + name);
      if (tab) tab.focus({ preventScroll: true });
    }
  }
  function startOver() {
    if (location.hash && window.history && history.pushState) history.pushState(null, "", location.pathname + location.search);
    showGate(true);
    toTop();
    var h1 = document.getElementById("gate-title");
    if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
  }
  // Back / Forward (or a typed hash): show what the URL says. The browser restores the scroll itself.
  function sync() {
    var h = fromHash();
    if (h) { if (h !== current || paths.hidden) openSide(h, null, false); }
    else if (!location.hash) {
      showGate(true);
      // the gate is a single screen: always show it from its top (the browser may restore an old offset)
      toTop(); if (window.requestAnimationFrame) requestAnimationFrame(toTop);
    }
  }

  var menuBtn, nav;
  function closeMenu() {
    if (menuBtn && nav && nav.classList.contains("is-open")) menuBtn.click();
  }

  document.addEventListener("DOMContentLoaded", function () {
    paths = document.getElementById("paths");
    if (!paths) return;
    gate = document.querySelector(".gate");
    tabs = Array.prototype.slice.call(paths.querySelectorAll('[role="tab"]'));
    menuBtn = document.querySelector(".menu-toggle");
    nav = document.getElementById("site-nav");

    // The gate: both big panels
    document.querySelectorAll(".gate-panel[data-path]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        openSide(a.getAttribute("data-path"), "push", true);
        toTop();
      });
    });

    // The switch: click, plus arrow keys / Home / End (the usual tab keyboard pattern)
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { openSide(t.getAttribute("data-path"), "replace", false); });
      t.addEventListener("keydown", function (e) {
        var to = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") to = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") to = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") to = 0;
        else if (e.key === "End") to = tabs.length - 1;
        if (to === null) return;
        e.preventDefault();
        openSide(tabs[to].getAttribute("data-path"), "replace", true);
      });
    });

    // Cross-links at the bottom of each side ("Looking for work instead?"): switch sides, back to the top
    document.querySelectorAll(".path-switch[data-path]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        openSide(a.getAttribute("data-path"), "replace", true);
        toTop();
      });
    });

    // Ways back to the gate without reloading: "Start over", the logo, Home in the menu
    document.querySelectorAll('[data-start-over], .site-header a[href="index.html"]').forEach(function (el) {
      el.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let "open in new tab" work
        e.preventDefault();
        startOver();
      });
    });

    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);

    // First paint: a link with #hiring / #jobs opens that side straight away.
    // Otherwise the visitor always starts on the gate.
    var hash = fromHash();
    if (hash) openSide(hash, null, false); else showGate(true);

    // A click anywhere else closes the menu
    if (menuBtn && nav) {
      document.addEventListener("click", function (e) {
        if (nav.classList.contains("is-open") && !nav.contains(e.target) && !menuBtn.contains(e.target)) menuBtn.click();
      });
    }
  });
})();
