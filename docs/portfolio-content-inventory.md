# Portfolio Content Inventory & Data Model

**Phase:** 02 — Content Verification & Product Decisions  
**Status:** Pre-Redesign Content Foundation  
**Reference:** Pre-redesign repository audit baseline (external phase-01 document, not tracked in this repository)

> **Verification Legend**
> - **Verified:** Directly observed in repository files, `public/EHAB-SADIQ-CV.pdf`, or public GitHub repository inspection.
> - **Existing Claim (Unverified):** Stated in the existing portfolio UI/CV/codebase without independent third-party or live runtime verification.
> - **Unverified / Requires Owner Confirmation:** Cannot be confirmed from accessible sources or contains contradictions requiring Ehab's input.

---

## 1. Project Inventory

### 1.1 Observex

| Field | Status & Details |
|---|---|
| **1. Actual Project Name** | **Observex** (commit history also references earlier/working name `SafetyVision`) — *Verified* |
| **2. Project Category** | Multi-Platform Computer Vision & Workplace Safety Monitoring System (Graduation / Team Project) — *Verified from repo structure (`Observex.API`, `webapp`, `mobileapp`, `Violations.model`, `FaceRecogntion_V1`, `poster/NUB_logo_transparent.svg`)* |
| **3. Problem It Solves** | Workplace safety monitoring, PPE/safety violation detection, and worker/admin notification & management — *Verified at high level from repo folders (`Violations.model`, `FaceRecogntion_V1`, `NotificationHub.cs`, `admin view figma screens`, `worker view figma screens`), exact problem statement in `Documentation/*.docx` not parsed* |
| **4. Main Features** | - Versioned REST API (`Controllers/v1`) with JWT authentication<br>- Real-time notifications via SignalR (`NotificationHub.cs`)<br>- Web admin dashboard (`webapp/`) with user/worker management and analytics<br>- Cross-platform mobile app (`mobileapp/` in Flutter/Dart) with admin and worker views<br>- Computer vision / ML modules for violation detection (`Violations.model/`) and face recognition (`FaceRecogntion_V1/`) |
| **5. Technologies Used** | - **Backend:** .NET 9 (`net9.0`), ASP.NET Core Web API, Entity Framework Core 9.0.10, SignalR 1.2.0, JWT Bearer Auth, Asp.Versioning.Mvc 8.1.0, Serilog, Swashbuckle (Swagger/OpenAPI)<br>- **Web Frontend (`webapp/`):** React 18.3, Vite 6.3.5, Tailwind CSS 4.1, shadcn/ui (Radix UI), Material UI (`@mui/material` 7.3.5), Recharts, Motion (`motion` 12.23), React Router 7<br>- **Mobile (`mobileapp/`):** Flutter / Dart<br>- **AI / CV:** Python (`Violations.model/`, `FaceRecogntion_V1/`) |
| **6. Architecture & Engineering Decisions** | - **Clean/Layered .NET Architecture:** Separated into `Observex.Core`, `Observex.Application`, `Observex.Infrastructure`, and `Observex.API` (`Observex.sln`)<br>- **API Versioning:** URL/route versioning (`Asp.Versioning.Mvc`) under `Controllers/v1`<br>- **Real-Time Push:** SignalR `NotificationHub` for live alerts<br>- **Structured Logging:** Serilog configured with file sinks (`Logs/`) |
| **7. Ehab's Actual Contribution** | **Lead / Primary Contributor (83 of 124 total commits across 4 contributors)** — *Verified via GitHub contributors & commit log (`HoBaaMa`: 83 commits; teammates: `MarwanAbdelrahman-7`: 18, `MohamedAziz8`: 13, `MohamedBashirr`: 10)*. Recent commits by `HoBaaMa` show backend APIs, database schema refactoring (violation type array), admin users & worker registration APIs, SignalR notifications, web admin dashboard integration, and Flutter mobile app API integration. |
| **8. Repository URL** | `https://github.com/HoBaaMa/Observex` — *Verified* |
| **9. Live Demo URL** | None configured (`homepage` is empty in GitHub metadata) — *Verified* |
| **10. Available Screenshots & Assets** | - `mobileapp/admin view figma screens/` & `mobileapp/worker view figma screens/`<br>- `poster/observex_poster (2)_.html`, `poster/logo-new.svg`, `poster/logos/`<br>- `Diagrams/` and `Documentation/*.docx` (not yet extracted for web display)<br>- **None** currently staged in the portfolio repository (`HoBaaMa/Ehab-Sadiq`). |
| **11. Missing Information** | - Exact project narrative, target industry/use case, and team role breakdown<br>- Whether Observex is Ehab's Nahda University graduation project<br>- Whether the ML/CV models (`Violations.model`, `FaceRecogntion_V1`) were trained from scratch or fine-tuned, and who built them<br>- Curated, high-resolution screenshots of the live web dashboard and mobile app |
| **12. Claims That Must Not Be Published Without Verification** | - Any detection accuracy %, FPS, latency, or real-world deployment metrics (none verified)<br>- Claiming solo ownership (it is a 4-person team repository) |

