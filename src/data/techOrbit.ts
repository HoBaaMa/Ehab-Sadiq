export type OrbitPhaseId =
  | "backend"
  | "database"
  | "architecture"
  | "frontend"
  | "tools";

export interface OrbitPhase {
  id: OrbitPhaseId;
  index: string;
  title: string;
  heading: string;
  description: string;
  startProgress: number;
  endProgress: number;
}

export interface OrbitNode {
  id: string;
  name: string;
  shortLabel: string;
  phaseId: OrbitPhaseId;
  /** Radius percentage from orbit center (0-50) */
  radiusPct: number;
  /** Polar angle in degrees */
  angleDeg: number;
  /** Normalized timeline reveal point (0-1) */
  revealAt: number;
}

export const orbitPhases: OrbitPhase[] = [
  {
    id: "backend",
    index: "01",
    title: "Backend Development",
    heading: "BACKEND DEVELOPMENT",
    description:
      "Building RESTful services and backend applications using C# and ASP.NET Core.",
    startProgress: 0,
    endProgress: 0.25,
  },
  {
    id: "database",
    index: "02",
    title: "Database",
    heading: "DATABASE",
    description: "Working with SQL Server and Entity Framework Core.",
    startProgress: 0.25,
    endProgress: 0.4,
  },
  {
    id: "architecture",
    index: "03",
    title: "Architecture",
    heading: "ARCHITECTURE",
    description: "Applying Clean Architecture and Onion Architecture principles.",
    startProgress: 0.4,
    endProgress: 0.58,
  },
  {
    id: "frontend",
    index: "04",
    title: "Frontend",
    heading: "FRONTEND",
    description:
      "Building responsive interfaces with HTML, CSS, JavaScript, Bootstrap, and React.",
    startProgress: 0.58,
    endProgress: 0.82,
  },
  {
    id: "tools",
    index: "05",
    title: "Tools",
    heading: "TOOLS",
    description: "Git, GitHub, and Visual Studio.",
    startProgress: 0.82,
    endProgress: 1.0,
  },
];

export const orbitNodes: OrbitNode[] = [
  // Phase 01 — Backend (Middle Ring, r = 34%)
  {
    id: "csharp",
    name: "C#",
    shortLabel: "C#",
    phaseId: "backend",
    radiusPct: 34,
    angleDeg: -90,
    revealAt: 0.04,
  },
  {
    id: "aspnet",
    name: "ASP.NET Core",
    shortLabel: ".NET",
    phaseId: "backend",
    radiusPct: 34,
    angleDeg: 0,
    revealAt: 0.1,
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    shortLabel: "API",
    phaseId: "backend",
    radiusPct: 34,
    angleDeg: 90,
    revealAt: 0.16,
  },
  {
    id: "ef-core",
    name: "Entity Framework Core",
    shortLabel: "EF",
    phaseId: "backend",
    radiusPct: 34,
    angleDeg: 180,
    revealAt: 0.22,
  },

  // Phase 02 — Database (Inner Ring, r = 21%)
  {
    id: "sql-server",
    name: "SQL Server",
    shortLabel: "SQL",
    phaseId: "database",
    radiusPct: 21,
    angleDeg: -90,
    revealAt: 0.3,
  },

  // Phase 03 — Architecture (Inner Ring, r = 21%)
  {
    id: "clean-arch",
    name: "Clean Architecture",
    shortLabel: "CA",
    phaseId: "architecture",
    radiusPct: 21,
    angleDeg: 30,
    revealAt: 0.44,
  },
  {
    id: "onion-arch",
    name: "Onion Architecture",
    shortLabel: "OA",
    phaseId: "architecture",
    radiusPct: 21,
    angleDeg: 150,
    revealAt: 0.52,
  },

  // Phase 04 — Frontend (Outer Ring, r = 45%)
  {
    id: "html",
    name: "HTML",
    shortLabel: "HTML",
    phaseId: "frontend",
    radiusPct: 45,
    angleDeg: -112.5,
    revealAt: 0.6,
  },
  {
    id: "css",
    name: "CSS",
    shortLabel: "CSS",
    phaseId: "frontend",
    radiusPct: 45,
    angleDeg: -67.5,
    revealAt: 0.65,
  },
  {
    id: "javascript",
    name: "JavaScript",
    shortLabel: "JS",
    phaseId: "frontend",
    radiusPct: 45,
    angleDeg: -22.5,
    revealAt: 0.7,
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    shortLabel: "BS",
    phaseId: "frontend",
    radiusPct: 45,
    angleDeg: 22.5,
    revealAt: 0.75,
  },
  {
    id: "react",
    name: "React",
    shortLabel: "React",
    phaseId: "frontend",
    radiusPct: 45,
    angleDeg: 67.5,
    revealAt: 0.8,
  },

  // Phase 05 — Tools (Outer Ring, r = 45%)
  {
    id: "git",
    name: "Git",
    shortLabel: "Git",
    phaseId: "tools",
    radiusPct: 45,
    angleDeg: 112.5,
    revealAt: 0.85,
  },
  {
    id: "github",
    name: "GitHub",
    shortLabel: "GH",
    phaseId: "tools",
    radiusPct: 45,
    angleDeg: 157.5,
    revealAt: 0.9,
  },
  {
    id: "visual-studio",
    name: "Visual Studio",
    shortLabel: "VS",
    phaseId: "tools",
    radiusPct: 45,
    angleDeg: 202.5,
    revealAt: 0.95,
  },
];
