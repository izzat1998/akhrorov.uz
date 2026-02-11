"use client";

import { motion } from "framer-motion";
import Timeline from "@/components/ui/Timeline";
import type { TimelineEntry } from "@/components/ui/Timeline";
import { experience } from "@/data/cv";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const timelineEntries: TimelineEntry[] = experience.map((exp) => ({
  date: exp.period,
  title: exp.role,
  subtitle: `${exp.company} — ${exp.location} | ${exp.type}`,
  content: (
    <div>
      <ul className="space-y-2 mt-1">
        {exp.highlights.map((highlight, j) => (
          <li key={j} className="flex items-start gap-2">
            <span className="mt-1.5 w-1 h-1 rounded-full bg-wbblue shrink-0" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-1.5 mt-4">
        {exp.skills.map((skill) => (
          <span
            key={skill}
            className="text-xs bg-navy/5 text-navy/70 px-2 py-0.5 rounded"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  ),
}));

export default function ExperiencePage() {
  return (
    <div className="space-y-12 pb-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-2">
          Experience
        </h1>
        <p className="text-navy/50 text-sm">
          Professional journey across consulting, government, and banking
        </p>
      </motion.div>

      {/* Timeline */}
      <motion.section
        id="timeline"
        data-section="Professional Timeline"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <Timeline entries={timelineEntries} />
      </motion.section>
    </div>
  );
}
