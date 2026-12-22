import euroFabricsThumb from "@/assets/eurofabrics.webp";
import upworkReviewNov2025 from "@/assets/upwork-review-nov-2025.png";
import upworkReviewWordpress from "@/assets/upwork-review-wordpress.png";
import upworkReviewWoocommerce from "@/assets/upwork-review-woocommerce.png";
import upworkReviewTranslation1 from "@/assets/upwork-review-translation-1.png";
import upworkReviewTranslation2 from "@/assets/upwork-review-translation-2.png";
import type {
  CertificationProgram,
  EducationInfo,
  ExperienceItem,
  PersonalProfile,
  ProjectSummary,
  ServiceItem,
  SkillGroup,
  Testimonial,
} from "@/types/portfolio";

export const profile: PersonalProfile = {
  fullName: "Ehab Sadiq",
  shortName: "Ehab S.",
  headline: ".NET Backend & Full-Stack Developer",
  location: "Egypt",
  availabilityLabel: "Open to junior, internship & freelance roles",
  heroStatement:
    "2026 Computer Science graduate building reliable ASP.NET Core backends, REST APIs, and full-stack web applications—from Clean Architecture systems to custom WordPress & WooCommerce builds.",
  heroProofNote: "NUB Best Graduation Project Award · DEPI & ITI .NET Trainee",
  aboutSummary: [
    "I'm a 2026 Computer Science graduate from Nahda University focused on backend engineering with C#, ASP.NET Core, Entity Framework Core, and SQL Server, alongside full-stack and WordPress/WooCommerce web delivery.",
    "I care about clean database design, clear API contracts, and maintainable layered architecture—whether building real-time SignalR systems in a team or shipping custom client websites from scratch.",
  ],
  resumeUrl: "/EHAB-SADIQ-CV.pdf",
  email: "ehab.sadiq89@gmail.com",
  socialLinks: [
    {
      id: "email",
      platform: "email",
      label: "Email",
      url: "mailto:ehab.sadiq89@gmail.com",
      showInHeader: false,
      showInContact: true,
    },
    {
      id: "github",
      platform: "github",
      label: "GitHub",
      url: "https://github.com/HoBaaMa",
      showInHeader: true,
      showInContact: true,
    },
    {
      id: "linkedin",
      platform: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ehab-sadiq/",
      showInHeader: true,
      showInContact: true,
    },
    {
      id: "upwork",
      platform: "upwork",
      label: "Upwork",
      url: "https://www.upwork.com/freelancers/~0148bcaa659006cbeb",
      showInHeader: false,
      showInContact: true,
    },
    {
      id: "freelancer",
      platform: "freelancer",
      label: "Freelancer",
      url: "https://www.freelancer.com/u/EhabS19",
      showInHeader: false,
      showInContact: true,
    },
  ],
};

export const pipelineSteps = [
  { id: "schema", label: "Schema & SQL" },
  { id: "api", label: "ASP.NET Core API" },
  { id: "realtime", label: "SignalR & Auth" },
  { id: "ui", label: "Web Interface" },
] as const;

export const marqueeItems = [
  "ASP.NET Core",
  "C# & EF Core",
  "REST APIs",
  "Clean Architecture",
  "SQL Server",
  "SignalR",
  "React",
  "WordPress & WooCommerce",
] as const;

