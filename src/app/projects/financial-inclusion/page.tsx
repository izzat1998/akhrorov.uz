"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import SliderControl from "@/components/ui/SliderControl";
import InsightPanel from "@/components/ui/InsightPanel";
import LineChart from "@/components/charts/LineChart";
import BarChart from "@/components/charts/BarChart";
import {
  inclusionBenchmarks,
  genderGapData,
  DEFAULT_INTERVENTIONS,
  DEMO_PROFILES,
  projectInclusion,
  projectAllMetrics,
  calculateCreditScore,
  generateInterventionInsight,
  type InterventionParams,
  type CreditProfile,
} from "@/data/financial-inclusion";

// ─── Section 1: Benchmark Bar ────────────────────────────────────────────────

function BenchmarkBar({
  metric,
  uzbekistan,
  centralAsia,
  world,
  unit,
  index,
}: {
  metric: string;
  uzbekistan: number;
  centralAsia: number;
  world: number;
  unit: string;
  index: number;
}) {
  // Normalize bars so the largest value fills ~95% of the container
  // This makes small-value metrics (Credit Access: 11%) visually comparable
  const maxVal = Math.max(uzbekistan, centralAsia, world);
  const scale = (v: number) => (v / maxVal) * 95;

  return (
    <motion.div
      className="space-y-2"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
    >
      <h4 className="text-sm font-heading font-semibold text-navy">{metric}</h4>
      <div className="space-y-1.5">
        {/* Uzbekistan */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-navy/50 w-24 text-right shrink-0">Uzbekistan</span>
          <div className="flex-1 h-5 bg-navy/5 rounded-full overflow-hidden relative">
            <motion.div
              className="h-full rounded-full bg-wbblue"
              initial={{ width: 0 }}
              whileInView={{ width: `${scale(uzbekistan)}%` }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.12 + 0.2, ease: "easeOut" }}
            />
          </div>
          <span className="text-xs font-mono font-semibold text-wbblue w-10 shrink-0">
            {uzbekistan}{unit}
          </span>
        </div>
        {/* Central Asia */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-navy/50 w-24 text-right shrink-0">Central Asia</span>
          <div className="flex-1 h-5 bg-navy/5 rounded-full overflow-hidden relative">
            <motion.div
              className="h-full rounded-full bg-navy"
              initial={{ width: 0 }}
              whileInView={{ width: `${scale(centralAsia)}%` }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.12 + 0.3, ease: "easeOut" }}
            />
          </div>
          <span className="text-xs font-mono font-semibold text-navy w-10 shrink-0">
            {centralAsia}{unit}
          </span>
        </div>
        {/* World */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-navy/50 w-24 text-right shrink-0">World</span>
          <div className="flex-1 h-5 bg-navy/5 rounded-full overflow-hidden relative">
            <motion.div
              className="h-full rounded-full bg-gold"
              initial={{ width: 0 }}
              whileInView={{ width: `${scale(world)}%` }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.12 + 0.4, ease: "easeOut" }}
            />
          </div>
          <span className="text-xs font-mono font-semibold text-gold-dark w-10 shrink-0">
            {world}{unit}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Section 3: Score Display ────────────────────────────────────────────────

function ScoreDisplay({
  label,
  score,
  decision,
  isEnhanced,
}: {
  label: string;
  score: number;
  decision: "approved" | "denied" | "review";
  isEnhanced?: boolean;
}) {
  const pct = ((score - 300) / (850 - 300)) * 100;
  const thresholdPct = ((650 - 300) / (850 - 300)) * 100;

  const decisionColor =
    decision === "approved"
      ? "text-success"
      : decision === "denied"
      ? "text-danger"
      : "text-gold-dark";
  const decisionBg =
    decision === "approved"
      ? "bg-success/10"
      : decision === "denied"
      ? "bg-danger/10"
      : "bg-gold/10";
  const decisionLabel =
    decision === "approved"
      ? "Approved"
      : decision === "denied"
      ? "Denied"
      : "Under Review";

  return (
    <div className="bg-surface rounded-xl border border-navy/10 p-5 space-y-4 flex-1">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-heading font-semibold text-navy">{label}</h4>
        {isEnhanced && (
          <span className="text-[10px] font-semibold uppercase tracking-wider bg-wbblue/10 text-wbblue px-2 py-0.5 rounded-full">
            Alt Data
          </span>
        )}
      </div>

      {/* Score number */}
      <div className="text-center">
        <span className="text-4xl font-mono font-bold text-navy">{score}</span>
        <span className="text-sm text-navy/40 ml-1">/ 850</span>
      </div>

      {/* Score bar with gradient */}
      <div className="relative">
        <div className="h-3 rounded-full bg-gradient-to-r from-danger via-gold to-success overflow-hidden">
          <div
            className="absolute top-0 right-0 h-3 bg-navy/10 rounded-r-full"
            style={{ width: `${100 - pct}%` }}
          />
        </div>
        {/* Threshold line */}
        <div
          className="absolute top-0 h-3 w-0.5 bg-navy/70"
          style={{ left: `${thresholdPct}%` }}
        />
        <div
          className="absolute -bottom-4 text-[9px] text-navy/50 -translate-x-1/2"
          style={{ left: `${thresholdPct}%` }}
        >
          650
        </div>
      </div>

      {/* Decision */}
      <div className={`mt-4 text-center py-2 rounded-lg ${decisionBg}`}>
        <span className={`text-sm font-semibold ${decisionColor}`}>
          {decisionLabel}
        </span>
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function FinancialInclusionPage() {
  // Section 2: Intervention Simulator state
  const [interventions, setInterventions] = useState<InterventionParams>({
    ...DEFAULT_INTERVENTIONS,
  });
  const [toggles, setToggles] = useState({
    mobileBanking: true,
    microfinance: true,
    altCredit: false,
    literacy: false,
  });

  const projectionData = useMemo(
    () => projectInclusion(interventions),
    [interventions]
  );
  const insightText = useMemo(
    () => generateInterventionInsight(interventions),
    [interventions]
  );

  const allMetrics = useMemo(
    () => projectAllMetrics(interventions),
    [interventions]
  );

  const handleToggle = (key: keyof typeof toggles) => {
    const newToggles = { ...toggles, [key]: !toggles[key] };
    setToggles(newToggles);

    if (key === "altCredit") {
      setInterventions((prev) => ({
        ...prev,
        alternativeCreditScoring: !prev.alternativeCreditScoring,
      }));
    }
    // When toggling off, reset to default; toggling on restores slider control
    if (key === "mobileBanking" && toggles.mobileBanking) {
      setInterventions((prev) => ({
        ...prev,
        mobileBankingCoverage: DEFAULT_INTERVENTIONS.mobileBankingCoverage,
      }));
    }
    if (key === "microfinance" && toggles.microfinance) {
      setInterventions((prev) => ({
        ...prev,
        microfinanceBranches: DEFAULT_INTERVENTIONS.microfinanceBranches,
      }));
    }
    if (key === "literacy" && toggles.literacy) {
      setInterventions((prev) => ({
        ...prev,
        financialLiteracyBudget: DEFAULT_INTERVENTIONS.financialLiteracyBudget,
      }));
    }
  };

  // Section 3: Credit Scoring Demo state
  const [creditProfile, setCreditProfile] = useState<CreditProfile>({
    age: 24,
    monthlyIncome: 2500000,
    employmentType: "self-employed",
    creditHistory: "none",
  });

  const creditResult = useMemo(
    () => calculateCreditScore(creditProfile),
    [creditProfile]
  );

  const loadDemoProfile = (index: number) => {
    setCreditProfile({ ...DEMO_PROFILES[index].profile });
  };

  // Section 4: Gender gap chart data
  const genderChartData = genderGapData.map((d) => ({
    category: d.category,
    Male: d.male,
    Female: d.female,
  }));

  const genderGapCaptions: Record<string, string> = {
    "Account Access":
      "Women are 17 percentage points less likely to own a bank account, limiting economic participation.",
    "Formal Loan Access":
      "Only 7% of women have access to formal loans vs 15% of men, restricting entrepreneurship.",
    "Digital Payments":
      "A 13pp gap in digital payment usage leaves women further behind in the cashless transition.",
  };

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-navy">
          Credit Access & Financial Inclusion
        </h1>
        <p className="mt-2 text-navy/60 max-w-2xl">
          Analyzing financial inclusion gaps in Uzbekistan, simulating policy
          interventions, and demonstrating how alternative credit scoring can
          expand access for underserved borrowers.
        </p>
      </div>

      {/* ─── Section 1: Inclusion Overview ─────────────────────────────── */}
      <section id="overview" data-section="Inclusion Overview" className="space-y-6">
        <div>
          <h2 className="text-xl font-heading font-bold text-navy">
            Financial Inclusion Overview
          </h2>
          <p className="text-sm text-navy/50 mt-1">
            Uzbekistan vs Central Asia vs World averages
          </p>
        </div>

        <div className="bg-surface rounded-xl border border-navy/10 p-6 space-y-6">
          {inclusionBenchmarks.map((b, i) => (
            <BenchmarkBar key={b.metric} {...b} index={i} />
          ))}

          {/* Legend */}
          <div className="flex items-center gap-6 pt-2 border-t border-navy/5">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-wbblue" />
              <span className="text-xs text-navy/60">Uzbekistan</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-navy" />
              <span className="text-xs text-navy/60">Central Asia Avg</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gold" />
              <span className="text-xs text-navy/60">World Avg</span>
            </div>
          </div>

          <p className="text-[11px] text-navy/30 italic">
            Data: World Bank Global Findex 2021
          </p>
        </div>
      </section>

      {/* ─── Section 2: Intervention Simulator ──────────────────────────── */}
      <section id="simulator" data-section="Intervention Simulator" className="space-y-6">
        <div>
          <h2 className="text-xl font-heading font-bold text-navy">
            Intervention Simulator
          </h2>
          <p className="text-sm text-navy/50 mt-1">
            Toggle policies and adjust parameters to project impact on account
            ownership
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Controls panel */}
          <div className="lg:col-span-2 bg-surface rounded-xl border border-navy/10 p-5 space-y-5">
            {/* Mobile banking */}
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <button
                  onClick={() => handleToggle("mobileBanking")}
                  role="switch"
                  aria-checked={toggles.mobileBanking}
                  className={`relative w-10 h-5 rounded-full transition-colors ${
                    toggles.mobileBanking ? "bg-wbblue" : "bg-navy/15"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                      toggles.mobileBanking ? "translate-x-5" : ""
                    }`}
                  />
                </button>
                <span className="text-sm font-heading font-semibold text-navy">
                  Mobile Banking Expansion
                </span>
              </label>
              {toggles.mobileBanking && (
                <SliderControl
                  label="Coverage"
                  value={interventions.mobileBankingCoverage}
                  min={40}
                  max={90}
                  step={5}
                  unit="%"
                  onChange={(v) =>
                    setInterventions((prev) => ({
                      ...prev,
                      mobileBankingCoverage: v,
                    }))
                  }
                />
              )}
            </div>

            {/* Microfinance */}
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <button
                  onClick={() => handleToggle("microfinance")}
                  role="switch"
                  aria-checked={toggles.microfinance}
                  className={`relative w-10 h-5 rounded-full transition-colors ${
                    toggles.microfinance ? "bg-wbblue" : "bg-navy/15"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                      toggles.microfinance ? "translate-x-5" : ""
                    }`}
                  />
                </button>
                <span className="text-sm font-heading font-semibold text-navy">
                  Microfinance Scaling
                </span>
              </label>
              {toggles.microfinance && (
                <SliderControl
                  label="New Branches"
                  value={interventions.microfinanceBranches}
                  min={200}
                  max={800}
                  step={50}
                  unit=""
                  onChange={(v) =>
                    setInterventions((prev) => ({
                      ...prev,
                      microfinanceBranches: v,
                    }))
                  }
                />
              )}
            </div>

            {/* Alt credit scoring */}
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <button
                  onClick={() => handleToggle("altCredit")}
                  role="switch"
                  aria-checked={toggles.altCredit}
                  className={`relative w-10 h-5 rounded-full transition-colors ${
                    toggles.altCredit ? "bg-wbblue" : "bg-navy/15"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                      toggles.altCredit ? "translate-x-5" : ""
                    }`}
                  />
                </button>
                <span className="text-sm font-heading font-semibold text-navy">
                  Alternative Credit Scoring
                </span>
              </label>
              {toggles.altCredit && (
                <p className="text-xs text-navy/40 pl-[52px]">
                  Enables credit access using utility bills, mobile data, and
                  community reputation
                </p>
              )}
            </div>

            {/* Financial literacy */}
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <button
                  onClick={() => handleToggle("literacy")}
                  role="switch"
                  aria-checked={toggles.literacy}
                  className={`relative w-10 h-5 rounded-full transition-colors ${
                    toggles.literacy ? "bg-wbblue" : "bg-navy/15"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                      toggles.literacy ? "translate-x-5" : ""
                    }`}
                  />
                </button>
                <span className="text-sm font-heading font-semibold text-navy">
                  Financial Literacy Programs
                </span>
              </label>
              {toggles.literacy && (
                <SliderControl
                  label="Annual Budget"
                  value={interventions.financialLiteracyBudget}
                  min={2}
                  max={20}
                  step={1}
                  unit="M USD"
                  onChange={(v) =>
                    setInterventions((prev) => ({
                      ...prev,
                      financialLiteracyBudget: v,
                    }))
                  }
                />
              )}
            </div>

            {/* Key metrics */}
            <div className="pt-3 border-t border-navy/5">
              <div className="flex justify-between text-xs text-navy/50">
                <span>2032 Baseline</span>
                <span className="font-mono font-semibold">
                  {projectionData[projectionData.length - 1].baseline}%
                </span>
              </div>
              <div className="flex justify-between text-xs text-wbblue mt-1">
                <span>2032 With Interventions</span>
                <span className="font-mono font-semibold">
                  {projectionData[projectionData.length - 1].intervention}%
                </span>
              </div>
              <div className="flex justify-between text-xs text-gold-dark mt-1 font-semibold">
                <span>Projected Gain</span>
                <span className="font-mono">
                  +
                  {(
                    projectionData[projectionData.length - 1].intervention -
                    projectionData[projectionData.length - 1].baseline
                  ).toFixed(1)}
                  pp
                </span>
              </div>
            </div>
          </div>

          {/* Chart panel */}
          <div className="lg:col-span-3 bg-surface rounded-xl border border-navy/10 p-5 space-y-4">
            <h3 className="text-sm font-heading font-semibold text-navy">
              Bank Account Ownership Projection (2024-2032)
            </h3>
            <LineChart
              data={projectionData as unknown as Record<string, unknown>[]}
              xDataKey="year"
              series={[
                {
                  dataKey: "baseline",
                  name: "Baseline",
                  color: "#9CA3AF",
                },
                {
                  dataKey: "intervention",
                  name: "With Interventions",
                  color: "#0071BC",
                },
              ]}
              height={300}
              yLabel="Account Ownership (%)"
            />
            <InsightPanel title="Analysis">
              {insightText}
            </InsightPanel>
          </div>
        </div>

        {/* All 4 metrics projection summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {allMetrics.map((m) => (
            <motion.div
              key={m.metric}
              className="bg-surface rounded-xl border border-navy/10 p-4 text-center"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-[10px] font-heading font-semibold text-navy/40 uppercase tracking-wider">
                {m.metric}
              </p>
              <p className="text-2xl font-heading font-bold text-navy mt-1">
                {m.projected}%
              </p>
              <p className={`text-xs font-mono font-semibold mt-1 ${m.gain > 0 ? "text-success" : "text-navy/40"}`}>
                {m.gain > 0 ? `+${m.gain}pp` : "No change"}
              </p>
              <p className="text-[10px] text-navy/30 mt-0.5">
                vs {m.baseline}% baseline
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── Section 3: Credit Scoring Demo ─────────────────────────────── */}
      <section id="credit-scoring" data-section="Credit Scoring Demo" className="space-y-6">
        <div>
          <h2 className="text-xl font-heading font-bold text-navy">
            Credit Scoring Demo
          </h2>
          <p className="text-sm text-navy/50 mt-1">
            See how alternative data transforms credit decisions for underserved
            borrowers
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Input form */}
          <div className="lg:col-span-2 bg-surface rounded-xl border border-navy/10 p-5 space-y-5">
            {/* Demo profile presets */}
            <div>
              <p className="text-xs text-navy/40 mb-2 font-semibold uppercase tracking-wider">
                Quick Profiles
              </p>
              <div className="flex flex-wrap gap-2">
                {DEMO_PROFILES.map((dp, i) => (
                  <button
                    key={dp.label}
                    onClick={() => loadDemoProfile(i)}
                    className="text-xs px-3 py-1.5 rounded-full border border-navy/10 text-navy/70 hover:bg-wbblue/5 hover:border-wbblue/30 hover:text-wbblue transition-colors"
                  >
                    {dp.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {/* Age */}
              <div>
                <label className="block text-sm font-medium text-navy mb-1">
                  Age
                </label>
                <input
                  type="number"
                  min={18}
                  max={65}
                  value={creditProfile.age}
                  onChange={(e) =>
                    setCreditProfile((prev) => ({
                      ...prev,
                      age: Math.min(65, Math.max(18, Number(e.target.value) || 18)),
                    }))
                  }
                  className="w-full px-3 py-2 border border-navy/10 rounded-lg text-sm text-navy focus:outline-none focus:ring-2 focus:ring-wbblue/30 focus:border-wbblue/50"
                />
              </div>

              {/* Monthly Income */}
              <div>
                <label className="block text-sm font-medium text-navy mb-1">
                  Monthly Income (UZS)
                </label>
                <select
                  value={creditProfile.monthlyIncome}
                  onChange={(e) =>
                    setCreditProfile((prev) => ({
                      ...prev,
                      monthlyIncome: Number(e.target.value),
                    }))
                  }
                  className="w-full px-3 py-2 border border-navy/10 rounded-lg text-sm text-navy focus:outline-none focus:ring-2 focus:ring-wbblue/30 focus:border-wbblue/50 bg-white"
                >
                  <option value={800000}>800,000 UZS (~$60)</option>
                  <option value={1200000}>1,200,000 UZS (~$95)</option>
                  <option value={1800000}>1,800,000 UZS (~$140)</option>
                  <option value={2500000}>2,500,000 UZS (~$195)</option>
                  <option value={3500000}>3,500,000 UZS (~$275)</option>
                  <option value={5000000}>5,000,000 UZS (~$390)</option>
                  <option value={8000000}>8,000,000+ UZS (~$625+)</option>
                </select>
              </div>

              {/* Employment */}
              <div>
                <label className="block text-sm font-medium text-navy mb-1">
                  Employment Type
                </label>
                <select
                  value={creditProfile.employmentType}
                  onChange={(e) =>
                    setCreditProfile((prev) => ({
                      ...prev,
                      employmentType: e.target.value as CreditProfile["employmentType"],
                    }))
                  }
                  className="w-full px-3 py-2 border border-navy/10 rounded-lg text-sm text-navy focus:outline-none focus:ring-2 focus:ring-wbblue/30 focus:border-wbblue/50 bg-white"
                >
                  <option value="formal">Formal Employment</option>
                  <option value="self-employed">Self-Employed</option>
                  <option value="informal">Informal / Daily</option>
                  <option value="unemployed">Unemployed</option>
                </select>
              </div>

              {/* Credit History */}
              <div>
                <label className="block text-sm font-medium text-navy mb-1">
                  Credit History
                </label>
                <select
                  value={creditProfile.creditHistory}
                  onChange={(e) =>
                    setCreditProfile((prev) => ({
                      ...prev,
                      creditHistory: e.target.value as CreditProfile["creditHistory"],
                    }))
                  }
                  className="w-full px-3 py-2 border border-navy/10 rounded-lg text-sm text-navy focus:outline-none focus:ring-2 focus:ring-wbblue/30 focus:border-wbblue/50 bg-white"
                >
                  <option value="good">Good (Established)</option>
                  <option value="limited">Limited</option>
                  <option value="none">No Formal History</option>
                </select>
              </div>
            </div>
          </div>

          {/* Score results */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <ScoreDisplay
                label="Traditional Score"
                score={creditResult.traditional}
                decision={creditResult.traditionalDecision}
              />
              <ScoreDisplay
                label="Enhanced Score"
                score={creditResult.enhanced}
                decision={creditResult.enhancedDecision}
                isEnhanced
              />
            </div>

            {/* Explanation when scores diverge */}
            {creditResult.enhanced > creditResult.traditional && (
              <InsightPanel
                title="How Alternative Data Helps"
                variant={
                  creditResult.enhancedDecision === "approved" &&
                  creditResult.traditionalDecision !== "approved"
                    ? "success"
                    : "info"
                }
              >
                <p>
                  The enhanced model adds{" "}
                  <strong className="text-wbblue">
                    +{creditResult.enhanced - creditResult.traditional} points
                  </strong>{" "}
                  by incorporating alternative data sources: utility payment
                  consistency, mobile top-up regularity, and community
                  reputation.
                </p>
                {creditResult.enhancedDecision !== creditResult.traditionalDecision && (
                  <p className="mt-2">
                    This borrower would be{" "}
                    <strong className="text-danger">
                      {creditResult.traditionalDecision}
                    </strong>{" "}
                    under traditional scoring but{" "}
                    <strong className="text-success">
                      {creditResult.enhancedDecision}
                    </strong>{" "}
                    with the enhanced model — exactly the kind of creditworthy
                    borrower invisible to conventional systems.
                  </p>
                )}
              </InsightPanel>
            )}

            <InsightPanel title="About This Model" variant="info">
              Alternative data sources (utility bills, mobile usage patterns,
              community reputation) reveal creditworthy borrowers invisible to
              traditional scoring systems. This approach draws on Amirbek&apos;s
              work at AloqaBank analyzing credit risk models for underbanked
              populations.
            </InsightPanel>
          </div>
        </div>
      </section>

      {/* ─── Section 4: Gender Gap Analysis ─────────────────────────────── */}
      <section id="gender-gap" data-section="Gender Gap Analysis" className="space-y-6">
        <div>
          <h2 className="text-xl font-heading font-bold text-navy">
            Gender Gap Analysis
          </h2>
          <p className="text-sm text-navy/50 mt-1">
            Financial access disparities between men and women in Uzbekistan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {genderGapData.map((d, i) => (
            <motion.div
              key={d.category}
              className="bg-surface rounded-xl border border-navy/10 p-5 space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <h3 className="text-sm font-heading font-semibold text-navy">
                {d.category}
              </h3>
              <BarChart
                data={[genderChartData[i]]}
                xDataKey="category"
                series={[
                  { dataKey: "Male", name: "Male", color: "#002244" },
                  { dataKey: "Female", name: "Female", color: "#0071BC" },
                ]}
                height={180}
              />
              <div className="flex items-center justify-center gap-2">
                <span className="text-xs text-navy/50">Gap:</span>
                <span className="text-sm font-mono font-bold text-gold-dark">
                  {d.gap}pp
                </span>
              </div>
              <p className="text-xs text-navy/50 leading-relaxed">
                {genderGapCaptions[d.category]}
              </p>
            </motion.div>
          ))}
        </div>

        <InsightPanel title="Policy Implication" variant="warning">
          Gender-disaggregated data reveals that financial inclusion policies
          must explicitly target women to close persistent access gaps. Mobile
          banking and alternative credit scoring show the highest potential for
          reducing gender disparities, as they bypass traditional barriers like
          formal employment requirements and collateral demands.
        </InsightPanel>
      </section>

      {/* Source attribution */}
      <div className="text-xs text-navy/30 border-t border-navy/5 pt-4">
        Sources: World Bank Global Findex Database 2021, Central Bank of
        Uzbekistan, IMF Financial Access Survey. Projection models are
        simplified for demonstration purposes.
      </div>
    </div>
  );
}