---

### 1.2 Blog API

| Field | Status & Details |
|---|---|
| **1. Actual Project Name** | **Blog API** (CV: **Blog Web API**) — *Verified* |
| **2. Project Category** | Backend RESTful Web API (Personal / Portfolio Project) — *Verified* |
| **3. Problem It Solves** | Provides a backend platform for managing blog posts, categories, tags, nested comments, likes, and role-based user accounts — *Verified from `Blog-API` README* |
| **4. Main Features** | - JWT Bearer authentication & ASP.NET Core Identity with `Admin` and `User` roles<br>- Blog post CRUD with filtering, sorting, and pagination<br>- Categories and many-to-many tagging<br>- Nested comment replies + JSON Patch partial updates<br>- Like/unlike toggles on posts and comments, multiple image URLs per post<br>- Rate limiting, CORS, Brotli/Gzip response compression, response caching, RFC 7807 `ProblemDetails`, `X-Correlation-ID` tracking, `/health` endpoints, Swagger UI |
| **5. Technologies Used** | .NET 8.0, ASP.NET Core 8.0, Entity Framework Core 8.0, SQL Server 2019+, ASP.NET Core Identity, JWT Bearer, AutoMapper 13.0, Serilog 8.0, Swashbuckle, `Microsoft.AspNetCore.JsonPatch` / `NewtonsoftJson` — *Verified from `Blog-API` README* |
| **6. Architecture & Engineering Decisions** | - Layered structure (`Controllers` → `Services` → `Repositories` → `Data`) with Repository Pattern and Dependency Injection — *Verified from `Blog-API` README*<br>- *Note:* CV describes it as "Onion Architecture", whereas the README shows a single-project layered folder structure (`Controllers`, `Services`, `Repositories`, `Models`, `Data`). Requires clarification. |
| **7. Ehab's Actual Contribution** | Solo author (`HoBaaMa/Blog-API`, created Aug 2025) — *Verified* |
| **8. Repository URL** | `https://github.com/HoBaaMa/Blog-API` — *Verified* |
| **9. Live Demo URL** | `http://blog-restapi.runasp.net` is badged in the `Blog-API` README — *Existing Claim (Unverified runtime availability; HTTP-only URL)* |
| **10. Available Screenshots & Assets** | `src/assets/personal-blog-api.webp` (128.3 KB) exists in the portfolio repo — *Verified*. Currently mislabeled under "E-Commerce Platform" in `ProjectsSection.tsx`. |
| **11. Missing Information** | - Whether `http://blog-restapi.runasp.net` is still live and should be linked<br>- Whether any frontend client was built for it or if it is strictly a backend API |
| **12. Claims That Must Not Be Published Without Verification** | - **All current portfolio claims for this card in `ProjectsSection.tsx`** ("E-Commerce Platform", "10,000+ daily visitors", "payment gateways", "real-time inventory sync", "99.9% uptime", "40% faster checkout", "65% increased monthly sales") — **must be completely removed** as they describe a non-existent e-commerce project. |

---

### 1.3 To-Do List Web API

