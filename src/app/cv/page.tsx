"use client";

import {
  personalInfo,
  education,
  experience,
  research,
  skills,
  languages,
  certifications,
} from "@/data/cv";

export default function CVPage() {
  const technicalSkills = skills.filter((s) => s.category === "technical");
  const analyticalSkills = skills.filter((s) => s.category === "analytical");
  const toolSkills = skills.filter((s) => s.category === "tools");

  return (
    <>
      {/* Print-specific styles */}
      <style jsx global>{`
        @media print {
          /* Hide non-CV elements */
          header,
          aside,
          footer,
          nav,
          .no-print {
            display: none !important;
          }

          /* Remove sidebar margin */
          .lg\\:mr-\\[280px\\] {
            margin-right: 0 !important;
          }

          /* Remove grain overlay */
          .fixed.inset-0.bg-grain {
            display: none !important;
          }

          /* White background, black text */
          html,
          body {
            background: white !important;
            color: black !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          /* Reset page margins for tight fit */
          @page {
            margin: 0.5in 0.6in;
            size: A4;
          }

          /* Ensure the CV container fills the page */
          .cv-container {
            max-width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          /* Tighten spacing for print */
          .cv-section {
            margin-bottom: 0.6rem !important;
          }

          .cv-section-title {
            margin-bottom: 0.3rem !important;
          }

          /* Prevent page breaks inside sections */
          .cv-entry {
            break-inside: avoid;
          }

          /* Remove link underlines */
          a {
            text-decoration: none !important;
            color: inherit !important;
          }
        }
      `}</style>

      <div className="cv-container max-w-3xl mx-auto py-8 px-4 sm:px-0">
        {/* Print Button */}
        <div className="no-print mb-8 flex items-center gap-4">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white font-body font-medium text-sm tracking-wide hover:bg-gold transition-all duration-300"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z"
              />
            </svg>
            Print / Save as PDF
          </button>
          <span className="text-xs font-mono text-muted">
            Use &ldquo;Save as PDF&rdquo; in the print dialog for best results
          </span>
        </div>

        {/* ===== HEADER ===== */}
        <header className="cv-section mb-6">
          <h1
            className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-[0.15em] uppercase"
            style={{ letterSpacing: "0.15em" }}
          >
            {personalInfo.name.toUpperCase()}
          </h1>
          <p className="text-base font-body text-muted mt-1.5 tracking-wide">
            {personalInfo.title}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-3 text-[0.7rem] font-mono text-gold tracking-wide">
            <span>{personalInfo.email}</span>
            <span className="text-navy/20">|</span>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              linkedin.com/in/akhrorovamirbek
            </a>
            <span className="text-navy/20">|</span>
            <span>{personalInfo.phone}</span>
            <span className="text-navy/20">|</span>
            <span>{personalInfo.location}</span>
          </div>
          <div className="mt-4 h-[1px] bg-navy/15" />
        </header>

        {/* ===== PROFILE ===== */}
        <section className="cv-section mb-6">
          <h2 className="cv-section-title text-sm font-heading font-semibold text-navy uppercase tracking-[0.1em] mb-2">
            Profile
          </h2>
          <p className="text-[0.82rem] font-body text-darktext/75 leading-relaxed">
            Development economist with experience across government fiscal
            policy, banking, and consulting in Central Asia. Specializing in
            data-driven policy analysis, financial inclusion, and agricultural
            sector reform. Pursuing Master of Economics and Data Science with focus
            on fiscal analysis and statistical modelling in transition economies.
          </p>
        </section>

        <div className="h-[1px] bg-navy/10 mb-5" />

        {/* ===== EDUCATION ===== */}
        <section className="cv-section mb-6">
          <h2 className="cv-section-title text-sm font-heading font-semibold text-navy uppercase tracking-[0.1em] mb-3">
            Education
          </h2>
          <div className="space-y-1.5">
            {education.map((edu) => (
              <div key={edu.institution + edu.degree} className="cv-entry">
                <p className="text-[0.82rem] font-body text-darktext leading-snug">
                  <span className="font-semibold">{edu.degree} {edu.field}</span>
                  <span className="text-muted"> — </span>
                  <span>{edu.institution}</span>
                  <span className="text-muted"> ({edu.period})</span>
                  {edu.gpa && (
                    <>
                      <span className="text-muted"> — </span>
                      <span className="text-gold font-medium">
                        GPA: {edu.gpa}
                      </span>
                    </>
                  )}
                  {edu.honors && (
                    <>
                      <span className="text-muted">, </span>
                      <span className="italic text-darktext/60">
                        {edu.honors}
                      </span>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="h-[1px] bg-navy/10 mb-5" />

        {/* ===== EXPERIENCE ===== */}
        <section className="cv-section mb-6">
          <h2 className="cv-section-title text-sm font-heading font-semibold text-navy uppercase tracking-[0.1em] mb-3">
            Professional Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.company + exp.role} className="cv-entry">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-[0.82rem] font-body font-semibold text-navy">
                    {exp.company}
                  </span>
                  <span className="text-navy/20">|</span>
                  <span className="text-[0.82rem] font-body text-darktext">
                    {exp.role}
                  </span>
                  <span className="text-navy/20">|</span>
                  <span className="text-[0.75rem] font-mono text-muted">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-1.5 space-y-1 ml-4">
                  {exp.highlights.slice(0, 3).map((h, i) => (
                    <li
                      key={i}
                      className="text-[0.78rem] font-body text-darktext/70 leading-snug list-disc"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="h-[1px] bg-navy/10 mb-5" />

        {/* ===== RESEARCH ===== */}
        <section className="cv-section mb-6">
          <h2 className="cv-section-title text-sm font-heading font-semibold text-navy uppercase tracking-[0.1em] mb-3">
            Research
          </h2>
          <div className="space-y-2.5">
            {research.map((r) => (
              <div key={r.title} className="cv-entry">
                <p className="text-[0.82rem] font-body text-darktext leading-snug">
                  <span className="font-semibold">{r.title}</span>
                  <span className="text-muted"> — {r.date} — </span>
                  <span className="text-darktext/65">
                    {r.keyFindings[0]}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="h-[1px] bg-navy/10 mb-5" />

        {/* ===== SKILLS ===== */}
        <section className="cv-section mb-6">
          <h2 className="cv-section-title text-sm font-heading font-semibold text-navy uppercase tracking-[0.1em] mb-3">
            Skills
          </h2>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <h3 className="text-[0.72rem] font-body font-semibold text-gold uppercase tracking-wider mb-1.5">
                Technical
              </h3>
              <ul className="space-y-0.5">
                {technicalSkills.map((s) => (
                  <li
                    key={s.name}
                    className="text-[0.78rem] font-body text-darktext/70"
                  >
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[0.72rem] font-body font-semibold text-gold uppercase tracking-wider mb-1.5">
                Analytical
              </h3>
              <ul className="space-y-0.5">
                {analyticalSkills.map((s) => (
                  <li
                    key={s.name}
                    className="text-[0.78rem] font-body text-darktext/70"
                  >
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[0.72rem] font-body font-semibold text-gold uppercase tracking-wider mb-1.5">
                Tools
              </h3>
              <ul className="space-y-0.5">
                {toolSkills.map((s) => (
                  <li
                    key={s.name}
                    className="text-[0.78rem] font-body text-darktext/70"
                  >
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="h-[1px] bg-navy/10 mb-5" />

        {/* ===== LANGUAGES ===== */}
        <section className="cv-section mb-6">
          <h2 className="cv-section-title text-sm font-heading font-semibold text-navy uppercase tracking-[0.1em] mb-2">
            Languages
          </h2>
          <p className="text-[0.82rem] font-body text-darktext/75">
            {languages
              .map((l) => {
                let display = `${l.name} (${l.level}`;
                if (l.certification) display += `, ${l.certification}`;
                display += ")";
                return display;
              })
              .join(" \u00B7 ")}
          </p>
        </section>

        <div className="h-[1px] bg-navy/10 mb-5" />

        {/* ===== CERTIFICATIONS ===== */}
        <section className="cv-section mb-6">
          <h2 className="cv-section-title text-sm font-heading font-semibold text-navy uppercase tracking-[0.1em] mb-2">
            Certifications
          </h2>
          <ul className="space-y-1">
            {certifications.map((c) => (
              <li
                key={c.name}
                className="text-[0.82rem] font-body text-darktext/75"
              >
                {c.name}{" "}
                <span className="text-muted">
                  — {c.issuer}, {c.year}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
