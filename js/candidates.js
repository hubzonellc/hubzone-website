/* Hub Zone — Top Candidates on Hire Talent (2026-11-29).
   Reads window.HZ_CANDIDATES (data/candidates.js). Employers tap "Request an intro" →
   short form → Netlify form "candidate-intro" → email to Pedro, who sets up the meeting. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lang = () => (document.documentElement.lang === "es" ? "es" : "en");
  const T = {
    en: {
      eyebrow: "Ready now", title: "Top candidates available", lede: "Pre-screened professionals Pedro has personally interviewed. Names stay private until you request an intro.",
      sample: "Example profiles. Real candidates coming soon.",
      yrs: (n) => `${n} years`, langs: "Languages", avail: "Start", req: "Request an intro",
      fTitle: (r) => `Request an intro: ${r}`, fName: "Your name", fCompany: "Company", fEmail: "Work email", fPhone: "Phone", fNotes: "Anything we should know? (optional)",
      send: "Send request", sending: "Sending…", cancel: "Cancel",
      done: "Thanks! Pedro will reach out within 1 business day to set up the conversation.",
      err: "Something went wrong. Please call (843) 267-5538, or try again.",
      none: "No profiles right now. Tell us what you need above and we'll find them."
    },
    es: {
      eyebrow: "Listos ahora", title: "Candidatos destacados disponibles", lede: "Profesionales evaluados y entrevistados personalmente por Pedro. Los nombres se mantienen privados hasta que pida una presentación.",
      sample: "Perfiles de ejemplo. Candidatos reales muy pronto.",
      yrs: (n) => `${n} años`, langs: "Idiomas", avail: "Comienza", req: "Pedir una presentación",
      fTitle: (r) => `Pedir una presentación: ${r}`, fName: "Su nombre", fCompany: "Empresa", fEmail: "Correo de trabajo", fPhone: "Teléfono", fNotes: "¿Algo que debamos saber? (opcional)",
      send: "Enviar solicitud", sending: "Enviando…", cancel: "Cancelar",
      done: "¡Gracias! Pedro le contactará en 1 día laborable para coordinar la conversación.",
      err: "Algo salió mal. Llame al (843) 267-5538, o intente de nuevo.",
      none: "No hay perfiles en este momento. Cuéntenos arriba lo que necesita y los buscamos."
    }
  };
  const L = () => T[lang()];
  const pick = (v) => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang()] ?? v.en) : v;

  let root, list = [], openFor = null;

  function render() {
    const l = L();
    $(".tc-eyebrow", root).textContent = l.eyebrow;
    $(".tc-title", root).textContent = l.title;
    $(".tc-lede", root).textContent = l.lede;
    const flag = $(".tc-sample", root);
    flag.hidden = !list.some((c) => c.sample);
    flag.textContent = l.sample;
    $(".tc-grid", root).innerHTML = list.length ? list.map((c) => `
      <article class="tc-card">
        <div class="tc-head"><span class="tc-avatar" aria-hidden="true">${esc(c.initial.replace(".", ""))}</span>
          <div><h3>${esc(pick(c.role))}</h3><p class="tc-meta">${esc(c.initial)} · ${esc(l.yrs(c.years))} · ${esc(pick(c.area))}</p></div></div>
        <p class="tc-sum">${esc(pick(c.summary))}</p>
        <ul class="tc-skills">${pick(c.skills).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        <dl class="tc-facts"><div><dt>${esc(l.langs)}</dt><dd>${esc(pick(c.languages))}</dd></div><div><dt>${esc(l.avail)}</dt><dd>${esc(pick(c.available))}</dd></div></dl>
        <button class="btn btn-primary tc-req" type="button" data-id="${esc(c.id)}">${esc(l.req)}</button>
        <div class="tc-form-slot" data-slot="${esc(c.id)}"></div>
      </article>`).join("") : `<p class="tc-none">${esc(l.none)}</p>`;
    if (openFor) openForm(openFor);
  }

  function openForm(id) {
    const c = list.find((x) => x.id === id); if (!c) return;
    const l = L();
    root.querySelectorAll(".tc-form-slot").forEach((s) => (s.innerHTML = ""));
    openFor = id;
    const slot = $(`[data-slot="${id}"]`, root);
    slot.innerHTML = `
      <form class="tc-form" novalidate>
        <p class="tc-ftitle">${esc(l.fTitle(pick(c.role)))}</p>
        <input type="hidden" name="form-name" value="candidate-intro">
        <input type="hidden" name="candidate_id" value="${esc(c.id)}">
        <input type="hidden" name="candidate_role" value="${esc(c.role.en + " · " + c.initial + " · " + c.years + " yrs")}">
        <input type="hidden" name="language" value="${lang()}">
        <p class="hidden-field"><label>Don't fill this out: <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
        <label>${esc(l.fName)}<input name="name" autocomplete="name" required></label>
        <label>${esc(l.fCompany)}<input name="company" autocomplete="organization" required></label>
        <label>${esc(l.fEmail)}<input name="email" type="email" autocomplete="email" inputmode="email" required></label>
        <label>${esc(l.fPhone)}<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>
        <label>${esc(l.fNotes)}<textarea name="notes" rows="2"></textarea></label>
        <p class="form-err" role="alert" hidden>${esc(l.err)}</p>
        <div class="tc-actions"><button class="btn btn-primary" type="submit">${esc(l.send)}</button><button class="btn btn-ghost" type="button" data-cancel>${esc(l.cancel)}</button></div>
      </form>`;
    $("input[name=name]", slot).focus();
  }

  async function send(form) {
    const l = L(), err = $(".form-err", form);
    err.hidden = true;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const btn = $("button[type=submit]", form);
    btn.disabled = true; btn.textContent = l.sending;
    try {
      const res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(form)).toString() });
      if (!res.ok) throw new Error(res.status);
      openFor = null;
      form.parentElement.innerHTML = `<div class="tc-done">${esc(l.done)}</div>`;
    } catch (e) { err.hidden = false; btn.disabled = false; btn.textContent = l.send; }
  }

  document.addEventListener("DOMContentLoaded", () => {
    root = document.getElementById("top-candidates");
    if (!root) return;
    list = window.HZ_CANDIDATES || [];
    // Only show on the live site once there is at least one real (non-sample) candidate.
    // Example cards show only on a local preview (localhost).
    const preview = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    if (!preview) list = list.filter((c) => !c.sample);
    if (!list.length) return;
    root.hidden = false;
    root.addEventListener("click", (e) => {
      const b = e.target.closest(".tc-req"); if (b) return openForm(b.dataset.id);
      if (e.target.closest("[data-cancel]")) { openFor = null; e.target.closest(".tc-form-slot").innerHTML = ""; }
    });
    root.addEventListener("submit", (e) => { if (e.target.matches(".tc-form")) { e.preventDefault(); send(e.target); } });
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    render();
  });
})();
