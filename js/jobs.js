/* Hub Zone — Jobs board.
   Today: reads window.HZ_JOBS (data/jobs.js).
   Later: swap loadJobs() for a fetch to the Hub Zone Data Center API.
   UI text follows the site's EN/ES switch (<html lang>). Job content stays as written. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const T = {
    en: {
      count: (n) => n === 1 ? "1 open job" : `${n} open jobs`,
      allCat: "All job types", allLoc: "All locations", allWork: "Any work style",
      clear: "Clear filters", view: "View job", notPublic: "Not public yet",
      more: (n) => n === 1 ? "Scroll for 1 more job" : `Scroll for ${n} more jobs`,
      empty: "No jobs match that search.", emptyTry: "Clear the filters, or", emptySend: "send us your info",
      today: "Posted today", day: "Posted 1 day ago", days: (n) => `Posted ${n} days ago`, months: (n) => n === 1 ? "Posted 1 month ago" : `Posted ${n} months ago`,
      close: "Close", pay: "Pay", exp: "Experience", industry: "Industry", benefits: "Benefits",
      applyT: "Apply for this job", applyNow: "Apply now", sendInfo: "Send us your info",
      applyNote: "You will apply on our secure application page. Upload your resume or use LinkedIn or Indeed. A Hub Zone recruiter reaches out within 1 business day.",
      applySoon: "Online applications for this job open soon. Send us your info, or call or text (843) 267-5538.",
      apply: "Apply",
      step1: "Step 1: Choose how to apply", step2: "Step 2: Talk with a recruiter",
      optA: "Quick apply", optAsub: "No resume needed. 30 seconds.",
      optB: "Apply with your resume", optBsub: "Upload it securely, or use LinkedIn.", optBsoon: "Resume upload for this job opens soon. Use quick apply for now.",
      fName: "Full name", fEmail: "Email", fPhone: "Phone", fTime: "Best time to call (optional)",
      fConsent: "I agree that Hub Zone can contact me about this and similar jobs.",
      send: "Send my application", sending: "Sending…",
      err: "Something went wrong. Please call or text (843) 267-5538, or try again.",
      done: "Got it! Your application for this job is in.",
      bookT: "Pick a time to talk", bookP: "Choose a time that works for you and a Hub Zone recruiter will call you.", bookBtn: "Book a call",
      callT: "We'll call you", callP: "A Hub Zone recruiter will call or email you within 1 business day. Need us sooner? Call or text (843) 267-5538, every day 7:00 AM – 9:00 PM.",
      jobType: { "Full-time": "Full-time", "Part-time": "Part-time", "Contract": "Contract" },
      work: { "On-site": "On-site", "Hybrid": "Hybrid", "Remote": "Remote" },
      cats: {}
    },
    es: {
      count: (n) => n === 1 ? "1 empleo abierto" : `${n} empleos abiertos`,
      allCat: "Todos los tipos", allLoc: "Todas las ubicaciones", allWork: "Cualquier modalidad",
      clear: "Borrar filtros", view: "Ver empleo", notPublic: "Aún no público",
      more: (n) => n === 1 ? "Deslice para ver 1 empleo más" : `Deslice para ver ${n} empleos más`,
      empty: "Ningún empleo coincide con esa búsqueda.", emptyTry: "Borre los filtros, o", emptySend: "envíenos sus datos",
      today: "Publicado hoy", day: "Publicado hace 1 día", days: (n) => `Publicado hace ${n} días`, months: (n) => n === 1 ? "Publicado hace 1 mes" : `Publicado hace ${n} meses`,
      close: "Cerrar", pay: "Salario", exp: "Experiencia", industry: "Industria", benefits: "Beneficios",
      applyT: "Solicite este empleo", applyNow: "Solicitar ahora", sendInfo: "Envíenos sus datos",
      applyNote: "Solicitará en nuestra página segura. Suba su currículum o use LinkedIn o Indeed. Un reclutador de Hub Zone le contacta en 1 día laborable.",
      applySoon: "Las solicitudes en línea para este empleo abren pronto. Envíenos sus datos, o llame o envíe texto al (843) 267-5538.",
      apply: "Solicitar",
      step1: "Paso 1: Elija cómo solicitar", step2: "Paso 2: Hable con un reclutador",
      optA: "Solicitud rápida", optAsub: "No necesita currículum. 30 segundos.",
      optB: "Solicitar con su currículum", optBsub: "Súbalo de forma segura, o use LinkedIn.", optBsoon: "La subida de currículum para este empleo abre pronto. Use la solicitud rápida por ahora.",
      fName: "Nombre completo", fEmail: "Correo electrónico", fPhone: "Teléfono", fTime: "Mejor hora para llamarle (opcional)",
      fConsent: "Acepto que Hub Zone me contacte sobre este y otros empleos similares.",
      send: "Enviar mi solicitud", sending: "Enviando…",
      err: "Algo salió mal. Llame o envíe texto al (843) 267-5538, o intente de nuevo.",
      done: "¡Listo! Recibimos su solicitud para este empleo.",
      bookT: "Escoja una hora para hablar", bookP: "Escoja la hora que le convenga y un reclutador de Hub Zone le llamará.", bookBtn: "Reservar llamada",
      callT: "Le llamaremos", callP: "Un reclutador de Hub Zone le llamará o escribirá en 1 día laborable. ¿Lo necesita antes? Llame o envíe texto al (843) 267-5538, todos los días de 7:00 AM a 9:00 PM.",
      jobType: { "Full-time": "Tiempo completo", "Part-time": "Medio tiempo", "Contract": "Contrato" },
      work: { "On-site": "Presencial", "Hybrid": "Híbrido", "Remote": "Remoto" },
      cats: { "Accounting & Finance": "Contabilidad y Finanzas", "Engineering": "Ingeniería", "Sales": "Ventas", "Information Technology": "Tecnología (IT)", "Human Resources": "Recursos Humanos" }
    }
  };
  const lang = () => (document.documentElement.lang === "es" ? "es" : "en");
  const t = () => T[lang()];
  const tr = (map, v) => (map && map[v]) || v;
  // Job content in the picked language: Spanish fields from data/jobs-es.js, English for anything missing.
  const inLang = (j) => (lang() === "es" && window.HZ_JOBS_ES && window.HZ_JOBS_ES[j.id]) ? { ...j, ...window.HZ_JOBS_ES[j.id] } : j;

  async function loadJobs() {
    return (window.HZ_JOBS || []).filter((j) => j.status === "open").sort((a, b) => b.postedAt.localeCompare(a.postedAt));
  }

  function ago(d) {
    const days = Math.max(0, Math.round((Date.now() - new Date(d + "T12:00:00")) / 864e5));
    const L = t();
    if (days === 0) return L.today;
    if (days === 1) return L.day;
    if (days < 30) return L.days(days);
    return L.months(Math.max(1, Math.round(days / 30)));
  }

  let jobs = [];
  let openId = null;
  const els = {};

  function fillSelect(sel, values, label, map) {
    const keep = sel.value;
    sel.innerHTML = `<option value="">${esc(label)}</option>` +
      [...new Set(values.filter(Boolean))].sort().map((v) => `<option value="${esc(v)}">${esc(tr(map, v))}</option>`).join("");
    sel.value = keep;
  }

  function fillFilters() {
    const L = t();
    fillSelect(els.cat, jobs.map((j) => j.category), L.allCat, L.cats);
    fillSelect(els.loc, jobs.map((j) => j.city), L.allLoc);
    els.clear.textContent = L.clear;
  }

  const filtersOn = () => !!(els.q.value.trim() || els.cat.value || els.loc.value);

  function chips(j) {
    const L = t();
    return `<span class="chips"><span class="chip">${esc(j.city)}, ${esc(j.region)}</span><span class="chip">${esc(tr(L.jobType, j.workType))}</span>${j.workplace ? `<span class="chip plain">${esc(tr(L.work, j.workplace))}</span>` : ""}</span>`;
  }

  function render(keepScroll) {
    const L = t();
    const q = els.q.value.trim().toLowerCase();
    const cat = els.cat.value, loc = els.loc.value;
    const list = jobs.filter((j) =>
      (!q || [j, inLang(j)].map((x) => [x.title, x.summary, x.category, tr(L.cats, x.category), x.industry, x.city].join(" ")).join(" ").toLowerCase().includes(q)) &&
      (!cat || j.category === cat) && (!loc || j.city === loc));
    els.count.textContent = L.count(list.length);
    els.clear.hidden = !filtersOn();
    els.grid.innerHTML = list.length ? list.map(inLang).map((j) => `
      <button class="job-card" type="button" data-id="${esc(j.id)}">
        <span class="card-top"><span class="cat">${esc(tr(L.cats, j.category))}</span></span>
        <h3>${esc(j.title)}</h3>
        <p class="sum">${esc(j.summary)}</p>
        ${chips(j)}
        <span class="foot"><span>${esc(ago(j.postedAt))}</span><span class="go">${esc(L.view)} <span aria-hidden="true">→</span></span></span>
      </button>`).join("")
      : `<div class="jobs-empty"><p><strong>${esc(L.empty)}</strong></p><p>${esc(L.emptyTry)} <a href="#send-info">${esc(L.emptySend)}</a>.</p></div>`;
    if (!keepScroll) els.grid.scrollTop = 0;
    updateMore();
  }

  // Scrolling list: show the fade + "Scroll for N more jobs" only while jobs are hidden below.
  function updateMore() {
    if (!els.more) return;
    const g = els.grid;
    const left = g.scrollHeight - g.scrollTop - g.clientHeight;
    const hasMore = left > 8;
    if (els.scroll) els.scroll.classList.toggle("has-more", hasMore);
    if (!hasMore) { els.more.hidden = true; return; }
    const bottom = g.getBoundingClientRect().bottom;
    // Jobs still mostly out of view (more than a third hidden below the bottom edge).
    const below = [...g.querySelectorAll(".job-card")].filter((c) => { const r = c.getBoundingClientRect(); return r.bottom - bottom > r.height / 3; }).length;
    if (!below) { els.more.hidden = true; return; }
    els.more.innerHTML = `${esc(t().more(below))} <span class="arr" aria-hidden="true">↓</span>`;
    els.more.hidden = false;
  }

  function open(id, push = true) {
    const j = jobs.find((x) => x.id === id);
    if (!j) return;
    const L = t();
    openId = id;
    const J = inLang(j);
    const body = J.description.map((s) => `<h3>${esc(s.h)}</h3>` +
      (s.p || []).map((p) => `<p>${esc(p)}</p>`).join("") +
      (s.list ? `<ul>${s.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>` : "")).join("");
    els.panel.innerHTML = `
      <div class="panel-top"><span class="cat">${esc(tr(L.cats, J.category))}</span><button class="close" type="button" data-close>${esc(L.close)} <span aria-hidden="true">✕</span></button></div>
      <h2 id="job-title">${esc(J.title)}</h2>
      ${chips(j)}
      <div class="facts">
        ${[[L.pay, J.salaryText], [L.exp, J.experienceYears], [L.industry, J.industry], [L.benefits, (J.benefits || []).join(", ")]].filter(([, v]) => v).map(([k, v]) => `<div class="fact"><b>${esc(k)}</b>${esc(v)}</div>`).join("")}
      </div>
      <a class="btn btn-primary apply-btn" href="#apply-box" data-jump>${esc(L.apply)} <span aria-hidden="true">↓</span></a>
      ${body}
      ${applyBox(j, L)}`;
    if (els.drawer.hidden) {
      els.drawer.hidden = false;
      document.body.style.overflow = "hidden";
      els.panel.scrollTop = 0;
      $(".close", els.panel).focus();
    }
    if (push) history.replaceState(null, "", "#" + j.id);
  }

  // Pedro's booking page (Google Calendar appointment schedule). Empty = show "we'll call you" instead.
  // Set = a "Book a call" button that opens book-a-call.html (new tab, so a half-filled application isn't lost).
  // Set it once in js/main.js (HZ_BOOKING_URL).
  const BOOKING_URL = window.HZ_BOOKING_URL || "";

  // Apply flow (Pedro, 2026-11-29):
  // Step 1: quick apply (short form, no resume → Netlify form "quick-apply" → email to Pedro)
  //         OR resume (the job's secure PCR page; resume/LinkedIn go straight into PCR).
  // Step 2: talk with a recruiter (book a call, or we call you within 1 business day).
  function applyBox(j, L) {
    const resume = j.applyUrl
      ? `<a class="apply-opt" href="${esc(j.applyUrl)}" target="_blank" rel="noopener"><b>${esc(L.optB)} <span aria-hidden="true">↗</span></b><span>${esc(L.optBsub)}</span></a>`
      : `<div class="apply-opt is-off"><b>${esc(L.optB)}</b><span>${esc(L.optBsoon)}</span></div>`;
    return `
      <div class="apply" id="apply-box">
        <h3>${esc(L.applyT)}</h3>
        <p class="apply-step">${esc(L.step1)}</p>
        <div class="apply-opts">
          <button class="apply-opt is-main" type="button" data-quick aria-expanded="false" aria-controls="quick-form"><b>${esc(L.optA)}</b><span>${esc(L.optAsub)}</span></button>
          ${resume}
        </div>
        <form class="quick-form" id="quick-form" name="quick-apply" hidden novalidate>
          <input type="hidden" name="form-name" value="quick-apply">
          <input type="hidden" name="job_id" value="${esc(j.id)}">
          <input type="hidden" name="job_title" value="${esc(j.title + " (" + j.city + ", " + j.region + ")")}">
          <input type="hidden" name="language" value="${lang()}">
          <p class="hidden-field"><label>Don't fill this out: <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
          <label>${esc(L.fName)}<input name="name" type="text" autocomplete="name" required></label>
          <div class="row">
            <label>${esc(L.fPhone)}<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>
            <label>${esc(L.fEmail)}<input name="email" type="email" autocomplete="email" inputmode="email" required></label>
          </div>
          <label>${esc(L.fTime)}<input name="best_time" type="text"></label>
          <label class="consent"><input name="consent" type="checkbox" value="yes" required> <span>${esc(L.fConsent)}</span></label>
          <p class="form-err" role="alert" hidden>${esc(L.err)}</p>
          <button class="btn btn-primary" type="submit">${esc(L.send)}</button>
        </form>
        <div class="apply-step2">
          <p class="apply-step">${esc(L.step2)}</p>
          ${talkBlock(L)}
        </div>
      </div>`;
  }

  function talkBlock(L) {
    return BOOKING_URL
      ? `<p class="note">${esc(L.bookP)}</p><a class="btn btn-ghost apply-btn" href="book-a-call.html" target="_blank" rel="noopener">${esc(L.bookBtn)} <span aria-hidden="true">↗</span></a>`
      : `<p class="note">${esc(L.callP)}</p>`;
  }

  async function sendQuick(form) {
    const L = t();
    const err = $(".form-err", form);
    err.hidden = true;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const btn = $("button[type=submit]", form);
    btn.disabled = true; btn.textContent = L.sending;
    try {
      const res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(form)).toString() });
      if (!res.ok) throw new Error(res.status);
      const box = form.closest(".apply");
      box.innerHTML = `<div class="apply-done">${esc(L.done)}</div>
        <p class="apply-step">${esc(L.step2)}</p>
        <h3>${esc(BOOKING_URL ? L.bookT : L.callT)}</h3>${talkBlock(L)}`;
      box.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) {
      err.hidden = false; btn.disabled = false; btn.textContent = L.send;
    }
  }

  function close() {
    els.drawer.hidden = true;
    openId = null;
    document.body.style.overflow = "";
    history.replaceState(null, "", location.pathname + location.search);
    const card = els.grid.querySelector(".job-card");
    if (card) card.focus({ preventScroll: true });
  }

  document.addEventListener("DOMContentLoaded", async () => {
    ["q", "cat", "loc", "grid", "count", "drawer", "panel", "clear", "scroll", "more"].forEach((k) => (els[k] = document.getElementById("jobs-" + k)));
    if (!els.grid) return;
    jobs = await loadJobs();
    fillFilters();
    ["input", "change"].forEach((ev) => [els.q, els.cat, els.loc].forEach((el) => el.addEventListener(ev, () => render())));
    let raf = 0;
    const onMove = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(updateMore); };
    els.grid.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    if (els.more) els.more.addEventListener("click", () => els.grid.scrollBy({ top: Math.round(els.grid.clientHeight * 0.8), behavior: "smooth" }));
    els.clear.addEventListener("click", () => { els.q.value = ""; els.cat.value = ""; els.loc.value = ""; render(); els.q.focus(); });
    els.grid.addEventListener("click", (e) => { const c = e.target.closest(".job-card"); if (c) open(c.dataset.id); });
    els.drawer.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]") || e.target.matches(".scrim")) return close();
      const jump = e.target.closest("[data-jump]");
      if (jump) { e.preventDefault(); $("#apply-box", els.panel).scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      const quick = e.target.closest("[data-quick]");
      if (quick) {
        const f = $("#quick-form", els.panel);
        f.hidden = !f.hidden; quick.setAttribute("aria-expanded", String(!f.hidden));
        if (!f.hidden) $("input[name=name]", f).focus();
      }
    });
    els.drawer.addEventListener("submit", (e) => { if (e.target.matches(".quick-form")) { e.preventDefault(); sendQuick(e.target); } });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !els.drawer.hidden) close(); });
    // Re-draw UI text when the EN/ES switch changes <html lang>.
    new MutationObserver(() => { fillFilters(); render(true); if (openId) open(openId, false); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    render();
    if (location.hash && location.hash.startsWith("#HZ-")) open(location.hash.slice(1), false);
  });
})();