| Field | Status & Details |
|---|---|
| **1. Actual Project Name** | **To-Do List Web API** — *Verified* |
| **2. Project Category** | Backend RESTful Web API (Learning / Foundational API Project) — *Verified* |
| **3. Problem It Solves** | Manages to-do items with CRUD operations, date-based filtering, and partial updates — *Verified from `To-Do-List-Web-API` README* |
| **4. Main Features** | - Full CRUD endpoints (`/api/todo`, `/api/todo/{id}`)<br>- Filter to-do items by creation date (`/api/todo/date/{date}`)<br>- Partial updates via JSON Patch (`PATCH /api/todo/{id}`)<br>- Custom validation attributes enforcing consistency between `IsCompleted` and `CompletedAt`<br>- Swagger/OpenAPI docs and Serilog console/file logging |
| **5. Technologies Used** | .NET 8, ASP.NET Core 8, Entity Framework Core, SQL Server, `Microsoft.AspNetCore.JsonPatch`, `Newtonsoft.Json`, Serilog, Swashbuckle, Postman — *Verified from `To-Do-List-Web-API` README* |
| **6. Architecture & Engineering Decisions** | - Repository pattern (`TodoRepository.cs`), custom data annotation validation (`CompletedCreationDatesValidationAttribute.cs`, `CompletedStateValidationAttribute.cs`), structured Serilog logging — *Verified from `To-Do-List-Web-API` README* |
| **7. Ehab's Actual Contribution** | Solo author (`HoBaaMa/To-Do-List-Web-API`, Jul 2025) — *Verified* |
| **8. Repository URL** | `https://github.com/HoBaaMa/To-Do-List-Web-API` — *Verified* |
| **9. Live Demo URL** | None — *Verified* |
| **10. Available Screenshots & Assets** | None in the portfolio repository. |
| **11. Missing Information** | - Whether Ehab wants to feature this foundational API on the redesigned portfolio or keep focus on larger projects (`Observex`, `Blog-API`, `NZWalks-API`, client work). |
| **12. Claims That Must Not Be Published Without Verification** | - **All current portfolio claims for the "Task Management API" card in `ProjectsSection.tsx`** ("500+ concurrent users", "sub-100ms response times", "zero security breaches", "JWT authentication", "SignalR for live updates", and mixing it with `eurofabrics.co.uk` / WordPress). None of these belong to `To-Do-List-Web-API`. |

---

### 1.4 Existing Freelance / Client Work

| Item | Status & Details |
|---|---|
| **EuroFabrics (`eurofabrics.co.uk`)** | - **What is in the portfolio:** `src/assets/eurofabrics.webp` (2.6 MB), `liveUrl: "https://eurofabrics.co.uk/"`, tags `["Website Development", "WordPress", "Ecommerce", "WooCommerce"]` — *Verified in `ProjectsSection.tsx`*.<br>- **Critical Issue:** Currently mislabeled as **"Task Management API"** with a fake SignalR/JWT case study.<br>- **Unverified:** Ehab's exact role on `eurofabrics.co.uk` (full build vs. theme customization vs. maintenance/content updates), completion date, and client permission to showcase it. |
| **Upwork Freelance Work (from CV)** | - **CV Claims (Sep 2025 – Present, Remote):** Developed/edited WordPress and Wix websites; managed CMS platforms for educational websites (organizing course/diploma content); provided virtual assistance (admin tasks, content updates, project coordination).<br>- **Portfolio Hero Claim:** "Upwork Rising Talent developer".<br>- **Unverified:** Upwork profile URL (not linked anywhere), Rising Talent badge status, and specific client deliverables/names. |
| **Testimonials in Portfolio** | - **Thamer Majed (LEXA CEO):** Mentions "translations and administrative support" alongside reliable delivery.<br>- **Guss Haffar (Product Manager / Artisan Crafts):** Appears **twice** in `TestimonialsSection.tsx` (once without company, once with "Artisan Crafts").<br>- **Unverified:** Whether these testimonials are from Upwork, whether permissions exist to publish full names/titles, and why Guss Haffar is duplicated. |

---

### 1.5 Other Projects Discovered (Portfolio Repo & GitHub)

