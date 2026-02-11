"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Card from "@/components/ui/Card";
import { research } from "@/data/cv";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.08 },
  }),
};

export default function ResearchPage() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <div className="space-y-12 pb-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-2">
          Research
        </h1>
        <p className="text-navy/50 text-sm">
          Publications with actionable policy recommendations for development
          practitioners
        </p>
      </motion.div>

      {/* Research Cards Grid */}
      <div id="publications" data-section="Publications" className="grid sm:grid-cols-2 gap-6">
        {research.map((paper, i) => {
          const isExpanded = expandedIndex === i;

          return (
            <motion.div
              key={paper.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              variants={fadeUp}
            >
              <Card
                onClick={() =>
                  setExpandedIndex(isExpanded ? null : i)
                }
                className="h-full flex flex-col"
              >
                {/* Date */}
                <span className="text-xs font-mono text-navy/40 mb-2">
                  {paper.date}
                </span>

                {/* Title */}
                <h3 className="text-base font-heading font-bold text-navy mb-2 leading-snug">
                  {paper.title}
                </h3>

                {/* Abstract */}
                <p
                  className={`text-sm text-darktext/70 leading-relaxed ${
                    isExpanded ? "" : "line-clamp-3"
                  }`}
                >
                  {paper.abstract}
                </p>

                {/* Policy Implication — always visible */}
                <div className="border-l-2 border-gold pl-4 my-4">
                  <span className="text-[0.65rem] font-mono tracking-[0.15em] uppercase text-gold mb-1 block">
                    Policy Implication
                  </span>
                  <p className="text-sm font-heading italic text-navy/80 leading-relaxed">
                    {paper.policyImplication}
                  </p>
                </div>

                {/* Expanded: Key Findings */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 pt-4 border-t border-navy/5">
                        <h4 className="text-xs font-heading font-semibold text-navy/60 uppercase tracking-wider mb-2">
                          Key Findings
                        </h4>
                        <ul className="space-y-1.5">
                          {paper.keyFindings.map((finding, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-2 text-sm text-darktext/70"
                            >
                              <span className="mt-1.5 w-1 h-1 rounded-full bg-gold shrink-0" />
                              {finding}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Methodology Tags */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {paper.methodology.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-gold/10 text-gold-dark px-2 py-0.5 rounded font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Expand hint */}
                <p className="text-xs text-navy/50 mt-3">
                  {isExpanded ? "Click to collapse" : "Click to expand"}
                </p>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
