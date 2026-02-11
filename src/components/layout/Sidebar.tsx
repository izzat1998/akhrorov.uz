"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import SectionNav from "./SectionNav";

interface ProjectCard {
  title: string;
  href: string;
  description: string;
  number: string;
  accentColor: string;
}

const projects: ProjectCard[] = [
  {
    title: "Development Dashboard",
    href: "/projects/development-dashboard",
    description: "Live World Bank data explorer",
    number: "I",
    accentColor: "border-l-wbblue",
  },
  {
    title: "Budget Simulator",
    href: "/projects/budget-simulator",
    description: "Fiscal allocation impact tool",
    number: "II",
    accentColor: "border-l-gold",
  },
  {
    title: "Agriculture Analysis",
    href: "/projects/agriculture-analysis",
    description: "Regional performance map",
    number: "III",
    accentColor: "border-l-success",
  },
  {
    title: "Financial Inclusion",
    href: "/projects/financial-inclusion",
    description: "Credit access simulator",
    number: "IV",
    accentColor: "border-l-danger",
  },
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/research", label: "Research" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

const mobileNavLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Work" },
  { href: "/research", label: "Research" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop sidebar — white, elegant, editorial */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:right-0 lg:top-0 lg:h-screen lg:w-[280px] bg-surface border-l border-navy/[0.06] overflow-y-auto z-40">
        {/* Header */}
        <div className="p-6 border-b border-navy/[0.06]">
          <Link href="/projects" className="block group">
            <span className="text-[0.65rem] font-mono tracking-[0.2em] uppercase text-muted group-hover:text-gold transition-colors duration-300">
              Interactive
            </span>
            <h2 className="text-base font-heading font-semibold text-navy mt-0.5 tracking-tight group-hover:text-gold transition-colors duration-300">
              Projects
            </h2>
          </Link>
        </div>

        {/* Project cards */}
        <div className="flex-1 p-4 space-y-1">
          {projects.map((project) => (
            <motion.div
              key={project.href}
              whileHover={{ x: -3 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            >
              <Link
                href={project.href}
                className={`block p-3.5 border-l-2 ${project.accentColor} hover:bg-navy/[0.02] transition-all duration-300 ${
                  pathname === project.href ? "bg-navy/[0.04]" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xs font-heading font-semibold text-navy/15 leading-none mt-0.5 min-w-[1.2rem]">
                    {project.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-body font-medium text-navy leading-tight tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-[0.7rem] text-muted mt-1 leading-snug font-body">
                      {project.description}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Scroll-spy section navigation */}
        <SectionNav />

        {/* Navigation */}
        <nav className="p-4 pt-3 border-t border-navy/[0.06]" aria-label="Main navigation">
          <ul className="space-y-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block px-3 py-2 text-sm font-body transition-all duration-300 ${
                    pathname === link.href
                      ? "text-gold font-medium"
                      : "text-navy/40 hover:text-navy/70"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Mobile bottom navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface/95 backdrop-blur-lg border-t border-navy/[0.06] z-50" aria-label="Mobile navigation" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
        <div className="flex justify-around py-2.5">
          {mobileNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center px-2 py-1 text-[0.65rem] font-medium tracking-wide transition-colors duration-300 ${
                pathname === link.href || (link.href === "/projects" && pathname.startsWith("/projects"))
                  ? "text-gold"
                  : "text-navy/35 hover:text-navy/60"
              }`}
            >
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