| Repository | Language / Stack | Verified Summary | Notes / Gaps |
|---|---|---|---|
| **[NZWalks-API](https://github.com/HoBaaMa/NZWalks-API)** | C# / ASP.NET Core | Web API for managing walking trails in New Zealand; EF Core, Auth/Authz, Serilog | Likely Udemy course project (`Build ASP.NET Core Web API - Scratch To Finish`) — needs confirmation before featuring as original work. |
| **[MostafaAcademyLMS](https://github.com/HoBaaMa/MostafaAcademyLMS)** | TypeScript | Created Feb 2026 | No description; may relate to CV's "educational websites" CMS/LMS work. Requires confirmation. |
| **[Verone](https://github.com/HoBaaMa/Verone)** | TypeScript | Created Nov 2026 | Very recent, no description. Requires confirmation. |
| **[PostCraft-AI](https://github.com/HoBaaMa/PostCraft-AI)** | PowerShell | Created Sep 2026, updated Nov 2026 | No description. Requires confirmation. |
| **[MediCare-Hub](https://github.com/HoBaaMa/MediCare-Hub)** | C# | Created Jul 2025 | No description. Requires confirmation. |
| **[xUnit-CRUD](https://github.com/HoBaaMa/xUnit-CRUD)** | C# | Created Sep 2025 | Demonstrates unit testing with xUnit. |
| **[BuyWise / BuyWise-Project](https://github.com/HoBaaMa/BuyWise)** | SCSS | Created Feb–May 2025 | No description. |
| **[Emotion-Classification-App](https://github.com/HoBaaMa/Emotion-Classification-App)** & **[Sentiment-Analysis-App-using-ML](https://github.com/HoBaaMa/Sentiment-Analysis-App-using-ML)** | Python | Data & AI Bootcamp — AMIT & ODC (Dec 2024 – Jan 2025) | Bootcamp AI/ML projects. |
| **Landing Pages (`Chillz`, `CryptoNova`, `VenCoin`)** & **Early C# (`Library-Management-System`, `Class-Enrollment-Application`, `Quiz-App-C-Sharp`, `OOP-CRUD-Operations`)** | CSS / C# | Learning/training exercises (2024–2025) | Keep archived on GitHub unless needed. |

---

## 2. Professional Profile Verification

### 2.1 Verified Facts (Observed in Repository & CV)

- **Name:** Ehab Sadiq
- **Location:** Egypt (CV lists Cairo, Egypt in header and Beni Suef, Egypt for university/DEPI)
- **Education (from CV):** B.Sc. in Computer Science, Nahda University, Beni Suef, Egypt (October 2022 – Present; Fourth Year Student; cGPA: 3.63)
- **Technical Skills Evidenced by Actual Repositories:**
  - **Backend:** C#, .NET 8 & .NET 9, ASP.NET Core Web API, Entity Framework Core, SQL Server, JWT Authentication, ASP.NET Core Identity, SignalR, Serilog, AutoMapper, Swagger/OpenAPI, xUnit
  - **Frontend:** TypeScript, React 18, Vite, Tailwind CSS, HTML5, CSS3/SCSS, JavaScript
  - **CMS / Web:** WordPress, WooCommerce (evidenced by `eurofabrics.webp` and CV)
  - **Other Languages / AI:** Python (ML/CV bootcamp repos & `Observex`), C++ (listed on CV)
- **Verified Trainings & Programs (from CV & Portfolio):**
  - Full Stack Development Track (.NET) — Digital Egypt Pioneers Initiative (DEPI), Oct 2024 – May 2025
  - Web Development using .NET — Information Technology Institute (ITI), Aug 2025 (Remote)
  - Generative Artificial Intelligence Certificate — Sprints, Jan – Mar 2025 (Remote)
  - Data & AI Bootcamp — AMIT & ODC (evidenced by GitHub repo descriptions, Dec 2024 – Jan 2025)
- **Verified Certifications with Links:**
  - *Build ASP.NET Core Web API - Scratch To Finish (.NET8 API)* — Udemy (`https://www.udemy.com/certificate/UC-dc69463c-70d5-4f4b-b3e3-b1afe97616e8/`)
  - *Complete C# Masterclass* — Udemy (`https://www.udemy.com/certificate/UC-42a0f613-2bb6-4314-9d12-772a97510381/`)
- **Social / Professional Profiles:**
  - GitHub: `https://github.com/HoBaaMa`
  - LinkedIn: `https://www.linkedin.com/in/ehab-sadiq/` (CV omits trailing slash)
  - Website: `https://ehab-sadiq.me/`
  - Contact mechanisms present in repo: Email, Phone, WhatsApp (details intentionally omitted from this document)

### 2.2 Existing Claims Requiring Owner Confirmation

- **Professional Identity / Positioning:** Portfolio says `"Software Developer"` (and `"Full-Stack Developer"` in About + `"SEO Specialist"`), whereas CV says `".NET Developer"` / `"Junior .NET Backend Developer"` (and explicitly targets `"Ezz Medical"` in the CV summary). Needs unified positioning for the new site.
- **Graduation Status:** CV says "Fourth Year Student (October 2022 – Present)". Expected graduation year/status (e.g., 2026 graduate vs. still enrolled) must be confirmed.
- **cGPA (3.63):** Present in CV PDF; confirm if current and whether to display publicly.
- **Upwork "Rising Talent" & Freelance Timeline:** Portfolio claims Rising Talent; CV lists Upwork Freelance Web Developer (Sep 2025 – Present). Needs Upwork link and verification.
- **DEPI Certificate:** Listed in `CertificatesSection.tsx` without a verification URL (only Udemy certs have links).
- **SEO Specialist Claim:** Claimed in Hero, About, Services, and HTML meta keywords, but no SEO case studies, audits, or metrics exist in the repo.
- **Testimonials:** Confirm authenticity, source (e.g., Upwork), permission to publish names/roles, and duplicate Guss Haffar entry.

### 2.3 Missing Information

- **Structured Experience Section:** Currently absent from the portfolio site (DEPI, ITI, Upwork are only in the CV PDF or scattered in text).
- **Structured Education Section:** Currently only a phrase in Hero bio.
- **Verified Achievements:** HackerRank C# Basic Exam exists on GitHub (`HackerRank-C-Sharp-Basic-Exam`), but no awards, competitions, or verified metrics are documented.
- **Upwork Profile URL & Direct Contact Preferences:** Not present in codebase; phone/WhatsApp exposure policy needs decision.

---

## 3. Recommended Type-Safe Content Model

To eliminate hardcoded JSX arrays and prevent data mismatches, all portfolio content should live in a centralized, TypeScript-strict `src/data/` + `src/types/portfolio.ts` layer.

### Entity Relationship Overview

- `PersonalProfile` (1) ──▶ (many) `SocialLink`
- `Project` (1) ──▶ (0..1) `ProjectCaseStudy`
- `Project` (many) ◀──▶ (many) `Skill` (via `skillIds` or typed `SkillTag` references)
- `Experience`, `Education`, `Certification`, `Achievement`, `Testimonial` are independent collections, optionally linking to `Project.id` or `Skill.id` where relevant.

### Proposed TypeScript Interfaces

```typescript
export type SkillCategory =
  | "backend"
  | "frontend"
  | "database"
  | "cms"
  | "ai-ml"
  | "tools"
  | "practices";

export interface PersonalProfile {
  fullName: string;
  shortName: string;
  headline: string;          // e.g., ".NET Backend & Full-Stack Developer"
  subheadline?: string;
  bio: string[];             // Paragraphs
  location: string;
  availabilityStatus: "available" | "open-to-offers" | "unavailable";
  availabilityNote?: string; // e.g., "Open to backend & full-stack roles"
  avatarSrc: string;
  resumeUrl: string;
  primaryEmail?: string;     // Optional if replaced by contact form
  socialLinks: SocialLink[];
}

export interface SocialLink {
  id: string;
  platform: "github" | "linkedin" | "upwork" | "email" | "whatsapp" | "x" | "website";
  label: string;
  url: string;
  showInHeader: boolean;
  showInContact: boolean;
}

export interface Skill {
  id: string;                // e.g., "dotnet-core", "csharp", "react"
  name: string;
  category: SkillCategory;
  featured: boolean;         // Shown in hero/highlights
  iconKey?: string;
}

export interface Project {
  id: string;                // Slug, e.g., "observex", "blog-api"
  title: string;
  tagline: string;
  category: "backend-api" | "fullstack" | "ai-cv" | "cms-ecommerce" | "other";
  role: string;              // e.g., "Lead Backend & Integration Developer (Team of 4)"
  period: { start: string; end?: string }; // ISO YYYY-MM or "Present"
  featured: boolean;
  order: number;
  thumbnailSrc: string;
  thumbnailAlt: string;
  screenshots?: { src: string; alt: string; caption?: string }[];
  techStack: string[];       // References Skill.id or display labels
  repoUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  highlights: string[];      // Verified engineering bullets
  caseStudy?: ProjectCaseStudy;
}

export interface ProjectCaseStudy {
  problem: string;
  architecture: string;
  contributions: string[];
  challengesAndSolutions?: string[];
  verifiedOutcomes: string[]; // Only verifiable facts, no invented percentages
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  type: "freelance" | "training-fellowship" | "internship" | "full-time" | "part-time";
  location: string;
  workMode: "remote" | "hybrid" | "onsite";
  startDate: string;         // YYYY-MM
  endDate?: string;          // YYYY-MM or undefined for Present
  summary: string;
  bullets: string[];
  relatedSkills: string[];
}

export interface Education {
  id: string;
  degree: string;
  fieldOfStudy: string;
  institution: string;
  location: string;
  startDate: string;
  endDate?: string;
  status: "in-progress" | "graduated";
  gpa?: string;
  highlights?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: string;
  issueDate?: string;
  credentialUrl?: string;
  verified: boolean;
  summary: string;           // Focus on what was completed, not inflated claims
}

export interface Achievement {
  id: string;
  title: string;
  issuerOrEvent: string;
  date?: string;
  description: string;
  verificationUrl?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company?: string;
  source?: "upwork" | "linkedin" | "direct";
  projectRef?: string;       // Optional Project.id
  verifiedPermission: boolean;
}
```
