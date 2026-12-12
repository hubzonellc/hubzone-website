/* Hub Zone Booking: the big click-a-day calendar on book-a-call.html.
   Big month grid -> pick a day -> pick a time -> short form -> booked.
   Talks to Hub Zone's Clientline engine (Tools/clientline-kit/engine/Code.gs):
   GET ?action=slots and POST {date, time, name, phone, email, business, note, lang, hp}.

   Copied from Tools/clientline-kit/site-templates/_shared/js/booking.js (2026-12-12).
   Hub Zone changes: the engine URL comes from BOOKING_API in js/main.js (window.HZ_BOOKING_API),
   Spanish lives in js/i18n.js (window.HZ_ES, bk.* keys), messages name Pedro's phone AND email,
   and when sending fails the phone + email links show under the error (never a dead end).

   js/main.js decides what shows (it loads first):
     BOOKING_API set   = this calendar (main.js hides the Google embed and the request form)
     BOOKING_API empty = this script does nothing; the page keeps the Google Calendar embed.
   On a local preview only (localhost or a file), ?booking=mock in the address shows made-up
   times and sends nothing (for looking at the design). */
(function () {
  "use strict";

  var root = document.getElementById("bk");
  var api = String(window.HZ_BOOKING_API || "").trim();
  if (!root || !api) return;
  var isMock = api === "mock";

  // Pedro's contact details (the same ones in the "Rather call?" box on the page)
  var PHONE = "(843) 267-5538";
  var EMAIL = "privera@hubzonellc.com";

  // English for the parts built here. Spanish: bk.* in js/i18n.js.
  var EN = {
    "bk.loading": "Loading open times…",
    "bk.full": "Full",
    "bk.pickDay": "Pick a day to see the open times.",
    "bk.timesFor": "Open times on {date} (ET)",
    "bk.none": "No open times in the next two weeks. Call {phone} or email {email} and we’ll find a time.",
    "bk.taken": "That time was just taken. Here are the times still open.",
    "bk.invalid": "Please check your name, phone and email, then try again.",
    "bk.sendFail": "That didn’t go through. Please try again, or reach us directly:",
    "bk.doneText": "Your call is set for {date} at {time} (Eastern Time).",
    "bk.dayOpen": "{date}, {n} open times",
    "bk.dayFull": "{date}, full",
    "bk.dayOff": "{date}, not available"
  };

  var el = {
    month: document.getElementById("bk-month"),
    dow: document.getElementById("bk-dow"),
    grid: document.getElementById("bk-grid"),
    times: document.getElementById("bk-times"),
    prev: root.querySelector("[data-bk-prev]"),
    next: root.querySelector("[data-bk-next]"),
    when: document.getElementById("bk-when"),
    form: document.getElementById("bk-form"),
    error: document.getElementById("bk-error"),
    errorText: document.getElementById("bk-error-text"),
    errorContact: document.getElementById("bk-error-contact"),
    submit: document.getElementById("bk-submit"),
    doneText: document.getElementById("bk-done-text"),
    open: document.getElementById("bk-open"),
    steps: root.querySelectorAll("[data-bk-step]")
  };

  var state = {
    loading: true,
    days: {}, full: [], first: "", last: "",
    month: "",            // "YYYY-MM" on screen
    date: "", time: "",   // what the visitor picked
    notice: "",           // a bk.* key shown above the times (for example after "taken")
    booked: null          // {date, time} after a booking
  };

  /* ---------- small helpers ---------- */
  function lang() { return document.documentElement.lang === "es" ? "es" : "en"; }
  function t(key, vars) {
    var es = window.HZ_ES || {};
    var s = lang() === "es" && es[key] != null ? es[key] : EN[key];
    vars = vars || {};
    if (vars.phone == null) vars.phone = PHONE;
    if (vars.email == null) vars.email = EMAIL;
    Object.keys(vars).forEach(function (k) { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ymd(y, m, d) { var x = new Date(Date.UTC(y, m - 1, d)); return x.getUTCFullYear() + "-" + pad(x.getUTCMonth() + 1) + "-" + pad(x.getUTCDate()); }
  function parts(s) { var p = s.split("-"); return { y: +p[0], m: +p[1], d: +p[2] }; }
  function addDays(s, n) { var p = parts(s); return ymd(p.y, p.m, p.d + n); }
  function utc(s) { var p = parts(s); return new Date(Date.UTC(p.y, p.m - 1, p.d)); }
  function fmt(s, opts) {
    opts.timeZone = "UTC";
    return new Intl.DateTimeFormat(lang() === "es" ? "es" : "en-US", opts).format(utc(s));
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function longDate(s) { return fmt(s, { weekday: "long", month: "long", day: "numeric" }); }
  function timeLabel(hm) {
    var h = +hm.slice(0, 2), m = hm.slice(3);
    return ((h + 11) % 12 + 1) + ":" + m + " " + (h < 12 ? "AM" : "PM");
  }
  function node(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- data ---------- */
  function mockData() {
    var now = new Date();
    var first = ymd(now.getFullYear(), now.getMonth() + 1, now.getDate());
    var days = {}, full = [];
    for (var i = 0; i <= 14; i++) {
      var d = addDays(first, i), w = utc(d).getUTCDay();
      var list = w === 0 || w === 6 ? [] : ["09:00", "09:30", "10:00", "11:00", "13:30", "14:00", "15:30", "16:30"];
      if (i === 0) list = [];
      if (list.length && i % 5 === 3) { list = []; full.push(d); }        // a couple of "Full" days
      else if (i % 4 === 2) list = list.filter(function (x, k) { return k % 2 === 1; });
      days[d] = list;
    }
    return { ok: true, days: days, full: full, window: { first: first, last: addDays(first, 14) } };
  }

  function request(url, opts) {
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
    if (ctl) opts.signal = ctl.signal;
    return fetch(url, opts).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function (j) { clearTimeout(timer); return j; }, function (e) { clearTimeout(timer); throw e; });
  }

  function getSlots() {
    if (isMock) return new Promise(function (res) { setTimeout(function () { res(mockData()); }, 150); });
    return request(api + (api.indexOf("?") === -1 ? "?" : "&") + "action=slots", { method: "GET" });
  }

  function postBooking(data) {
    if (isMock) return new Promise(function (res) { setTimeout(function () { res({ ok: true }); }, 400); });
    // text/plain keeps this a "simple" request, so the browser sends no preflight (Apps Script cannot answer one)
    return request(api, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) });
  }

  function load(keepPick) {
    state.loading = true;
    render();
    return getSlots().then(function (j) {
      if (!j || !j.ok || !j.days || !j.window) throw new Error("bad answer");
      state.loading = false;
      state.days = j.days; state.full = j.full || [];
      state.first = j.window.first; state.last = j.window.last;
      if (!keepPick || !state.days[state.date] || !state.days[state.date].length) { state.date = ""; }
      state.time = "";
      if (!state.month || !keepPick) {
        var open = Object.keys(state.days).sort().filter(function (d) { return state.days[d].length; })[0];
        state.month = (open || state.first).slice(0, 7);
      }
      show("pick");
      render();
    }).catch(function () {
      state.loading = false;
      show("fail");
    });
  }

  /* ---------- screens ---------- */
  function show(step, focusEl) {
    Array.prototype.forEach.call(el.steps, function (s) { s.hidden = s.getAttribute("data-bk-step") !== step; });
    if (focusEl) {
      focusEl.focus({ preventScroll: true });
      var top = root.getBoundingClientRect().top;
      if (top < 70 || top > window.innerHeight * 0.6) window.scrollTo(0, window.pageYOffset + top - 24);
    }
  }

  function render() {
    renderMonth();
    renderTimes();
    if (state.date && state.time) el.when.textContent = cap(longDate(state.date)) + " · " + timeLabel(state.time) + " ET";
    if (state.booked) el.doneText.textContent = t("bk.doneText", { date: longDate(state.booked.date), time: timeLabel(state.booked.time) });
  }

  function renderMonth() {
    var today = state.first;
    var month = state.month || (function () { var n = new Date(); return n.getFullYear() + "-" + pad(n.getMonth() + 1); })();
    var y = +month.slice(0, 4), m = +month.slice(5, 7);
    el.month.textContent = cap(fmt(ymd(y, m, 1), { month: "long", year: "numeric" }));
    el.prev.disabled = state.loading || !state.first || month <= state.first.slice(0, 7);
    el.next.disabled = state.loading || !state.last || month >= state.last.slice(0, 7);

    el.dow.textContent = "";
    for (var i = 0; i < 7; i++) el.dow.appendChild(node("span", "", fmt(ymd(2026, 1, 4 + i), { weekday: "short" }).replace(".", "")));

    var focused = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute("data-date");
    el.grid.textContent = "";
    el.grid.classList.toggle("is-loading", state.loading);
    var lead = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
    var count = new Date(Date.UTC(y, m, 0)).getUTCDate();
    var cells = Math.ceil((lead + count) / 7) * 7;
    for (var c = 0; c < cells; c++) {
      var d = ymd(y, m, c - lead + 1);
      // weeks that are completely over are left out, so the page stays short
      if (today && c % 7 === 0 && addDays(d, 6) < today && addDays(d, 7).slice(0, 7) <= month) { c += 6; continue; }
      var slots = state.days[d] || [];
      var isFull = state.full.indexOf(d) !== -1;
      var b = node("button", "bk-day");
      b.type = "button";
      b.setAttribute("data-date", d);
      b.appendChild(node("span", "bk-num", String(parts(d).d)));
      if (d.slice(0, 7) !== month) b.classList.add("is-other");
      if (d === today) b.classList.add("is-today");
      var label = cap(longDate(d));
      if (slots.length && !state.loading) {
        b.classList.add("is-open");
        b.setAttribute("aria-pressed", String(d === state.date));
        b.setAttribute("aria-label", t("bk.dayOpen", { date: label, n: slots.length }));
      } else {
        b.disabled = true;
        if (isFull && !state.loading) {
          b.classList.add("is-full");
          b.appendChild(node("span", "bk-tag", t("bk.full")));
          b.setAttribute("aria-label", t("bk.dayFull", { date: label }));
        } else {
          b.setAttribute("aria-label", t("bk.dayOff", { date: label }));
        }
      }
      el.grid.appendChild(b);
    }
    if (focused) { var again = el.grid.querySelector('[data-date="' + focused + '"]:not(:disabled)'); if (again) again.focus({ preventScroll: true }); }
  }

  function renderTimes() {
    el.times.textContent = "";
    if (state.loading) { el.times.appendChild(node("p", "bk-hint", t("bk.loading"))); return; }
    if (state.notice) el.times.appendChild(node("p", "bk-notice", t(state.notice)));
    var anyOpen = Object.keys(state.days).some(function (d) { return state.days[d].length; });
    if (!anyOpen) { el.times.appendChild(node("p", "bk-hint", t("bk.none"))); return; }
    if (!state.date) { el.times.appendChild(node("p", "bk-hint", t("bk.pickDay"))); return; }
    el.times.appendChild(node("h3", "", t("bk.timesFor", { date: longDate(state.date) })));
    var list = node("div", "bk-time-list");
    (state.days[state.date] || []).forEach(function (hm) {
      var b = node("button", "bk-time", timeLabel(hm));
      b.type = "button";
      b.setAttribute("data-time", hm);
      list.appendChild(b);
    });
    el.times.appendChild(list);
  }

  /* ---------- events ---------- */
  function shiftMonth(n) {
    var y = +state.month.slice(0, 4), m = +state.month.slice(5, 7) + n;
    state.month = ymd(y, m, 1).slice(0, 7);
    renderMonth();
  }
  el.prev.addEventListener("click", function () { shiftMonth(-1); });
  el.next.addEventListener("click", function () { shiftMonth(1); });

  el.grid.addEventListener("click", function (e) {
    var b = e.target.closest(".bk-day");
    if (!b || b.disabled) return;
    state.date = b.getAttribute("data-date");
    state.time = ""; state.notice = "";
    if (state.date.slice(0, 7) !== state.month) state.month = state.date.slice(0, 7);
    render();
    var again = el.grid.querySelector('[data-date="' + state.date + '"]');
    if (again) again.focus({ preventScroll: true });
    var box = el.times.getBoundingClientRect();
    if (box.bottom > window.innerHeight) el.times.scrollIntoView({ block: "end", behavior: "smooth" });
  });

  // Arrow keys move between the days you can pick (left/right = next one, up/down = same weekday).
  el.grid.addEventListener("keydown", function (e) {
    var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    var cur = e.target.closest && e.target.closest(".bk-day");
    if (!step || !cur) return;
    e.preventDefault();
    var d = cur.getAttribute("data-date");
    for (var i = 0; i < 16; i++) {
      d = addDays(d, step);
      if (d < state.first || d > state.last) return;
      if ((state.days[d] || []).length) break;
    }
    if (!(state.days[d] || []).length) return;
    if (d.slice(0, 7) !== state.month) { state.month = d.slice(0, 7); renderMonth(); }
    var target = el.grid.querySelector('[data-date="' + d + '"]');
    if (target) target.focus();
  });

  el.times.addEventListener("click", function (e) {
    var b = e.target.closest(".bk-time");
    if (!b) return;
    state.time = b.getAttribute("data-time");
    state.notice = "";
    el.error.hidden = true;
    render();
    show("form", el.when);
  });

  root.querySelector("[data-bk-back]").addEventListener("click", function () {
    state.time = "";
    render();
    show("pick", el.grid.querySelector('[aria-pressed="true"]') || el.month);
  });

  root.querySelector("[data-bk-retry]").addEventListener("click", function () { show("pick"); load(false); });

  // sendFail also shows Pedro's phone + email links under the message
  function formError(key) {
    el.errorText.textContent = t(key);
    el.error.setAttribute("data-key", key);
    el.errorContact.hidden = key !== "bk.sendFail";
    el.error.hidden = false;
    el.error.focus();
  }

  el.form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (el.submit.disabled) return;
    var f = el.form.elements;
    function val(name) { var x = f[name]; return x && x.value != null ? String(x.value).trim() : ""; }
    var data = {
      date: state.date, time: state.time,
      name: val("name"), phone: val("phone"), email: val("email"),
      business: val("business"), note: val("note"),
      lang: lang(), hp: f.website ? f.website.value : ""
    };
    el.error.hidden = true;
    el.submit.disabled = true;
    el.submit.setAttribute("aria-busy", "true");
    root.classList.add("is-sending");
    function done() { el.submit.disabled = false; el.submit.removeAttribute("aria-busy"); root.classList.remove("is-sending"); }
    postBooking(data).then(function (j) {
      done();
      if (j && j.ok) {
        state.booked = { date: data.date, time: data.time };
        render();
        show("done", document.getElementById("bk-done-title"));
      } else if (j && j.error === "taken") {
        state.notice = "bk.taken";
        load(true).then(function () {
          if (!root.querySelector('[data-bk-step="fail"]').hidden) return;   // the reload itself failed
          show("pick", el.times.querySelector(".bk-time") || el.grid.querySelector(".bk-day.is-open") || el.month);
        });
      } else if (j && j.error === "invalid") {
        formError("bk.invalid");
      } else {
        formError("bk.sendFail");   // "server" or anything unexpected
      }
    }).catch(function () { done(); formError("bk.sendFail"); });
  });

  // Pedro's Google booking page stays as one more way in when our calendar cannot load.
  if (el.open) {
    var g = String(window.HZ_BOOKING_URL || "").trim();
    if (/^https:\/\//.test(g)) el.open.href = g; else el.open.parentNode.hidden = true;
  }

  // EN / ES switch: main.js changes <html lang>; redraw the parts built here.
  if (window.MutationObserver) {
    new MutationObserver(function () {
      render();
      if (!el.error.hidden && el.error.getAttribute("data-key")) el.errorText.textContent = t(el.error.getAttribute("data-key"));
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  load(false);
})();