export const projects: ProjectSummary[] = [
  {
    slug: "observex",
    title: "Observex",
    badge: "Graduation Team Project",
    category: "team-graduation",
    roleLabel: "Primary Backend & Integration Contributor",
    summary:
      "Multi-platform workplace safety monitoring system with a 4-layer Clean Architecture .NET 9 backend, SQL Server schema, SignalR real-time alerts, and React/Flutter integrations.",
    techStack: [
      ".NET 9",
      "ASP.NET Core",
      "EF Core",
      "SQL Server",
      "SignalR",
      "JWT",
      "React",
      "Flutter",
    ],
    visualType: "observex-architecture",
    repoPrivate: true,
    award: "Best Graduation Projects Award — Nahda University (NUB)",
    order: 1,
  },
  {
    slug: "blog-api",
    title: "Blog API",
    badge: "Personal Backend API",
    category: "backend-api",
    roleLabel: "Solo Backend Developer",
    summary:
      "Layered ASP.NET Core 8 REST API for blog posts, categories, tags, nested comment replies, likes, JWT role-based auth, rate limiting, health checks, and RFC 7807 error handling.",
    techStack: [
      ".NET 8",
      "ASP.NET Core",
      "EF Core",
      "SQL Server",
      "JWT",
      "AutoMapper",
      "Serilog",
    ],
    visualType: "blog-api-flow",
    repoUrl: "https://github.com/HoBaaMa/Blog-API",
    liveUrl: "https://blog-restapi.runasp.net",
    liveLabel: "API Host",
    order: 2,
  },
  {
    slug: "todo-list-web-api",
    title: "To-Do List Web API",
    badge: "Foundational Backend API",
    category: "backend-api",
    roleLabel: "Solo Backend Developer",
    summary:
      "Foundational ASP.NET Core 8 REST API implementing repository-pattern CRUD, date-based filtering, JSON Patch partial updates, custom validation attributes, and Serilog logging.",
    techStack: [
      ".NET 8",
      "ASP.NET Core",
      "EF Core",
      "SQL Server",
      "JSON Patch",
      "Serilog",
      "Swagger",
    ],
    visualType: "todo-api-crud",
    repoUrl: "https://github.com/HoBaaMa/To-Do-List-Web-API",
    order: 3,
  },
  {
    slug: "verone",
    title: "Veroné",
    badge: "Bilingual E-Commerce & Admin",
    category: "fullstack-web",
    roleLabel: "Solo Frontend & Architecture Developer",
    summary:
      "Bilingual (EN/AR) skincare e-commerce storefront and code-split admin dashboard built with React 19, TypeScript, Tailwind CSS 4, and Zustand, backed by swappable service contracts ready for ASP.NET Core integration.",
    techStack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Zustand",
      "React Router 8",
      "Vite 8",
      "i18n (EN/AR)",
    ],
    visualType: "verone-showcase",
    repoUrl: "https://github.com/HoBaaMa/Verone",
    liveUrl: "https://verone-mauve.vercel.app",
    liveLabel: "Live Demo",
    order: 4,
  },
  {
    slug: "eurofabrics",
    title: "EuroFabrics",
    badge: "Freelance Client Project",
    category: "freelance-web",
    roleLabel: "Solo WordPress & WooCommerce Developer",
    summary:
      "E-commerce storefront built from scratch from a reference design using a custom WordPress theme, WooCommerce, and Elementor with responsive layout implementation.",
    techStack: [
      "WordPress",
      "Custom Theme",
      "WooCommerce",
      "Elementor",
      "HTML / CSS",
    ],
    visualType: "eurofabrics-preview",
    thumbnailSrc: euroFabricsThumb,
    thumbnailAlt: "EuroFabrics WordPress and WooCommerce storefront preview",
    order: 5,
  },
];

export const services: ServiceItem[] = [
  {
    id: "aspnet-backend",
    index: "01",
    title: "ASP.NET Core Backend Development",
    description:
      "Structured server-side applications using C#, ASP.NET Core, Entity Framework Core, and SQL Server following Clean and Onion Architecture principles.",
  },
  {
    id: "rest-api",
    index: "02",
    title: "REST API Development & Integration",
    description:
      "Versioned RESTful endpoints with JWT authentication, role-based authorization, Swagger/OpenAPI documentation, structured logging, and frontend/mobile integration.",
  },
  {
    id: "wordpress-dev",
    index: "03",
    title: "WordPress Website Development",
    description:
      "End-to-end WordPress builds including custom themes created from scratch, Elementor layouts, and clean content organization.",
  },
  {
    id: "woocommerce-dev",
    index: "04",
    title: "WooCommerce E-commerce Development",
    description:
      "Online store setup and customization with WooCommerce, product catalog structure, and tailored storefront templates.",
  },
  {
    id: "customization-responsive",
    index: "05",
    title: "Website Customization & Responsive Design",
    description:
      "Translating reference designs into responsive HTML, CSS, JavaScript, Bootstrap, and CMS layouts across desktop, tablet, and mobile viewports.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    category: "Backend",
    items: ["C#", "ASP.NET Core", "REST APIs", "Entity Framework Core"],
  },
  {
    id: "database",
    category: "Database",
    items: ["SQL Server"],
  },
  {
    id: "architecture",
    category: "Architecture",
    items: ["Clean Architecture", "Onion Architecture"],
  },
  {
    id: "frontend",
    category: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "Bootstrap", "React"],
  },
  {
    id: "tools",
    category: "Tools",
    items: ["Git", "GitHub", "Visual Studio"],
  },
];

export const education: EducationInfo = {
  degree: "Bachelor of Science (B.Sc.) in Computer Science",
  major: "Computer Science",
  faculty: "Faculty of Computer Science and Information Technology",
  institution: "Nahda University (NUB)",
  graduationYear: "2026",
  status: "Graduated (2026)",
  gpa: "3.68 / 4.00",
};

