"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

export default function InsightsPage() {
  return (
    <div className="space-y-14 pb-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="label-editorial">Policy Analysis</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-navy mt-2 mb-2">
          Insights
        </h1>
        <p className="text-navy/50 text-sm">
          Policy briefs and analytical notes on development challenges in Central Asia
        </p>
      </motion.div>

      {/* Featured Policy Brief */}
      <motion.article
        id="policy-brief"
        data-section="Policy Brief"
        custom={1}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="border border-navy/[0.06] bg-surface"
      >
        {/* Brief Header */}
        <div className="p-6 sm:p-8 lg:p-10 border-b border-navy/[0.06]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-body text-muted mb-4">
            <span>Amirbek Akhrorov</span>
            <span className="hidden sm:inline" aria-hidden="true">&middot;</span>
            <span>January 2026</span>
            <span className="hidden sm:inline" aria-hidden="true">&middot;</span>
            <span>5 min read</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy leading-tight tracking-tight">
            Financial Inclusion in Uzbekistan: Bridging the Last Mile
          </h2>
          <div className="rule-accent mt-6" />
        </div>

        {/* Brief Content */}
        <div className="p-6 sm:p-8 lg:p-10 space-y-10">
          {/* Executive Summary */}
          <section id="executive-summary" data-section="Executive Summary">
            <h3 className="text-xs font-body font-medium tracking-[0.15em] uppercase text-muted mb-4">
              Executive Summary
            </h3>
            <p className="text-sm sm:text-base text-darktext/80 leading-relaxed font-medium">
              Uzbekistan has made significant progress in financial inclusion since 2017,
              with bank account ownership rising from 37% to an estimated 52% by 2025. Yet
              48% of the adult population &mdash; disproportionately women, rural residents,
              and informal sector workers &mdash; remain outside the formal financial system.
              This brief examines three policy levers that could close the gap by 2030.
            </p>
          </section>

          <div className="rule-thin" />

          {/* Section 1 */}
          <section id="current-landscape" data-section="Current Landscape">
            <h3 className="text-lg sm:text-xl font-heading font-semibold text-navy mb-5">
              1. The Current Landscape
            </h3>
            <div className="space-y-4 text-sm sm:text-base text-darktext/80 leading-relaxed">
              <p>
                The Global Findex 2021 survey places Uzbekistan below the Central Asian
                average (65%) in financial account ownership, despite being the region&apos;s
                most populous economy. The gap is not uniform: Tashkent City has 71%
                penetration while Karakalpakstan sits at just 28%. The gender gap compounds
                this geography &mdash; only 41% of women hold formal accounts compared to 63%
                of men.
              </p>
              <p>
                Three structural barriers persist: (1) physical distance from bank branches
                in rural areas, (2) distrust of formal institutions rooted in Soviet-era
                experience, and (3) credit scoring systems that exclude the 60% of the
                workforce operating in the informal economy.
              </p>
            </div>
          </section>

          <div className="rule-thin" />

          {/* Section 2 */}
          <section id="policy-levers" data-section="Policy Levers">
            <h3 className="text-lg sm:text-xl font-heading font-semibold text-navy mb-5">
              2. Three Policy Levers
            </h3>

            {/* 2.1 */}
            <div className="mb-8">
              <h4 className="text-base font-heading font-semibold text-navy mb-3">
                2.1 Mobile-First Banking Infrastructure
              </h4>
              <p className="text-sm sm:text-base text-darktext/80 leading-relaxed">
                The Central Bank of Uzbekistan&apos;s 2023 mobile payments regulation created
                the legal framework for mobile money operators. However, adoption remains
                below potential. Our analysis suggests that expanding mobile banking agent
                networks from 12,000 to 35,000 points &mdash; targeting bazaars, mahalla
                community centers, and rural post offices &mdash; could increase account
                ownership by 15 percentage points within three years. The cost-benefit ratio
                is favorable: each mobile agent costs approximately $200 to onboard versus
                $50,000 for a traditional bank branch.
              </p>
            </div>

            {/* 2.2 */}
            <div className="mb-8">
              <h4 className="text-base font-heading font-semibold text-navy mb-3">
                2.2 Alternative Credit Scoring
              </h4>
              <p className="text-sm sm:text-base text-darktext/80 leading-relaxed">
                Traditional credit scoring rejects approximately 40% of applicants who would
                actually repay their loans. At AloqaBank, our pilot incorporating utility
                payment history, mobile top-up patterns, and agricultural input purchases
                into the scoring model increased the eligible borrower pool by 18% without
                increasing default rates. Scaling this approach nationally requires three
                regulatory actions: (1) a data-sharing framework between utility providers
                and financial institutions, (2) consumer consent and data protection
                standards, and (3) Central Bank guidance on acceptable alternative data
                sources.
              </p>
            </div>

            {/* 2.3 */}
            <div>
              <h4 className="text-base font-heading font-semibold text-navy mb-3">
                2.3 Targeted Financial Literacy
              </h4>
              <p className="text-sm sm:text-base text-darktext/80 leading-relaxed">
                Supply-side interventions (more branches, better products) are necessary but
                insufficient. Demand-side barriers &mdash; particularly among women and older
                populations &mdash; require targeted financial literacy programs.
                Uzbekistan&apos;s mahalla community governance system provides a unique
                delivery channel that no other Central Asian country possesses. A $10M
                mahalla-based financial literacy program could reach 2 million adults over two
                years at a cost of $5 per person &mdash; among the lowest delivery costs
                globally.
              </p>
            </div>
          </section>

          {/* Pull Quote */}
          <div className="my-10">
            <blockquote className="pull-quote">
              &ldquo;The question is not whether Uzbekistan can achieve universal financial
              inclusion &mdash; the institutional infrastructure exists. The question is
              whether policy sequencing will prioritize the hardest-to-reach populations or
              leave them for last.&rdquo;
            </blockquote>
          </div>

          <div className="rule-thin" />

          {/* Section 3 */}
          <section id="recommendations" data-section="Recommendations">
            <h3 className="text-lg sm:text-xl font-heading font-semibold text-navy mb-5">
              3. Recommendations
            </h3>
            <ol className="space-y-4 text-sm sm:text-base text-darktext/80 leading-relaxed list-none">
              <li className="flex gap-3">
                <span className="text-gold font-heading font-semibold shrink-0 mt-0.5">1.</span>
                <span>
                  <strong className="text-navy">Expand mobile agent networks</strong> to
                  35,000 points by 2028, prioritizing rural mahallas and bazaars as
                  distribution points.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold font-heading font-semibold shrink-0 mt-0.5">2.</span>
                <span>
                  <strong className="text-navy">Establish a national alternative credit data framework,</strong>{" "}
                  enabling regulated sharing of utility and telecommunications data for
                  credit scoring.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold font-heading font-semibold shrink-0 mt-0.5">3.</span>
                <span>
                  <strong className="text-navy">Launch a $10M mahalla-based financial literacy program</strong>{" "}
                  targeting women and informal sector workers, leveraging existing community
                  governance infrastructure.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold font-heading font-semibold shrink-0 mt-0.5">4.</span>
                <span>
                  <strong className="text-navy">Mandate gender-disaggregated reporting</strong>{" "}
                  for all financial institutions, creating accountability for closing the
                  22-percentage-point gender gap.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold font-heading font-semibold shrink-0 mt-0.5">5.</span>
                <span>
                  <strong className="text-navy">Create a Financial Inclusion Innovation Fund</strong>{" "}
                  ($5M) to support fintech startups developing products for underserved
                  populations.
                </span>
              </li>
            </ol>
          </section>

          <div className="rule-thin" />

          {/* Brief Footer */}
          <footer className="space-y-3">
            <p className="text-xs text-muted italic leading-relaxed">
              The views expressed in this brief are those of the author and do not represent
              the positions of any affiliated institution.
            </p>
            <p className="text-xs text-muted leading-relaxed">
              <span className="font-medium text-navy/50">Data sources:</span> World Bank
              Global Findex 2021, Central Bank of Uzbekistan Statistical Bulletin 2024,
              author&apos;s calculations from AloqaBank pilot data.
            </p>
          </footer>
        </div>
      </motion.article>

      {/* More Insights Coming Soon */}
      <motion.section
        custom={2}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <span className="label-editorial">Forthcoming</span>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy mt-2 mb-3">
          More Insights Coming Soon
        </h2>
        <div className="rule-accent mb-8" />

        <div className="grid sm:grid-cols-2 gap-6">
          {/* Placeholder Card 1 */}
          <div className="border border-navy/[0.06] bg-surface p-6 sm:p-8">
            <span className="text-xs font-body text-muted">Coming Q2 2026</span>
            <h3 className="text-base sm:text-lg font-heading font-semibold text-navy mt-2 leading-snug">
              Agricultural Water Pricing Reform: Lessons from the Fergana Valley
            </h3>
            <div className="rule-thin mt-6" />
            <p className="text-xs text-navy/30 mt-4 font-body tracking-wide uppercase">
              In preparation
            </p>
          </div>

          {/* Placeholder Card 2 */}
          <div className="border border-navy/[0.06] bg-surface p-6 sm:p-8">
            <span className="text-xs font-body text-muted">Coming Q3 2026</span>
            <h3 className="text-base sm:text-lg font-heading font-semibold text-navy mt-2 leading-snug">
              Fiscal Multipliers in Post-Soviet Transition Economies: Evidence from Uzbekistan
            </h3>
            <div className="rule-thin mt-6" />
            <p className="text-xs text-navy/30 mt-4 font-body tracking-wide uppercase">
              In preparation
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
