"use client";

import { useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface Section {
  id: string;
  label: string;
}

export default function SectionNav() {
  const pathname = usePathname();
  const [sections, setSections] = useState<Section[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  // Scan the DOM for [data-section] elements whenever the page changes
  const scanSections = useCallback(() => {
    const elements = document.querySelectorAll("[data-section]");
    const found: Section[] = [];
    elements.forEach((el) => {
      const id = el.id;
      const label = el.getAttribute("data-section") || "";
      if (id && label) found.push({ id, label });
    });
    setSections(found);
    setActiveId("");
  }, []);

  // Re-scan when pathname changes (page navigation)
  useEffect(() => {
    // Small delay to let the new page render
    const timer = setTimeout(scanSections, 150);
    return () => clearTimeout(timer);
  }, [pathname, scanSections]);

  // IntersectionObserver to track active section
  useEffect(() => {
    if (sections.length === 0) return;

    const observerOptions: IntersectionObserverInit = {
      rootMargin: "-10% 0px -60% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      // Find the most visible entry that's intersecting
      const intersecting = entries.filter((e) => e.isIntersecting);
      if (intersecting.length > 0) {
        // Pick the one closest to the top
        const top = intersecting.reduce((a, b) =>
          a.boundingClientRect.top < b.boundingClientRect.top ? a : b
        );
        setActiveId(top.target.id);
      }
    }, observerOptions);

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  if (sections.length === 0) return null;

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="px-5 py-4 border-b border-navy/[0.06]"
      >
        <span className="text-[0.6rem] font-mono tracking-[0.2em] uppercase text-muted block mb-3">
          On this page
        </span>
        <ul className="space-y-0.5">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => handleClick(id)}
                className={`block w-full text-left px-2.5 py-1.5 text-[0.78rem] font-body rounded-sm transition-all duration-200 ${
                  activeId === id
                    ? "text-gold font-medium bg-gold/[0.04]"
                    : "text-navy/35 hover:text-navy/60"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`w-1 h-1 rounded-full shrink-0 transition-colors duration-200 ${
                      activeId === id ? "bg-gold" : "bg-navy/10"
                    }`}
                  />
                  {label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </motion.div>
    </AnimatePresence>
  );
}
