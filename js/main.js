/* Hub Zone Staffing: small site script (no dependencies).
   - BOOKING_URL: Pedro's Google Calendar booking link (set it once, just below)
   - BOOKING_API: our own booking calendar's engine link (just below BOOKING_URL; empty = off)
   - English / Español switch (choice saved in localStorage)
   - mobile menu
   - "Add more (optional)" toggle on the candidate form
   - resume file name + size check */
(function () {
  "use strict";

  /* ================= BOOKING LINK (the only place it lives) =================
     Paste Pedro's Google Calendar "appointment schedule" booking-page link between
     the quotes below. Where to find it: Google Calendar > open the appointment
     schedule > "Open booking page" (or Share > "Booking page link") > copy the
     address. It looks like
       https://calendar.google.com/calendar/appointments/schedules/XXXXXXXX
     (a short https://calendar.app.google/... link opens fine but can't be shown
     inside the page, so use the long one).

     What it does:
     - Every "Book a call" button on the site (data-book) opens book-a-call.html.
     - Link set   -> book-a-call.html shows Google's booking calendar inside the
                     page (the same "website embed" Google offers: the link + ?gv=true),
                     with an "Open the booking page" link under it as a backup.
     - Link empty -> book-a-call.html shows a short "Request a call" form instead
                     (Netlify form "call-request") and says online booking is coming soon.
     The Find a Job apply box (js/jobs.js) reads the same value. */
  var BOOKING_URL = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2uK-_cr4zwbss1u5nKXknGkT2r6A0RZCzZjyvtM_XoQMla3tXDhytkWtiLRFfgZh8TQa8DTAXs";
  window.HZ_BOOKING_URL = BOOKING_URL;

  /* ================= OUR BOOKING CALENDAR (Clientline engine) =================
     Paste Hub Zone's engine web-app link (Apps Script Deploy > Web app, ends in /exec)
     between the quotes, e.g. "https://script.google.com/macros/s/XXXXXXXX/exec".
     Set   -> book-a-call.html shows our own big click-a-day calendar (js/booking.js):
              14 days ahead, taken times close by themselves, bookings land in Pedro's calendar.
     Empty -> nothing changes: the page uses BOOKING_URL above (Google's calendar inside the page,
              or the "Request a call" form when that is empty too).
     Local preview only: book-a-call.html?booking=mock shows made-up times and sends nothing. */
  var BOOKING_API = "https://script.google.com/macros/s/AKfycbwmlhjdqH3an_Y-lrMs8mPV5qZDYeEckuON2ODdoaAVo8XhPjIDHmEGM-wSdB0NCB1b/exec";
  var BOOKING_API_ON = (function () {
    var local = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
    if (local && /[?&]booking=mock(&|$)/.test(location.search)) return "mock";
    var a = String(BOOKING_API || "").trim();
    return /^https:\/\/[^\s"'<>]+$/.test(a) ? a : "";
  })();
  window.HZ_BOOKING_API = BOOKING_API_ON;   // js/booking.js reads this

  var STORE_KEY = "hz-lang";
  var ES = window.HZ_ES || {};
  var nodes = [];   // { el, en } for text
  var attrs = [];   // { el, attr, key, en }

  function readLang() {
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (saved === "en" || saved === "es") return saved;
    } catch (e) { /* storage blocked: fall through */ }
    var nav = (navigator.language || "en").toLowerCase();
    return nav.indexOf("es") === 0 ? "es" : "en";
  }

  function saveLang(lang) {
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }
  }

  function collect() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      nodes.push({ el: el, key: el.getAttribute("data-i18n"), en: el.innerHTML });
    });
    // data-i18n-attr="placeholder:key; aria-label:key2"
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        if (p.length < 2) return;
        var attr = p[0].trim(), key = p[1].trim();
        attrs.push({ el: el, attr: attr, key: key, en: el.getAttribute(attr) || "" });
      });
    });
  }

  function apply(lang) {
    nodes.forEach(function (n) {
      var next = lang === "es" && ES[n.key] != null ? ES[n.key] : n.en;
      if (n.el.innerHTML !== next) n.el.innerHTML = next;
    });
    attrs.forEach(function (a) {
      var next = lang === "es" && ES[a.key] != null ? ES[a.key] : a.en;
      a.el.setAttribute(a.attr, next);
    });
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang-btn]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang-btn") === lang));
    });
    // Tell the recruiter which language the person used
    document.querySelectorAll("input[name='language']").forEach(function (i) { i.value = lang; });
    // Request-a-call form: preselect the language the visitor is reading in (until they pick one)
    var pref = document.getElementById("b-lang");
    if (pref && !pref.getAttribute("data-picked")) pref.value = lang === "es" ? "Español" : "English";
    refreshFileLabel();
  }

  var currentLang = "en";
  function setLang(lang) {
    currentLang = lang;
    saveLang(lang);
    apply(lang);
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    var btn = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    if (!btn || !nav) return;
    function close() { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { close(); btn.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 1140) close(); });
  }

  /* ---------- Optional fields toggle ---------- */
  function initMoreToggle() {
    document.querySelectorAll(".more-toggle").forEach(function (btn) {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (!panel) return;
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") !== "true";
        btn.setAttribute("aria-expanded", String(open));
        panel.hidden = !open;
        if (open) {
          var first = panel.querySelector("input, textarea, select");
          if (first) first.focus();
        }
      });
    });
  }

  /* ---------- Resume picker ---------- */
  var MAX_BYTES = 8 * 1024 * 1024; // keep uploads small (Netlify request limit)
  var fileInput, fileWrap, fileName, fileError;

  function t(key, en) { return currentLang === "es" && ES[key] ? ES[key] : en; }

  function refreshFileLabel() {
    if (!fileInput || !fileName) return;
    var f = fileInput.files && fileInput.files[0];
    fileWrap.classList.toggle("has-file", !!f);
    fileName.textContent = f ? f.name : t("form.file.none", "PDF, Word or a photo. Max 8 MB.");
  }

  function initFile() {
    fileInput = document.getElementById("resume");
    if (!fileInput) return;
    fileWrap = fileInput.closest(".file-drop");
    fileName = document.getElementById("resume-name");
    fileError = document.getElementById("resume-error");
    fileInput.addEventListener("change", function () {
      var f = fileInput.files && fileInput.files[0];
      if (f && f.size > MAX_BYTES) {
        fileInput.value = "";
        fileError.hidden = false;
        fileError.textContent = t("form.file.big", "That file is over 8 MB. Try a PDF or a smaller photo.");
      } else {
        fileError.hidden = true;
      }
      refreshFileLabel();
    });
  }

  /* ---------- Booking page (book-a-call.html) ----------
     Every "Book a call" button (data-book) is a plain link to book-a-call.html.
     On that page: BOOKING_API set = our own calendar (js/booking.js runs it);
     else BOOKING_URL set = Google's calendar inside the page; both empty = the request form. */
  function initBookingPage() {
    var box = document.getElementById("book-layout");
    if (!box) return;
    var embed = document.getElementById("book-embed");
    var form = document.getElementById("book-form");
    var bk = document.getElementById("bk");
    if (BOOKING_API_ON && bk) {
      box.classList.remove("is-form"); box.classList.add("is-bk");
      embed.hidden = true; form.hidden = true; bk.hidden = false;
      return;
    }
    if (!BOOKING_URL) { embed.hidden = true; form.hidden = false; return; }
    box.classList.remove("is-form"); box.classList.add("is-embed");
    form.hidden = true; embed.hidden = false;
    var open = document.getElementById("book-open");
    if (open) open.href = BOOKING_URL;
    // Google only allows the long appointment-schedule link inside a page. Any other link: show the button only.
    var canFrame = /^https:\/\/calendar\.google\.com\/calendar\/(u\/\d+\/)?appointments\//.test(BOOKING_URL);
    var slot = document.getElementById("book-frame");
    if (!canFrame) { embed.classList.add("no-frame"); return; }
    var frame = document.createElement("iframe");
    frame.src = BOOKING_URL + (BOOKING_URL.indexOf("?") > -1 ? "&" : "?") + "gv=true";
    frame.title = slot.getAttribute("data-title") || "Booking calendar";
    frame.setAttribute("loading", "eager");
    frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    slot.appendChild(frame);
    attrs.push({ el: frame, attr: "title", key: "book.embed.frame", en: frame.title });
  }

  /* ---------- Calm motion (Polish Pass 2026-12-14) ----------
     Sections fade up once as they scroll in, and the two big track-record numbers count up once.
     Off when the visitor asks for reduced motion, in old browsers, and on the booking page. */
  function initMotion() {
    var mq = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || (mq && mq.matches)) return;
    if (document.getElementById("book-layout")) return;

    var picks = [".section-head", ".why-list > li", ".roles-grid > li", ".steps > li", ".fee-card", ".faq",
      ".split > *", ".places > *", ".es-note", ".cta-band > *", ".offices > *", ".services-grid > *",
      "main .check-list > li", "main .info-card"];
    var seen = [], counts = [];
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        el.classList.add("rv-in");
        // hand the element back to its own hover styles once it has landed
        setTimeout(function () {
          el.classList.remove("rv", "rv-in");
          el.style.removeProperty("--rv-d");
        }, 1100);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    document.querySelectorAll(picks.join(",")).forEach(function (el) {
      if (el.closest("form") || (el.parentElement && el.parentElement.closest(".rv"))) return;
      var i = seen.indexOf(el.parentElement);
      if (i < 0) { i = seen.push(el.parentElement) - 1; counts[i] = 0; }
      var step = Math.min(counts[i]++, 4) * 80;
      if (step) el.style.setProperty("--rv-d", step + "ms");
      el.classList.add("rv");
      io.observe(el);
    });

    // Track record: 30+ and 15K+ count up once (the final numbers never change)
    var stats = document.querySelector(".stats-grid");
    if (!stats) return;
    var so = new IntersectionObserver(function (entries) {
      if (!entries.some(function (en) { return en.isIntersecting; })) return;
      so.disconnect();
      stats.querySelectorAll(".stat-num").forEach(function (num) {
        var node = num.firstChild;
        if (!node || node.nodeType !== 3) return;
        var m = /^(\d+)(K?)$/.exec(node.nodeValue.trim());
        if (!m || +m[1] < 2) return;
        var end = +m[1], tail = m[2], t0 = null;
        function tick(now) {
          if (t0 === null) t0 = now;
          var p = Math.min(1, (now - t0) / 900);
          node.nodeValue = Math.round(end * (1 - Math.pow(1 - p, 3))) + tail;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    so.observe(stats);
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    collect();
    initBookingPage();
    document.querySelectorAll("[data-lang-btn]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang-btn")); });
    });
    var pref = document.getElementById("b-lang");
    if (pref) pref.addEventListener("change", function () { pref.setAttribute("data-picked", "1"); });
    initMenu();
    initMoreToggle();
    initFile();
    var y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
    currentLang = readLang();
    apply(currentLang);
    try { initMotion(); } catch (e) { /* motion is a nice-to-have: never block the page */ }
  });
})();
