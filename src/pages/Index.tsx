import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTextReveals } from "@/hooks/useTextReveals";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { ScrollTelemetry } from "@/components/layout/ScrollTelemetry";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutServicesSkillsSection } from "@/components/sections/AboutServicesSkillsSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { ClientFeedbackSection } from "@/components/sections/ClientFeedbackSection";

const PortfolioCompanion = lazy(() =>
  import("@/components/layout/PortfolioCompanion").then((m) => ({
    default: m.PortfolioCompanion,
  })),
);

const Index = () => {
  const { hash } = useLocation();
  useTextReveals();

  useEffect(() => {
    document.title = "Ehab Sadiq — .NET Backend & Full-Stack Developer";
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = "https://ehab-sadiq.me/";
    }
  }, []);

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace("#", "");
    const el = document.getElementById(targetId);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }, [hash]);

  return (
    <div className="relative min-h-screen bg-bg text-fg">
      <AmbientBackground />
      <div aria-hidden="true" className="grain-overlay" />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader />
      <ScrollTelemetry />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <MarqueeStrip variant="primary" />
        <ProjectsSection />
        <AboutServicesSkillsSection />
        <CredentialsSection />
        <ClientFeedbackSection />
        <MarqueeStrip variant="alt" />
      </main>

      <SiteFooter />

      <Suspense fallback={null}>
        <PortfolioCompanion />
      </Suspense>
    </div>
  );
};

export default Index;
