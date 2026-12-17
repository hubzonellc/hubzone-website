/* Hub Zone Staffing: guided "Tell us what role you need" form on Hire Talent (2026-12-17).
   - 4 short steps, one question per screen: role -> level + how many -> where + how soon -> contact.
   - Shows only when JavaScript runs. Without it, the plain Netlify form "company" works as before.
   - On send, the answers are copied into that plain form and posted to Netlify as form "company"
     (same form name + same fields), so Netlify's email alert, the Hub Zone Leads sheet and the CRM
     keep working with no change. Fields sent: name, company, email, phone, language, consent,
     roles_needed (the job title / area) and notes (a one-paragraph summary of every answer,
     always in English so Pedro's CRM reads the same way for every lead).
   - Spanish: static text uses data-i18n keys in js/i18n.js (gf.*); the few changing lines below read
     the same dictionary through t(). */
(function () {
  "use strict";

  var ES = window.HZ_ES || {};
  var TOTAL = 4;
  var step = 1;
  var sending = false;

  function lang() { return document.documentElement.lang === "es" ? "es" : "en"; }
  function t(key, en) { return lang() === "es" && ES[key] != null ? ES[key] : en; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function val(id) { var el = document.getElementById(id); return el ? String(el.value || "").trim() : ""; }
  function picked(name) { var r = $("input[name='" + name + "']:checked"); return r ? r.value : ""; }
  function reduced() { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }

  var gf, plain, nextBtn, backBtn, count;

  /* ---------- Progress + buttons ---------- */
  function paint() {
    count.textContent = t("gf.count", "Step {n} of {total}").replace("{n}", step).replace("{total}", TOTAL);
    $$(".gf-bar span", gf).forEach(function (s, i) { s.classList.toggle("is-on", i < step); });
    backBtn.hidden = step === 1;
    var last = step === TOTAL;
    $(".gf-next-label", nextBtn).hidden = last || sending;
    $(".gf-send-label", nextBtn).hidden = !last || sending;
    $(".gf-wait-label", nextBtn).hidden = !sending;
    var done = document.getElementById("gf-done");
    if (done && !done.hidden) paintDone();
  }

  function clearErrors(root) {
    $$(".gf-err", root || gf).forEach(function (e) { e.hidden = true; });
    $$(".is-bad", root || gf).forEach(function (e) { e.classList.remove("is-bad"); e.removeAttribute("aria-invalid"); });
  }

  function showError(key, focusEl, text) {
    var box = $(".gf-err[data-err='" + key + "']", gf);
    if (box) {
      if (text != null) box.textContent = text;
      // Contact step: show the message right under the box it's about (not at the bottom)
      if (key === "contact" && focusEl) {
        var host = focusEl.closest(".field");
        if (host) host.appendChild(box);
        else { var line = focusEl.closest(".consent-line"); if (line) line.parentNode.insertBefore(box, line.nextSibling); }
      }
      box.hidden = false;
    }
    if (focusEl) {
      var mark = focusEl.closest(".gf-set") || focusEl;
      mark.classList.add("is-bad");
      if (focusEl.tagName === "INPUT" && focusEl.type !== "radio") focusEl.setAttribute("aria-invalid", "true");
      focusEl.focus();
    }
    return false;
  }

  /* ---------- Checks: a step can't be skipped ---------- */
  function check(n) {
    var cur = $(".gf-step[data-step='" + n + "']", gf);
    clearErrors(cur);
    if (n === 1) {
      var role = val("gf-role"), area = picked("gf-area");
      if (!role && !area) return showError("role", document.getElementById("gf-role"));
      if (!role && area === "Other") return showError("roleOther", document.getElementById("gf-role"));
    }
    if (n === 2) {
      if (!picked("gf-level")) return showError("level", $("input[name='gf-level']"));
      var c = document.getElementById("gf-count-in");
      var num = parseInt(c.value, 10);
      if (!(num >= 1)) c.value = "1";
      if (num > 99) c.value = "99";
    }
    if (n === 3) {
      var where = picked("gf-where");
      if (!where) return showError("where", $("input[name='gf-where']"));
      if (where === "Other" && !val("gf-where-other")) return showError("whereOther", document.getElementById("gf-where-other"));
      if (!picked("gf-when")) return showError("when", $("input[name='gf-when']"));
    }
    if (n === 4) {
      var name = document.getElementById("gf-name"), co = document.getElementById("gf-company");
      var em = document.getElementById("gf-email"), ph = document.getElementById("gf-phone");
      var ok = document.getElementById("gf-consent");
      if (!val("gf-name")) return showError("contact", name, t("gf.err.name", "Add your name."));
      if (!val("gf-company")) return showError("contact", co, t("gf.err.company", "Add your company name."));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val("gf-email"))) return showError("contact", em, t("gf.err.email", "Add a work email we can reach, like name@company.com."));
      if (val("gf-phone").replace(/\D/g, "").length < 7) return showError("contact", ph, t("gf.err.phone", "Add a phone number so we can call you."));
      if (!ok.checked) return showError("contact", ok, t("gf.err.consent", "Check the box so we can contact you."));
    }
    return true;
  }

  /* ---------- Moving between steps ---------- */
  function go(n, dir) {
    var from = $(".gf-step[data-step='" + step + "']", gf);
    var to = $(".gf-step[data-step='" + n + "']", gf);
    if (!to) return;
    from.hidden = true;
    to.hidden = false;
    to.classList.remove("gf-in-next", "gf-in-back");
    if (!reduced()) {
      void to.offsetWidth; // restart the animation
      to.classList.add(dir < 0 ? "gf-in-back" : "gf-in-next");
    }
    step = n;
    paint();
    keepInView();
    var q = $(".gf-q", to);
    // Desktop: put the cursor in the first box so typing + Enter just works. Phones: focus the
    // question instead, so the keyboard doesn't jump up over it.
    var first = $("input[type='text'], input[type='email'], input[type='tel']", to);
    var finePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    if (first && finePointer && !first.closest("[hidden]")) first.focus({ preventScroll: true });
    else if (q) q.focus({ preventScroll: true });
  }

  function keepInView() {
    var top = gf.getBoundingClientRect().top;
    var header = document.querySelector(".site-header");
    var off = (header ? header.getBoundingClientRect().height : 60) + 16;
    if (top < off || top > window.innerHeight * 0.6) {
      window.scrollTo({ top: window.pageYOffset + top - off, behavior: reduced() ? "auto" : "smooth" });
    }
  }

  function next() {
    if (sending) return;
    if (!check(step)) return;
    if (step < TOTAL) go(step + 1, 1);
    else send();
  }

  function back() {
    if (sending || step === 1) return;
    clearErrors();
    go(step - 1, -1);
  }

  /* ---------- The summary Pedro sees in the CRM (English, one paragraph) ---------- */
  function summary() {
    var role = val("gf-role"), area = picked("gf-area");
    var where = picked("gf-where");
    if (where === "Other") where = val("gf-where-other") || "Other";
    var n = parseInt(val("gf-count-in"), 10) || 1;
    var parts = [];
    parts.push("Role: " + (role ? role + (area && area !== "Other" ? " (" + area + ")" : "") : area));
    parts.push("Level: " + picked("gf-level"));
    parts.push("How many: " + n);
    parts.push("Where: " + where);
    parts.push("How soon: " + picked("gf-when"));
    parts.push("Best time to call: " + (val("gf-time") || "Any time"));
    parts.push("Filled in " + (lang() === "es" ? "Spanish" : "English") + " (guided form)");
    return parts.join(". ") + ".";
  }

  function fill(name, value) {
    var el = plain.querySelector("[name='" + name + "']");
    if (!el) return;
    if (el.type === "checkbox") el.checked = !!value;
    else el.value = value;
  }

  /* ---------- Send: same Netlify form "company", same fields ---------- */
  function send() {
    sending = true;
    gf.classList.add("is-sending");
    nextBtn.disabled = true;
    paint();
    var role = val("gf-role"), area = picked("gf-area");
    fill("name", val("gf-name"));
    fill("company", val("gf-company"));
    fill("email", val("gf-email"));
    fill("phone", val("gf-phone"));
    fill("roles_needed", role || area);
    fill("notes", summary());
    fill("consent", document.getElementById("gf-consent").checked);
    fill("language", lang());
    fill("bot-field", val("gf-bot"));
    var body = new URLSearchParams(new FormData(plain)).toString();
    fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body })
      .then(function (res) {
        if (!res.ok) throw new Error(String(res.status));
        done();
      })
      .catch(function () {
        sending = false;
        gf.classList.remove("is-sending");
        nextBtn.disabled = false;
        paint();
        showError("send");
      });
  }

  function paintDone() {
    var first = val("gf-name").split(/\s+/)[0];
    var title = document.getElementById("gf-done-title");
    title.textContent = first ? t("gf.done.t", "Got it, {name}.").replace("{name}", first) : t("gf.done.t0", "Got it.");
  }

  function done() {
    sending = false;
    gf.classList.remove("is-sending");
    gf.classList.add("is-done");
    $$(".gf-step, .gf-nav, .gf-alt, .gf-top, .gf-bar", gf).forEach(function (el) { el.hidden = true; });
    var box = document.getElementById("gf-done");
    box.hidden = false;
    if (!reduced()) box.classList.add("gf-in-next");
    paintDone();
    keepInView();
    document.getElementById("gf-done-title").focus({ preventScroll: true });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    gf = document.getElementById("gf");
    plain = document.querySelector("form[name='company']");
    if (!gf || !plain || !window.fetch || !window.URLSearchParams || !window.FormData) return;
    nextBtn = document.getElementById("gf-next");
    backBtn = document.getElementById("gf-back");
    count = document.getElementById("gf-count");

    // Swap: guided form in, plain form out (it stays in the page as the thing we post).
    plain.hidden = true;
    gf.hidden = false;
    gf.classList.add("is-ready");

    nextBtn.addEventListener("click", next);
    backBtn.addEventListener("click", back);

    // Enter moves on (or sends on the last step). Not on buttons/links/select, which handle Enter themselves.
    gf.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" || e.isComposing) return;
      var tag = e.target.tagName;
      if (tag === "BUTTON" || tag === "A" || tag === "SELECT" || tag === "TEXTAREA") return;
      e.preventDefault();
      next();
    });

    // Picking a chip clears that step's error; "Other" place opens the city/state box.
    gf.addEventListener("change", function (e) {
      var el = e.target;
      var set = el.closest(".gf-set");
      if (set && set.classList.contains("is-bad")) clearErrors($(".gf-step:not([hidden])", gf));
      if (el.name === "gf-where") {
        var wrap = document.getElementById("gf-where-other-wrap");
        wrap.hidden = el.value !== "Other";
        if (!wrap.hidden) document.getElementById("gf-where-other").focus();
      }
    });
    // Typing or ticking anything on a step clears that step's error (no stale red text)
    gf.addEventListener("input", function () {
      var cur = $(".gf-step:not([hidden])", gf);
      if (cur && $(".gf-err:not([hidden]), .is-bad", cur)) clearErrors(cur);
    });

    // How many people: − / + buttons
    $$(".gf-step-btn", gf).forEach(function (b) {
      b.addEventListener("click", function () {
        var c = document.getElementById("gf-count-in");
        var n = (parseInt(c.value, 10) || 1) + Number(b.getAttribute("data-count"));
        c.value = String(Math.max(1, Math.min(99, n)));
      });
    });

    // Re-paint the changing lines when the visitor switches EN / ES
    if (window.MutationObserver) {
      new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    paint();
  });
})();
