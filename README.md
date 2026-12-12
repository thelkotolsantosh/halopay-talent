# HaloPay Talent Resource — Static Corporate Website

**Website:** `https://talent.halopay.in`  
**Parent Brand:** HaloPay  
**Division:** Talent Resource  
**Tagline:** *Connecting Global Opportunities with Indian Talent.*

A responsive, static B2B international recruitment and overseas workforce sourcing website built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**.

---

## Features & Architecture

- **12-Section Corporate Homepage:** Sticky responsive navigation, editorial hero with clearly labelled developing pipeline metrics, interactive India → Europe sourcing corridor map, five European country cards (**Germany, Czech Republic, Serbia, Italy, Malta**), six industry sectors with **Skilled / Semi-Skilled / Entry-Level** tier filtering, 10 employer sourcing capabilities, 6-step recruitment workflow timeline, 9-module Candidate Preparation Program, Employer Enquiry form, Candidate Registration form, About & Values, Partnership CTA, and Contact directory.
- **Dedicated Country Guides (`#/countries/<slug>`):** Full breakdowns for Germany, Czech Republic, Serbia, Italy, and Malta covering industries, job categories, candidate requirements, language expectations, English-speaking opportunities, work permits/visas, employer sponsorship, and candidate preparation.
- **Legal, Trust & Compliance Pages (`#/legal/<slug>`):** Privacy Policy, Terms & Conditions, Candidate Consent Policy, and Recruitment Disclaimer & Ethical Compliance.
- **Honest Static Form Handling:** In the static release, forms validate inputs client-side, never fabricate storage or success confirmations, never collect passport scans/Aadhaar/PAN, and format clean email dispatches (`partnerships@halopay.in` / `talent@halopay.in`) with clipboard copy. Backend API endpoints can be enabled cleanly via `.env` variables when ready.
- **SEO & Static Readiness:** Semantic HTML, dynamic per-view titles/meta descriptions, Open Graph & Twitter Card tags, JSON-LD `EmploymentAgency` schema, `public/robots.txt`, `public/sitemap.xml`, and `public/CNAME`.

---

## Local Installation & Development

### Prerequisites
- Node.js 20+ and npm

### Install Dependencies
```bash
npm install
```

### Start Local Development Server
```bash
npm run dev
```

### Build Production Static Site
```bash
npm run build
```
The compiled static bundle is generated in `dist/`.

### Preview Production Build Locally
```bash
npm run preview
```

---

## Connecting a Future Form Backend (Optional)

Copy `.env.example` to `.env` and configure HTTPS endpoints when your backend or form-processing service is ready:

```env
VITE_EMPLOYER_FORM_ENDPOINT=https://api.halopay.in/v1/talent/employer-enquiry
VITE_CANDIDATE_FORM_ENDPOINT=https://api.halopay.in/v1/talent/candidate-registration
```

When configured, `src/services/formSubmission.ts` sends JSON payloads via `fetch` POST and confirms submission **only** after an HTTP 2xx server response.

---

## Deployment to `talent.halopay.in`

### Option A: Hostinger Shared / Static Hosting
1. Run `npm run build`.
2. Open Hostinger hPanel → **Files** → **File Manager**.
3. Navigate to `domains/halopay.in/public_html/talent/` (or your configured subdomain root).
4. Upload all files inside `dist/` (`index.html`, `assets/`, `images/`, `favicon.svg`, `robots.txt`, `sitemap.xml`).

### Option B: GitHub Pages (Custom Domain `talent.halopay.in`)
1. Push this repository to GitHub (or deploy `dist/` to the `gh-pages` branch).
2. `public/CNAME` is pre-configured with `talent.halopay.in` and automatically copied into `dist/CNAME`.
3. In your DNS provider, point a `CNAME` record for `talent` to `<your-github-username>.github.io`.
4. In GitHub repository **Settings → Pages**, verify custom domain `talent.halopay.in` and enable **Enforce HTTPS**.
