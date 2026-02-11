"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export interface TimelineEntry {
  date: string;
  title: string;
  subtitle?: string;
  content: ReactNode;
}

interface TimelineProps {
  entries: TimelineEntry[];
}

export default function Timeline({ entries }: TimelineProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-navy/10" />

      <div className="space-y-8">
        {entries.map((entry, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="relative pl-12"
          >
            {/* Dot on timeline */}
            <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-wbblue border-2 border-surface" />

            {/* Date badge */}
            <span className="inline-block text-xs font-mono font-medium text-wbblue bg-wbblue/5 px-2 py-0.5 rounded mb-2">
              {entry.date}
            </span>

            <h3 className="text-lg font-heading font-bold text-navy">
              {entry.title}
            </h3>
            {entry.subtitle && (
              <p className="text-sm text-navy/60 font-medium mt-0.5">
                {entry.subtitle}
              </p>
            )}
            <div className="mt-2 text-sm text-darktext/80 leading-relaxed">
              {entry.content}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
