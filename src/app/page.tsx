"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import MetricCounter from "@/components/ui/MetricCounter";
import Card from "@/components/ui/Card";
import {
  personalInfo,
  experience,
  research,
  metrics,
} from "@/data/cv";

const experienceHighlights = [
  {
    company: experience[0].company,
    role: experience[0].role,
    metric: "80% time saved",
    description:
      "Built developer time-tracking workflow, turning daily logs into actionable reports for major banking clients",
    skills: experience[0].skills.slice(0, 3),
    number: "01",
  },
  {
    company: experience[1].company,
    role: experience[1].role,
    metric: "Agriculture sector analysis",
    description:
      "Implemented SWOT analysis for Cabinet decrees and situational analysis of agriculture and irrigation performance",
    skills: experience[1].skills.slice(0, 3),
    number: "02",
  },
  {
    company: experience[2].company,
    role: experience[2].role,
    metric: "3 new credit products",
    description:
      "Increased bank's credit portfolio with new credit products and improved creditworthiness scoring calculations",
    skills: experience[2].skills.slice(0, 3),
    number: "03",
  },
];

export default function HomePage() {
  return (
    <div className="pb-16">
      {/* Hero Section — Editorial, Left-aligned */}
      <section id="hero" data-section="Hero" className="pt-12 sm:pt-20 pb-16 sm:pb-24">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="label-editorial mb-6">
            Development Economics &middot; Data Analysis &middot; Central Asia
          </div>

          <h1 className="text-display-md sm:text-display-lg lg:text-display-xl font-heading text-navy mb-8 max-w-3xl text-balance">
            {personalInfo.name}
          </h1>

          <div className="rule-accent mb-8" />

          <p className="text-lg sm:text-xl text-darktext/60 max-w-xl leading-relaxed font-body">
            {personalInfo.tagline}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center gap-4 mt-10"
        >
          <Link
            href="/projects"
            className="px-7 py-3.5 bg-navy text-white font-body font-medium text-sm tracking-wide hover:bg-navy/85 transition-all duration-300"
          >
            View Interactive Projects
          </Link>
          <Link
            href="/cv"
            className="px-7 py-3.5 border border-navy/20 text-navy font-body font-medium text-sm tracking-wide hover:border-gold hover:text-gold transition-all duration-300"
          >
            Download CV
          </Link>
        </motion.div>
      </section>

      {/* Metrics — Large editorial numbers with thin rules */}
      <section id="metrics" data-section="Key Metrics" className="mb-20">
        <div className="rule-thin mb-10" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <MetricCounter end={metrics.researchPapers} suffix="+" label="Research Papers" />
          <MetricCounter end={metrics.sectorExperience} suffix="+" label="Sectors" />
          <MetricCounter
            end={metrics.gpa}
            label="GPA (out of 5)"
            decimals={2}
          />
          <MetricCounter end={metrics.ielts} label="IELTS Score" />
        </div>
        <div className="rule-thin mt-10" />
      </section>

      {/* Experience Highlights — Editorial numbered entries */}
      <section id="experience" data-section="Experience" className="mb-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="label-editorial mb-3">Professional Experience</div>
          <h2 className="text-display-md sm:text-3xl font-heading text-navy mb-3 text-balance">
            Impact-driven roles across consulting, government, and banking
          </h2>
          <div className="rule-accent mt-4 mb-10" />
        </motion.div>

        <div className="space-y-0">
          {experienceHighlights.map((item, i) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="rule-thin" />
              <div className="grid grid-cols-[auto_1fr] gap-6 sm:gap-8 py-8">
                {/* Number */}
                <span className="text-5xl sm:text-6xl font-heading font-bold text-navy/[0.06] leading-none pt-1">
                  {item.number}
                </span>

                {/* Content */}
                <div>
                  <div className="label-editorial mb-2">{item.company}</div>
                  <h3 className="text-lg sm:text-xl font-heading font-semibold text-navy mb-1.5">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-gold mb-3">
                    {item.metric}
                  </p>
                  <p className="text-sm text-darktext/60 leading-relaxed max-w-lg">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono bg-navy/[0.04] text-navy/60 px-2.5 py-1 border border-navy/[0.06]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="rule-thin" />
        </div>

        <div className="mt-6">
          <Link
            href="/experience"
            className="text-sm font-medium text-gold hover:text-navy transition-colors duration-300"
          >
            View full experience &rarr;
          </Link>
        </div>
      </section>

      {/* Featured Research — Editorial card layout */}
      <section id="research" data-section="Research" className="mb-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="label-editorial mb-3">Academic Research</div>
              <h2 className="text-display-md sm:text-3xl font-heading text-navy text-balance">
                Selected Publications
              </h2>
            </div>
            <Link
              href="/research"
              className="hidden sm:inline-flex text-sm font-medium text-gold hover:text-navy transition-colors duration-300"
            >
              View all &rarr;
            </Link>
          </div>
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
          {research.map((paper, i) => (
            <motion.div
              key={paper.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="min-w-[300px] sm:min-w-[340px] snap-start"
            >
              <Card className="h-full flex flex-col">
                <span className="label-editorial mb-3">
                  {paper.date}
                </span>
                <h3 className="text-base font-heading font-semibold text-navy mb-3 leading-snug">
                  {paper.title}
                </h3>
                <p className="text-sm text-darktext/50 leading-relaxed flex-1 line-clamp-3">
                  {paper.abstract}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-navy/[0.06]">
                  {paper.methodology.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono text-gold px-2 py-0.5 border border-gold/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
        <Link
          href="/research"
          className="sm:hidden inline-flex text-sm font-medium text-gold hover:text-navy transition-colors mt-4"
        >
          View all research &rarr;
        </Link>
      </section>
    </div>
  );
}