export const experiences: ExperienceItem[] = [
  {
    id: "freelance",
    title: "Freelance Web Developer",
    organization: "Independent / Upwork",
    kind: "Freelance",
    summary:
      "WordPress, WooCommerce, Wix, and CMS website delivery and content management for freelance clients.",
    highlights: [
      "Built the EuroFabrics WooCommerce storefront from scratch with a custom WordPress theme and Elementor.",
      "Developed and updated WordPress and Wix websites, improving page structure and content organization.",
      "Managed CMS platforms for educational content and project coordination.",
    ],
  },
  {
    id: "observex-project",
    title: "Primary Backend & Integration Contributor",
    organization: "Observex — Graduation Team Project (NUB)",
    kind: "Graduation Project",
    summary:
      "Backend architecture, database design, APIs, SignalR notifications, and cross-platform integration for a workplace safety monitoring system.",
    highlights: [
      "Structured the .NET 9 backend in four Clean Architecture layers (API, Application, Core, Infrastructure).",
      "Designed the SQL Server database schema and system diagrams (ERD, class, and use case diagrams).",
      "Built real-time SignalR notifications and integrated the backend with the AI model, Flutter app, and React dashboard.",
    ],
  },
  {
    id: "depi",
    title: "Full Stack Developer Using .NET",
    organization: "Digital Egypt Pioneers Initiative (DEPI)",
    kind: "Training Program",
    summary:
      "Intensive full-stack .NET training program covering C#, ASP.NET Core, Entity Framework Core, SQL Server, and collaborative team sprints.",
    highlights: [
      "Built web applications with ASP.NET Core, EF Core, and SQL Server.",
      "Completed collaborative coding sprints simulating team development workflows.",
    ],
  },
  {
    id: "iti",
    title: "Web Development Using .NET",
    organization: "Information Technology Institute (ITI)",
    kind: "Training Program",
    summary:
      "Focused .NET web development training program covering ASP.NET Core CRUD applications, layered design, and SQL Server.",
    highlights: [
      "Developed web applications using ASP.NET Core and SQL Server.",
      "Applied layered design and code reusability practices across training projects.",
    ],
  },
];

export const certifications: CertificationProgram[] = [
  {
    id: "depi-cert",
    issuer: "DEPI",
    title: "Full Stack Developer Using .NET",
    category: "Training Program",
  },
  {
    id: "iti-cert",
    issuer: "ITI",
    title: "Web Development Using .NET",
    category: "Training Program",
  },
  {
    id: "aspire-leaders",
    issuer: "Aspire Leaders",
    title: "Aspire Leaders Program",
    category: "Leadership Program",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "upwork-review-wordpress",
    quote:
      "Ehab delivered high-quality WordPress work with excellent attention to detail. His communication was clear and professional throughout the project, and he consistently met deadlines with a strong sense of time commitment and integrity.\n\nHe demonstrated solid technical skills, proactively added value beyond the original scope, and was always responsive to feedback.\n\nI would definitely hire Ehab again if needed. He is a great asset to any team.",
    authorName: "Upwork Client",
    authorRole: "WordPress Development",
    source: "Upwork",
    dateLabel: "Verified Upwork Review",
    rating: 5.0,
    screenshotSrc: upworkReviewWordpress,
    screenshotAlt:
      "Original Upwork client review screenshot showing a 5.0 star rating for WordPress Development and Elementor work.",
    verifiedPermission: true,
  },
  {
    id: "upwork-review-2025-11-05",
    quote:
      "I had a great experience working with Ehab. Communication was clear and consistent throughout the project, and tasks were delivered on time with strong attention to detail. The quality of work, including translations and administrative support, was accurate and reliable. Overall, a professional and dependable freelancer. Would be happy to work together again in the future.",
    authorName: "Upwork Client",
    authorRole: "Translations & Administrative Support",
    source: "Upwork",
    dateLabel: "November 5, 2025",
    rating: 5.0,
    screenshotSrc: upworkReviewNov2025,
    screenshotAlt:
      "Original Upwork client review screenshot showing a 5.0 star rating on November 5, 2025, praising clear communication, on-time delivery, and reliable work.",
    verifiedPermission: true,
  },
  {
    id: "upwork-review-woocommerce",
    quote: "Good job",
    authorName: "Upwork Client",
    authorRole: "WooCommerce & WordPress e-Commerce",
    source: "Upwork",
    dateLabel: "Verified Upwork Review",
    rating: 5.0,
    screenshotSrc: upworkReviewWoocommerce,
    screenshotAlt:
      "Original Upwork client review screenshot showing a 5.0 star rating for WooCommerce and WordPress e-Commerce development.",
    verifiedPermission: true,
  },
  {
    id: "upwork-review-translation-1",
    quote: "Extremely knowledgeable, and on time and above expectation",
    authorName: "Upwork Client",
    authorRole: "English to Arabic Translation",
    source: "Upwork",
    dateLabel: "Verified Upwork Review",
    rating: 5.0,
    screenshotSrc: upworkReviewTranslation1,
    screenshotAlt:
      "Original Upwork client review screenshot showing a 5.0 star rating for English to Arabic Translation.",
    verifiedPermission: false,
  },
  {
    id: "upwork-review-translation-2",
    quote: "Fast !!",
    authorName: "Upwork Client",
    authorRole: "English to Arabic Translation",
    source: "Upwork",
    dateLabel: "Verified Upwork Review",
    rating: 5.0,
    screenshotSrc: upworkReviewTranslation2,
    screenshotAlt:
      "Original Upwork client review screenshot showing a 5.0 star rating for English to Arabic Translation.",
    verifiedPermission: false,
  },
];
