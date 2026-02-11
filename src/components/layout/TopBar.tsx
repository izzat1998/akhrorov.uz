"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/experience": "Experience",
  "/research": "Research",
  "/contact": "Contact",
  "/projects": "Projects",
  "/projects/development-dashboard": "Development Dashboard",
  "/projects/budget-simulator": "Budget Simulator",
  "/projects/agriculture-analysis": "Agriculture Analysis",
  "/projects/financial-inclusion": "Financial Inclusion",
  "/cv": "Curriculum Vitae",
};

export default function TopBar() {
  const pathname = usePathname();
  const pageTitle = pageTitles[pathname] || "Portfolio";

  return (
    <header className="sticky top-0 z-30 bg-light/90 backdrop-blur-lg border-b border-navy/[0.06]">
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-10 max-w-4xl mx-auto">
        <div className="flex items-center gap-4">
          <Link href="/" className="group">
            <span className="text-base sm:text-lg font-heading font-semibold text-navy group-hover:text-gold transition-colors duration-300 tracking-tight">
              Amirbek Akhrorov
            </span>
          </Link>
          <span className="hidden sm:inline text-navy/15 font-light">/</span>
          <span className="hidden sm:inline text-xs font-mono text-muted tracking-wide">
            {pageTitle}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 px-4 py-2 text-xs font-medium text-navy border border-navy/10 hover:border-gold hover:text-gold transition-all duration-300 tracking-wide"
          >
            Projects
          </Link>
          <Link
            href="/cv"
            className="inline-flex items-center gap-1 px-4 py-2 text-xs font-medium text-white bg-navy hover:bg-gold transition-all duration-300 tracking-wide"
          >
            Download CV
          </Link>
        </div>
      </div>
    </header>
  );
}
