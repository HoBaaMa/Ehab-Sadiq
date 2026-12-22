export type SocialPlatform =
  | "email"
  | "linkedin"
  | "github"
  | "upwork"
  | "freelancer";

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string;
  showInHeader: boolean;
  showInContact: boolean;
  isTemporaryPlaceholder?: boolean;
  note?: string;
}

export interface PersonalProfile {
  fullName: string;
  shortName: string;
  headline: string;
  location: string;
  availabilityLabel: string;
  heroStatement: string;
  heroProofNote: string;
  aboutSummary: string[];
  resumeUrl: string;
  email: string;
  socialLinks: SocialLink[];
}

export type ProjectCategory =
  | "team-graduation"
  | "backend-api"
  | "freelance-web"
  | "fullstack-web";

export type ProjectVisualType =
  | "observex-architecture"
  | "blog-api-flow"
  | "todo-api-crud"
  | "eurofabrics-preview"
  | "verone-showcase";

export interface ProjectSummary {
  slug: string;
  title: string;
  badge: string;
  category: ProjectCategory;
  roleLabel: string;
  summary: string;
  techStack: string[];
  visualType: ProjectVisualType;
  thumbnailSrc?: string;
  thumbnailAlt?: string;
  repoUrl?: string;
  repoPrivate?: boolean;
  liveUrl?: string;
  liveLabel?: string;
  award?: string;
  order: number;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  kind: "Freelance" | "Training Program" | "Graduation Project";
  summary: string;
  highlights: string[];
}

export interface EducationInfo {
  degree: string;
  major: string;
  faculty: string;
  institution: string;
  graduationYear: string;
  status: string;
  gpa: string;
}

export interface CertificationProgram {
  id: string;
  issuer: string;
  title: string;
  category: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  source: string;
  dateLabel: string;
  rating: number;
  screenshotSrc?: string;
  screenshotAlt?: string;
  company?: string;
  verifiedPermission: boolean;
}
