"use client";

import { motion } from "framer-motion";
import Timeline from "@/components/ui/Timeline";
import SkillBar from "@/components/ui/SkillBar";
import Card from "@/components/ui/Card";
import type { TimelineEntry } from "@/components/ui/Timeline";
import {
  personalInfo,
  education,
  skills,
  languages,
  certifications,
} from "@/data/cv";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const educationEntries: TimelineEntry[] = education.map((edu) => ({
  date: edu.period,
  title: `${edu.degree} in ${edu.field}`,
  subtitle: `${edu.institution} — ${edu.location}`,
  content: (
    <div className="flex flex-wrap gap-2 mt-1">
      {edu.gpa && (
        <span className="text-xs font-mono bg-gold/10 text-gold-dark px-2 py-0.5 rounded font-semibold">
          GPA: {edu.gpa}
        </span>
      )}
      {edu.honors && (
        <span className="text-xs font-mono bg-wbblue/10 text-wbblue px-2 py-0.5 rounded font-semibold">
          {edu.honors}
        </span>
      )}
    </div>
  ),
}));

const technicalSkills = skills.filter((s) => s.category === "technical");
const analyticalSkills = skills.filter((s) => s.category === "analytical");
const toolSkills = skills.filter((s) => s.category === "tools");

export default function AboutPage() {
  return (
    <div className="space-y-14 pb-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-2">
          About
        </h1>
        <p className="text-navy/50 text-sm">
          Background, education, and technical expertise
        </p>
      </motion.div>

      {/* Bio */}
      <motion.section
        id="bio"
        data-section="Bio"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <Card>
          <div className="space-y-4 text-sm sm:text-base text-darktext/80 leading-relaxed">
            <p>
              I am <strong className="text-navy">{personalInfo.name}</strong>, a
              development economist and data analyst based in{" "}
              {personalInfo.location}. My work sits at the intersection of
              economic research, data analysis, and policy design -- bridging
              the gap between quantitative evidence and development outcomes
              in Central Asia.
            </p>
            <p>
              With experience spanning government budget analysis at the{" "}
              <strong className="text-navy">Ministry of Finance</strong>,
              financial inclusion innovation at{" "}
              <strong className="text-navy">AloqaBank</strong>, and
              digitalization consulting at{" "}
              <strong className="text-navy">TUNE Consulting</strong>, I bring a
              multi-sector perspective to every analytical challenge. My research
              covers fiscal policy, agricultural reform, e-governance, and
              financial inclusion across the region.
            </p>
            <p>
              I am currently pursuing a Master of Economics and Data Science at
              New Uzbekistan University, where my graduation work focuses on the
              effective use of state budget funds in times of economic crises.
            </p>
          </div>
        </Card>
      </motion.section>

      {/* Why Development Economics */}
      <motion.section
        id="why-development"
        data-section="Why Development Economics"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <span className="label-editorial">Motivation</span>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy mt-2 mb-3">
          Why Development Economics
        </h2>
        <div className="rule-accent mb-8" />

        <div className="space-y-6 text-sm sm:text-base text-darktext/80 leading-relaxed">
          <p>
            My path to development economics was not theoretical — it was
            experiential. At the Ministry of Finance, I saw how budget allocation
            decisions made in conference rooms in Tashkent rippled outward to
            affect irrigation systems in Karakalpakstan and school enrollment in
            Surkhandarya. That connection between fiscal policy and human
            outcomes is what drives my work every day.
          </p>
          <p>
            At AloqaBank, I worked with borrowers who were creditworthy but
            invisible to traditional scoring systems — small business owners,
            women entrepreneurs, informal sector workers. Building an enhanced
            credit scoring model that could see them taught me that financial
            inclusion is not just a policy goal; it is a matter of economic
            justice — the kind of challenge that institutions like the World
            Bank, UNDP, and ADB tackle at scale.
          </p>
          <p>
            Central Asia is at a critical inflection point. Uzbekistan&apos;s
            post-2017 reforms — from cotton sector liberalization to banking
            modernization — represent one of the most ambitious economic
            transformation programs in the post-Soviet space. I want to help
            shape this transition, bringing both my technical skills and my
            first-hand understanding of the region&apos;s complexities to
            wherever the impact is greatest.
          </p>
        </div>

        <div className="my-10">
          <blockquote className="pull-quote">
            &ldquo;I don&apos;t want to study development from the outside. I want
            to build the analytical tools that help policymakers make better
            decisions for the people who need them most.&rdquo;
          </blockquote>
        </div>

        <div className="rule-thin my-8" />

        <h3 className="text-sm font-heading font-semibold text-navy/60 uppercase tracking-wider mb-4">
          Areas of Interest
        </h3>
        <ul className="space-y-2.5">
          {[
            "Poverty Reduction & Shared Prosperity in Central Asia",
            "Financial Inclusion & Digital Financial Services",
            "Fiscal Policy & Public Expenditure Management",
            "Agricultural Sector Reform & Rural Development",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-darktext/80">
              <span
                className="mt-[7px] block h-1.5 w-1.5 flex-shrink-0 bg-gold"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      </motion.section>

      {/* Video Introduction Placeholder */}
      <motion.section
        id="meet-amirbek"
        data-section="Meet Amirbek"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <span className="label-editorial">Introduction</span>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy mt-2 mb-3">
          Meet Amirbek
        </h2>
        <div className="rule-accent mb-8" />

        <div
          className="relative w-full border border-navy/[0.06]"
          style={{
            paddingBottom: "56.25%",
            background: "linear-gradient(to bottom, rgba(27,42,61,0.02), rgba(27,42,61,0.04))",
          }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {/* Play button */}
            <div className="flex h-12 w-12 items-center justify-center border border-navy/20">
              <div
                className="ml-1"
                style={{
                  width: 0,
                  height: 0,
                  borderTop: "8px solid transparent",
                  borderBottom: "8px solid transparent",
                  borderLeft: "14px solid #1B2A3D",
                  opacity: 0.4,
                }}
                aria-hidden="true"
              />
            </div>
            <p className="mt-4 text-sm text-navy/40 tracking-wide">
              A 60-second introduction — coming soon
            </p>
          </div>
        </div>
      </motion.section>

      {/* Education Timeline */}
      <motion.section
        id="education"
        data-section="Education"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-heading font-bold text-navy mb-6">
          Education
        </h2>
        <Timeline entries={educationEntries} />
      </motion.section>

      {/* Technical Skills */}
      <section id="skills" data-section="Technical Skills">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-2xl font-heading font-bold text-navy mb-6"
        >
          Technical Skills
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Programming & Data */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-heading font-semibold text-navy/60 uppercase tracking-wider mb-4">
              Programming & Data
            </h3>
            <div className="space-y-4">
              {technicalSkills.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </motion.div>

          {/* Analytical */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-heading font-semibold text-navy/60 uppercase tracking-wider mb-4">
              Analytical
            </h3>
            <div className="space-y-4">
              {analyticalSkills.map((skill) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color="bg-gold"
                />
              ))}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-heading font-semibold text-navy/60 uppercase tracking-wider mb-4">
              Tools & Platforms
            </h3>
            <div className="space-y-4">
              {toolSkills.map((skill) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color="bg-success"
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Languages */}
      <motion.section
        id="languages"
        data-section="Languages"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-heading font-bold text-navy mb-6">
          Languages
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {languages.map((lang) => (
            <Card key={lang.name} hover={false}>
              <div className="text-center">
                <h3 className="text-lg font-heading font-bold text-navy">
                  {lang.name}
                </h3>
                <p className="text-sm text-navy/60 mt-1">{lang.level}</p>
                {lang.certification && (
                  <span className="inline-block text-xs font-mono bg-gold/10 text-gold px-2 py-0.5 rounded mt-2 font-semibold">
                    {lang.certification}
                  </span>
                )}
                {/* Proficiency bar */}
                <div className="mt-3 h-1.5 bg-navy/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-full bg-wbblue"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </motion.section>

      {/* Certifications */}
      <motion.section
        id="certifications"
        data-section="Certifications"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-heading font-bold text-navy mb-6">
          Certifications
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert) => (
            <Card key={cert.name} hover={false}>
              <h3 className="text-sm font-heading font-bold text-navy leading-snug">
                {cert.name}
              </h3>
              <p className="text-xs text-navy/50 mt-1">{cert.issuer}</p>
              <span className="inline-block text-xs font-mono text-wbblue mt-2">
                {cert.year}
              </span>
            </Card>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
