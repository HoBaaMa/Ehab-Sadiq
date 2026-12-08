# Owner Questions Before Redesign (Prioritized)

**Phase:** 02 — Content Verification & Product Decisions  
**Purpose:** Resolve all content contradictions, missing facts, and product decisions before UI design or coding begins.  
*(Questions whose answers are already verified in the codebase, GitHub, or CV PDF have been excluded.)*

---

## 🔴 P0 — Blocking Questions (Must Answer Before Any Content or Design Work)

### 1. Project Authenticity & Replacement Data
1. **Fixing the Mismatched Project Cards:** In `ProjectsSection.tsx`, the first card is titled *"E-Commerce Platform"* (with fake retail metrics) but links to `Blog-API` and `personal-blog-api.webp`. The second card is titled *"Task Management API"* (with fake SignalR/concurrent-user metrics) but shows `eurofabrics.webp` and links to `eurofabrics.co.uk`.
   - Should the redesigned portfolio replace these with your **real** projects: **Observex**, **Blog API**, **To-Do List Web API**, and **EuroFabrics** (accurately separated)?
   - Should all existing commented-out case study text in `ProjectCard.tsx` be permanently discarded?
2. **Observex Details:**
   - Is **Observex** your Nahda University senior/graduation project?
   - What is the exact problem statement and target industry you want presented publicly?
   - The repository has 4 contributors (you have 83/124 commits). Exactly which parts did **you** build (Backend .NET 9 API, SignalR notifications, Admin Web Dashboard, Mobile API integration) vs. your teammates (e.g., Python CV/face recognition models, initial Flutter UI)?
   - Are there any **verified** test results or demo screenshots/recordings you can provide from the web dashboard or mobile app?
3. **Blog API Live Demo:** The `Blog-API` README links to `http://blog-restapi.runasp.net`. Is this deployment still active and safe to link, or should it be removed/redeployed over HTTPS?
4. **Additional GitHub Projects:** Which of your newer/other GitHub repositories (`MostafaAcademyLMS`, `Verone`, `PostCraft-AI`, `NZWalks-API`, `MediCare-Hub`, `xUnit-CRUD`, `Emotion-Classification-App`) are original projects you want showcased vs. course/practice repos?

### 2. EuroFabrics & Freelance Client Work
5. **EuroFabrics (`eurofabrics.co.uk`):** What was your exact scope of work on this site (built from scratch, theme/WooCommerce customization, performance/SEO optimization, or ongoing maintenance), when was it completed, and do you have the client's permission to showcase it?
6. **Upwork & Other Client Projects:**
   - What is your direct Upwork profile URL, and is your **Upwork Rising Talent** badge currently active?
   - Besides EuroFabrics, are there any other WordPress, Wix, or educational CMS/LMS client sites you are allowed to name or show?

---

## 🟠 P1 — High-Priority Positioning & Profile Questions

### 3. Professional Identity & Target Audience
7. **Target Role Positioning:** Your current site says *"Software Developer"* / *"Full-Stack Developer"* / *"SEO Specialist"*, while your CV says *".NET Developer"* / *"Junior .NET Backend Developer"*. Who is the primary audience for the redesign?
   - Backend / .NET Engineering recruiters?
   - Full-Stack roles (`.NET` + `React/TypeScript`)?
   - Freelance WordPress / Web Development clients?
8. **SEO Specialist Claim:** Both the current site and meta tags claim *"SEO Specialist"*. Do you have verifiable SEO work, audits, or results to back this up, or should SEO be positioned as a supporting skill rather than a primary title?
9. **Education & Graduation Status:** Your CV lists *B.Sc. in Computer Science at Nahda University (Oct 2022 – Present, Fourth Year, cGPA 3.63)*. Have you graduated yet, or what is your expected graduation date? Should your cGPA be displayed on the website?

### 4. Certifications & Trainings
10. **DEPI & ITI Verification:** Do you have digital certificate links or IDs for the **DEPI Full Stack .NET Track**, **ITI Web Development using .NET**, or **Sprints Generative AI Certificate** so they can be verified like your two Udemy certificates?
11. **Certificate Framing:** Do you want to separate **Formal Training Programs** (DEPI, ITI, Sprints, AMIT/ODC) from **Online Course Certificates** (Udemy)?

---

## 🟡 P2 — Content, Permissions & Privacy Questions

### 5. Testimonials & Permissions
12. **Duplicate Testimonial:** Why does **Guss Haffar** appear twice in `TestimonialsSection.tsx` (once with no company, once with *Artisan Crafts*)? Should these be merged into one quote or kept separate?
13. **Client Consent & Context:** Are the quotes from **Thamer Majed (LEXA CEO)** and **Guss Haffar** from Upwork or direct clients, and do you have permission to display their full names, titles, and companies publicly? (Note: Thamer's quote mentions *translations and administrative support* — do you want to keep a non-engineering testimonial if targeting software engineering roles?)

### 6. Contact Details & Public Visibility
14. **Phone & WhatsApp Visibility:** Your personal phone number and WhatsApp link are currently hardcoded in `AboutSection.tsx` and `ContactSection.tsx`. For the redesign, do you want to keep your phone/WhatsApp public, or replace direct phone exposure with a **contact form + email + LinkedIn**?
15. **Resume PDF (`EHAB-SADIQ-CV.pdf`):** Your current downloadable CV in `public/` is tailored specifically to *"Ezz Medical"*. Will you provide a general-purpose, updated CV before the redesign launches?

### 7. Technical Product Confirmation
16. **Architecture & Hosting Choice:** Are you open to migrating from the current GitHub Pages Vite SPA to **Astro** or **Next.js (Static Export)** on **Vercel/Netlify** for better SEO, routing, and performance, or do you prefer to stay with **React + Vite**?
