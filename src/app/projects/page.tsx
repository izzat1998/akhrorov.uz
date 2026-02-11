"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Uzbekistan Development Dashboard",
    href: "/projects/development-dashboard",
    description: "Live dashboard pulling real data from World Bank WDI API. Explore Uzbekistan's development trajectory and compare with Central Asian peers.",
    tags: ["World Bank API", "Plotly.js", "Real-time Data"],
    color: "border-wbblue",
  },
  {
    title: "Budget Impact Simulator",
    href: "/projects/budget-simulator",
    description: "Allocate national budget across sectors and see how decisions affect development outcomes in real-time.",
    tags: ["Economic Model", "Interactive", "Policy Analysis"],
    color: "border-gold",
  },
  {
    title: "Agricultural Sector Analysis",
    href: "/projects/agriculture-analysis",
    description: "Interactive choropleth map of Uzbekistan showing agricultural performance by region with reform timeline.",
    tags: ["Choropleth Map", "Regional Data", "Reform Analysis"],
    color: "border-success",
  },
  {
    title: "Credit Access & Financial Inclusion",
    href: "/projects/financial-inclusion",
    description: "Visualize financial inclusion gaps, simulate policy interventions, and demo credit scoring innovation.",
    tags: ["Global Findex", "Credit Scoring", "Gender Analysis"],
    color: "border-danger",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.1 },
  }),
};

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-navy">Interactive Projects</h1>
        <p className="text-navy/60 mt-2">
          Four interactive tools that transform CV line items into living proof of analytical capability.
        </p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <motion.div
            key={project.href}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
            variants={fadeUp}
          >
            <Link
              href={project.href}
              className={`block bg-surface rounded-xl border-l-4 ${project.color} p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all`}
            >
              <h2 className="text-xl font-heading font-bold text-navy mb-2">
                {project.title}
              </h2>
              <p className="text-sm text-navy/60 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-wbblue bg-wbblue/5 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
