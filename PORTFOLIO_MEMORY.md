# Portfolio Memory & Handoff Context (Read This First)

This file preserves the full context of **Nitin Borade's Portfolio Website** so any future session or AI agent can immediately understand, edit, regenerate resumes, and redeploy without losing context.

---

## 1. Live URLs & Local Paths
- **Live Portfolio URL:** https://nitinborade.github.io/ *(GitHub Pages, `main` branch, `/ (root)`, Enforce HTTPS enabled)*
- **GitHub Repository:** https://github.com/nitinborade/nitinborade.github.io *(Public)*
- **GitHub Profile:** https://github.com/nitinborade *(Other repos: `ride-auto-accept` private Kotlin, `HMSCI` private PHP, `todolist` public)*
- **Local Portfolio Folder:** `C:\Users\nitin\.gemini\antigravity\scratch\nitin-portfolio`
- **Linked Job-Switch RAG & Resume Folder:** `C:\Users\nitin\.gemini\antigravity\scratch\job-switch-agent`

---

## 2. Portfolio Architecture & Design Decisions
- **Stack:** Pure static **HTML5 + CSS3 + Vanilla JavaScript** (zero build tools/frameworks; deploys directly to GitHub Pages).
- **Theme:** **Modern Dark + Light Theme Toggle** (`data-theme="dark"` / `"light"`, persisted in `localStorage` key `nb-theme`, defaulting to system preference).
- **Section Sequence (Senior-First Order — Explicitly Requested by Nitin):**
  1. **Navbar:** `<NB /> Nitin Borade` | `Experience` · `Case Studies` · `Skills` · `Education` · `Contact` | Theme Toggle + `Resume PDF` button
  2. **Hero:** Status pill (`Open to Senior Angular · PHP · Full-Stack Roles`), headline, 7.5+ yrs summary, CTAs (`View Experience`, `Download Resume`, `Copy Email`, `LinkedIn ↗`, `GitHub ↗`), and `engineering-snapshot.json` card (`400+` Golf Courses, `100+` Client Iframes, `10+` Angular Modules, `7.5+ yrs`).
  3. **Recruiter Role Focus Switcher:** `All Full-Stack` | `Angular / Frontend` | `PHP / Backend` — dynamically updates summary text and highlights/dims matching cards, experience blocks, and skills.
  4. **Work Experience (`#experience`):**
     - **Define Labs Pvt Ltd** (*Aug 2021 – Present · Pune · Remote*), split into:
       - *Jan 2025 – Present:* Angular 10→15 upgrade, reusable base components across 10+ POS modules (Club Caddie), 3-person team lead (2 devs, 1 QA), GitHub Copilot & Claude Code (~20–40% sprint speed-up), Ubuntu deployments.
       - *Aug 2021 – Dec 2024:* PHP booking-engine API manager (400+ courses, 100+ iframe sites), **Reserve with Google ("Book online" redirect)** integration for **Club Caddie** business profiles, ASP.NET Web API real-time sync, PHP (CodeIgniter) member portal.
     - **R & R Trading Solutions** (*Jun 2019 – Jul 2021 · Thane · Hybrid*): Centralized PHP systems for Maharashtra Forest Dept (CCF Pune, 5 divisions & RFOs) and Social Welfare (Samaj Kalyan, Konkan Bhavan).
  5. **Case Studies & Production Systems (`#projects`):** Interactive cards + **View Architecture** modal (`script.js`) in explicit order:
     - **SwitchLyx — Personal AI Career & Job-Switch Assistant** (AI-built case study: Kotlin Android + Gemini API + Google Apps Script + Google Sheets DB, Sheet-driven parallel job scanner, zero-waste caching, GitHub Actions CI/CD)
     - **QuickPick — Driver Assistant App & Serverless Admin Platform** (AI-built case study: Kotlin Android app + EN/HI/MR driver UX + Google Apps Script & Google Sheets serverless backend/admin + GitHub Actions CI/CD; **strict rule:** never mention accessibility/ADB/daemon or third-party ride app names publicly)
     - Hospital Management System (Freelance, PHP CodeIgniter, MySQL)
     - Enterprise Golf Web POS & Booking Engine (Club Caddie)
     - Mock Test Portal (Angular, NestJS, Node.js, MySQL, Razorpay)
     - Government Hierarchical Tracking Systems (CCF Pune & Samaj Kalyan)
  6. **Technical Skills (`#skills`):** Categorized pills (including `Google Antigravity` alongside `GitHub Copilot` and `Claude Code`) + 9 Passed LinkedIn Skill Assessments (`PHP`, `AWS`, `Core PHP`, `HTML`, `CSS`, `JavaScript`, `MySQL`, `Git`, `jQuery`).
  7. **Education (`#education`):** M.Sc Computer Science (Mamasaheb Mohol College, Pune, 2019–2021 while working full-time) & B.Sc Computer Science (Ahilyanagar, 2016–2019).
  8. **Contact (`#contact`):** Email (`nitinborade432@gmail.com`), Phone (`+91 80072 09170`), LinkedIn, GitHub, Pune/Remote + 60-Day Notice Period, and `mailto:` quick message form.

---

## 3. Resume PDF Synchronization
When updating experience or links in `index.html`, keep all 3 Resume PDFs in sync:
- **HTML Print Sources:** `C:\Users\nitin\.gemini\antigravity\scratch\job-switch-agent\resumes\src\`
  - `resume_balanced.html` → `Nitin_Borade_Resume.pdf` (also copied to `nitin-portfolio/assets/Nitin_Borade_Resume.pdf`)
  - `resume_angular.html` → `Nitin_Borade_Angular_FullStack_Resume.pdf`
  - `resume_php.html` → `Nitin_Borade_PHP_FullStack_Resume.pdf`
- **How PDFs Are Generated (Windows, Chrome Headless):**
  `chrome.exe --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="<out.pdf>" "file:///.../resume_*.html"`
  Verify each PDF remains **strictly 1 A4 page**.

---

## 4. How Updates Are Deployed to `nitinborade.github.io`
- `C:\Program Files\Git\cmd\git.exe` (via SSH `git@github.com:nitinborade/nitinborade.github.io.git`) can push updates directly, or changed files can be uploaded via the GitHub Web UI (`upload/main` on `https://github.com/nitinborade/nitinborade.github.io`).
- **To deploy future edits:**
  1. Update local files in `C:\Users\nitin\.gemini\antigravity\scratch\nitin-portfolio` (and `assets/Nitin_Borade_Resume.pdf` if resume changed).
  2. Upload changed files via GitHub Web UI (`upload/main` or `upload/main/assets`) or `git push` if Git is installed later.
  3. GitHub Actions (`pages-build-deployment`) automatically rebuilds and publishes to `https://nitinborade.github.io/` in ~1 minute.

---

## 5. Candidate Logistics & Job-Switch Context
- **Experience:** ~7.5+ years (since Jun 2019)
- **Target Roles:** Senior Angular / Full-Stack / Senior PHP Developer
- **Locations:** Pune (On-site / Hybrid) or Remote
- **Notice Period:** 60 days | **Current CTC:** 8.4 LPA | **Target CTC:** 12+ LPA (anchor 12–15 LPA)
- **Truthfulness Rule:** Never invent unverified metrics or technologies; always confirm new project details with Nitin before publishing.
