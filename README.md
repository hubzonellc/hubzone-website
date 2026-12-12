# Hub Zone Staffing website (v1, 2026-11-24)

Plain HTML + `css/styles.css` + `js/main.js` + `js/i18n.js`. No build step. Drag this folder into Netlify to deploy.

## Files
- Pages: `index.html`, `find-a-job.html`, `hire-talent.html`, `services.html`, `about.html`, `contact.html`, `privacy.html`, `terms.html`, `thank-you.html`
- `assets/`: logo SVGs (light + dark), favicon (`hubzone-icon.svg`), app icon
- `js/i18n.js`: all Spanish text, keyed by the `data-i18n="…"` attribute on each element. English lives in the HTML. To change a sentence, edit it in both places.
- `js/main.js`: EN/ES switch (saved in the browser), mobile menu, "Add more (optional)" toggle, resume file name + 8 MB check.

## Swap teal for gold (wolf brand)
Change the 4 `--accent*` values at the top of `css/styles.css` (example gold values are in the comment there).

## Forms (Netlify Forms)
- `candidate` (Find a Job, with resume upload), `company` (Hire Talent), `contact` (Contact). All redirect to `thank-you.html`.
- Each form sends a hidden `language` field (en/es) so the recruiter knows which language to reply in.
- After first deploy: Netlify → Forms → enable form detection, then add an email notification to privera@hubzonellc.com.
- ⚠️ Check Netlify's current free-plan limits on form submissions and **file upload storage** before launch. Resumes can use that up fast. Backup plan: make resume optional (it already is) and ask for it by email.

## Placeholders to fill (search the HTML for `placeholder`)
1. Founder headshot (home + about) → add as `assets/founder.jpg` and replace the dashed box.
2. Founder full name + title (about).
3. Founder story in his own words (home) and short bio (about).
4. Open roles list (find-a-job).
5. Social links: 6 icons in every footer use `href="#"` (Facebook, Instagram, YouTube, X, LinkedIn, TikTok).
6. Privacy Policy + Terms are drafts: lawyer review needed. Cookie Policy + Accessibility pages not built yet.
7. Job type dropdown categories (find-a-job) are a best guess: confirm with him.
8. No testimonials on purpose: add only real ones, with permission.

## v2 DRAFT home page (2026-12-11, not live)
New positioning: "Bilingual finance and accounting recruiters". Only `index.html` was rebuilt; look, header and footer are the same.
- **Photos:** drop these into `assets/photos/` (exact names): `hero.jpg`, `role-accountant.jpg`, `role-auditor.jpg`, `role-analyst.jpg`, `role-manager.jpg`, `carolinas.jpg`, `san-juan.jpg`. Any size; they are cropped to fit. A missing file shows a navy/teal panel instead. After adding them, check each `alt` text (and its `v2.alt.*` Spanish) matches the real picture. Photos are illustrative scenes, never clients, candidates or staff.
- **Booking link:** see "Polish pass + booking page" at the bottom (this changed on 12/11: buttons now open `book-a-call.html`).
- **Open jobs on home:** `js/home.js` shows the 3 newest `status: "open"` jobs from `data/jobs.js` (+ `data/jobs-es.js`). Nothing to update by hand.
- **Spanish:** new strings use `v2.*` keys at the bottom of `js/i18n.js`.
- **Waiting on Pedro** (search the HTML for `TODO`): Hub Zone track record (stats strip shows the founder's career numbers, labeled as his), fee model ("How we charge" card + FAQ + FAQ schema in `<head>`), booking link.
- **Schema:** `EmploymentAgency` + `FAQPage` JSON-LD in the `<head>` of `index.html`. If a FAQ answer changes, change it in the schema too.

## v3 DRAFT home page: "choose your path" (2026-12-11, not live)
The home page now opens on a full-screen choice, then shows one side at a time in tabs. Only `index.html`, `css/styles.css` (v3 block at the end), `js/home.js` (second block) and `js/i18n.js` (`v3.*` keys) changed.
- **The gate:** two big photo panels, "I'm Hiring" (`assets/photos/hiring.jpg`) and "I'm Looking for Work" (`assets/photos/seeking.jpg`). On a computer the side you point at widens and brightens; on a phone they stack, half the screen each. The home header is slim (logo, EN/ES, Menu) on every screen size; other pages keep the full menu.
- **The tabs:** picking a side opens `For Companies | For Job Seekers` below the gate and scrolls to it. The tab bar stays pinned under the header. The choice is saved in the browser (`hz-path`) and in the address: `index.html#hiring` and `index.html#jobs` open straight on that tab (good for ads and emails). Arrow keys, Home and End move between tabs.
- **Below both tabs:** founder, North Carolina / South Carolina / Puerto Rico tiles, footer.
- **FAQ:** each tab has its own questions. The `FAQPage` schema in `<head>` lists all 7 once; change an answer in both places.
- **Still waiting on Pedro** (search `TODO`): track record, fee model, booking link. Same as v2.
- **Without JavaScript** both sides simply show one after the other.

## Polish pass + booking page + easier navigation (2026-12-11, not live)
Full punch list: vault note `Projects/Hub Zone Brand/Site Polish 2026-12-11.md`.
- **New page `book-a-call.html`** (EN + ES). Every "Book a call" button (`data-book`) on every page opens it, in the same tab.
  - **The booking link lives in one place:** `BOOKING_URL` at the top of `js/main.js` (Pedro's Google Calendar appointment schedule; the comment there says where to copy it from).
  - Link set → the page shows Google's booking calendar inside the page (the link + `?gv=true`, the same thing Google's "website embed" does) plus an "Open the booking page" backup link.
  - Link empty → the page shows a short **Request a call** form (Netlify form `call-request` → `thank-you.html`) and says online booking is coming soon. The form is plain HTML in the page, so Netlify detects it. After the first deploy, add an email notification for `call-request` like the other forms.
- **Home navigation (Carlos, 12/11):** nothing is sticky except the slim site header (64px computer, 56px phone). The "For Companies | For Job Seekers" switch sits in the page above the hero, with a "← Start over" button. The logo, "Start over" and the browser Back button all bring the gate back without reloading. Once a side is picked the home header shows the full menu like every other page; on the gate it stays minimal. Each side ends with a link to the other side. `js/home.js` never scrolls the page except one jump to the top when a side opens.
- **Header (all pages):** Home, Find a Job, Hire Talent, Services, About, Contact + a "Book a call" button. It turns into the Menu button below 1140px wide.
- **Photos:** For Companies hero = `assets/photos/hero-desk.jpg`; booking page = `assets/photos/meeting.jpg`. No people in either. `hero.jpg`, `hiring.jpg`, `seeking.jpg`, `founder.jpg`, `founder-2.jpg`, `founder-crop.jpg` are no longer used by any page (kept on disk).
- **Copy:** every page says "North Carolina, South Carolina and Puerto Rico" and "bilingual finance and accounting recruiters".
- **Still waiting on Pedro** (search `TODO`): how we charge; confirm job seekers never pay. Before launch also swap the example profiles in `data/candidates.js` (they show on Hire Talent, marked "Example profiles").
- **Forms on Netlify:** `candidate`, `company`, `contact`, `quick-apply`, `candidate-intro`, `call-request`.
