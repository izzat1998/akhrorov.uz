"use client";

import { useState, useCallback } from "react";
import SliderControl from "@/components/ui/SliderControl";
import InsightPanel from "@/components/ui/InsightPanel";
import BarChart from "@/components/charts/BarChart";
import {
  BudgetAllocation,
  DevelopmentOutcomes,
  TOTAL_BUDGET_USD,
  BASELINE_OUTCOMES,
  UZBEKISTAN_ACTUAL,
  SCENARIOS,
  calculateOutcomes,
  generateAnalysis,
} from "@/data/budget-model";

// Sector metadata: key, label, icon, color
const SECTORS: {
  key: keyof BudgetAllocation;
  label: string;
  icon: string;
  color: string;
}[] = [
  { key: "healthcare", label: "Healthcare", icon: "\u{1F3E5}", color: "#E63946" },
  { key: "education", label: "Education", icon: "\u{1F4DA}", color: "#0071BC" },
  { key: "agriculture", label: "Agriculture", icon: "\u{1F33E}", color: "#00A86B" },
  { key: "infrastructure", label: "Infrastructure", icon: "\u{1F3D7}\uFE0F", color: "#F4B400" },
  { key: "defense", label: "Defense", icon: "\u{1F6E1}\uFE0F", color: "#002244" },
  { key: "socialProtection", label: "Social Protection", icon: "\u{1F3DB}\uFE0F", color: "#7C3AED" },
  { key: "other", label: "Other", icon: "\u{1F4CA}", color: "#6B7280" },
];

// Indicator metadata
const INDICATORS: {
  key: keyof DevelopmentOutcomes;
  label: string;
  unit: string;
  higherIsBetter: boolean;
  format: (v: number) => string;
}[] = [
  {
    key: "hdi",
    label: "Human Development Index",
    unit: "",
    higherIsBetter: true,
    format: (v) => v.toFixed(3),
  },
  {
    key: "povertyRate",
    label: "Poverty Rate",
    unit: "%",
    higherIsBetter: false,
    format: (v) => v.toFixed(1) + "%",
  },
  {
    key: "literacyRate",
    label: "Literacy Rate",
    unit: "%",
    higherIsBetter: true,
    format: (v) => v.toFixed(1) + "%",
  },
  {
    key: "lifeExpectancy",
    label: "Life Expectancy",
    unit: " yrs",
    higherIsBetter: true,
    format: (v) => v.toFixed(1) + " yrs",
  },
  {
    key: "giniCoefficient",
    label: "Gini Coefficient",
    unit: "",
    higherIsBetter: false,
    format: (v) => v.toFixed(3),
  },
];

export default function BudgetSimulatorPage() {
  const [allocation, setAllocation] = useState<BudgetAllocation>({
    ...UZBEKISTAN_ACTUAL,
  });
  const [isCrisisMode, setIsCrisisMode] = useState(false);
  const [activeScenario, setActiveScenario] = useState<string>("uzbekistan");

  const totalBudget = isCrisisMode
    ? TOTAL_BUDGET_USD * 0.8
    : TOTAL_BUDGET_USD;

  // Outcomes for user allocation
  const outcomes = calculateOutcomes(allocation, isCrisisMode ? 0.8 : 1.0);
  // Outcomes for Uzbekistan baseline (always full budget)
  const baselineOutcomes = BASELINE_OUTCOMES;

  // Smart analysis
  const analysisInsights = generateAnalysis(allocation);

  // 100% sum constraint: when one slider changes, proportionally adjust others
  const handleSliderChange = useCallback(
    (changedKey: keyof BudgetAllocation, newValue: number) => {
      setAllocation((prev) => {
        const clamped = Math.max(0, Math.min(80, newValue));
        const oldValue = prev[changedKey];
        const diff = clamped - oldValue;

        if (diff === 0) return prev;

        // Calculate the total of all OTHER sectors
        const otherKeys = SECTORS.map((s) => s.key).filter(
          (k) => k !== changedKey
        );
        const otherTotal = otherKeys.reduce((sum, k) => sum + prev[k], 0);

        if (otherTotal === 0) {
          // Edge case: all others are 0, can't redistribute
          return prev;
        }

        const next = { ...prev, [changedKey]: clamped };

        // Proportionally adjust all others down/up
        const scaleFactor = (otherTotal - diff) / otherTotal;

        let remaining = 100 - clamped;
        const sorted = [...otherKeys].sort((a, b) => prev[b] - prev[a]);

        for (let i = 0; i < sorted.length; i++) {
          const k = sorted[i];
          if (i === sorted.length - 1) {
            // Last one takes the remainder to ensure exact 100
            next[k] = Math.max(0, Math.round(remaining));
          } else {
            const adjusted = Math.max(0, Math.round(prev[k] * scaleFactor));
            next[k] = adjusted;
            remaining -= adjusted;
          }
        }

        return next;
      });
      setActiveScenario("");
    },
    []
  );

  // Apply a scenario preset
  const applyScenario = useCallback((scenarioKey: string) => {
    const scenario = SCENARIOS[scenarioKey];
    if (!scenario) return;
    setAllocation({ ...scenario.allocation });
    setIsCrisisMode(scenarioKey === "crisis");
    setActiveScenario(scenarioKey);
  }, []);

  // Current total check (should always be 100)
  const total = SECTORS.reduce((sum, s) => sum + allocation[s.key], 0);

  // Bar chart data for allocation comparison
  const barChartData = SECTORS.map((s) => ({
    name: s.label,
    "Your Allocation": allocation[s.key],
    "UZB Actual": UZBEKISTAN_ACTUAL[s.key],
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-navy">
          Budget Impact Simulator
        </h1>
        <p className="text-navy/60 mt-2 max-w-2xl">
          Allocate Uzbekistan&apos;s national budget across sectors and see how
          your decisions affect key development outcomes in real-time.
        </p>
      </div>

      {/* Total budget display */}
      <div className="bg-surface rounded-xl border border-navy/10 p-5 flex flex-wrap items-center gap-6">
        <div>
          <p className="text-xs uppercase tracking-wider text-navy/40 font-heading font-semibold">
            Total Budget
          </p>
          <p className="text-2xl font-heading font-bold text-navy">
            ${totalBudget.toFixed(1)}B
            {isCrisisMode && (
              <span className="text-sm font-normal text-danger ml-2">
                (-20% crisis cut)
              </span>
            )}
          </p>
        </div>
        <div className="h-10 w-px bg-navy/10 hidden sm:block" />
        <div>
          <p className="text-xs uppercase tracking-wider text-navy/40 font-heading font-semibold">
            Baseline Year
          </p>
          <p className="text-2xl font-heading font-bold text-navy">2024</p>
        </div>
        <div className="h-10 w-px bg-navy/10 hidden sm:block" />
        <div>
          <p className="text-xs uppercase tracking-wider text-navy/40 font-heading font-semibold">
            Allocation Total
          </p>
          <p
            className={`text-2xl font-heading font-bold ${total === 100 ? "text-success" : "text-danger"}`}
          >
            {total}%
          </p>
        </div>
      </div>

      {/* Scenario presets */}
      <div id="scenarios" data-section="Scenario Presets">
        <h2 className="text-sm font-heading font-semibold text-navy/60 uppercase tracking-wider mb-3">
          Scenario Presets
        </h2>
        <div className="flex flex-wrap gap-2">
          {Object.entries(SCENARIOS).map(([key, scenario]) => (
            <button
              key={key}
              onClick={() => applyScenario(key)}
              className={`px-4 py-2 rounded-lg text-sm font-heading font-medium transition-all ${
                activeScenario === key
                  ? "bg-wbblue text-white shadow-md"
                  : "bg-white border border-navy/10 text-navy hover:border-wbblue/40 hover:text-wbblue"
              }`}
            >
              {scenario.name}
            </button>
          ))}
        </div>
        {activeScenario && SCENARIOS[activeScenario] && (
          <p className="text-xs text-navy/50 mt-2 italic">
            {SCENARIOS[activeScenario].description}
          </p>
        )}
      </div>

      {/* Main grid: sliders + results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Sliders */}
        <div id="allocation" data-section="Budget Allocation" className="bg-surface rounded-xl border border-navy/10 p-5 sm:p-6 space-y-5">
          <h2 className="text-lg font-heading font-bold text-navy">
            Budget Allocation
          </h2>
          <p className="text-xs text-navy/40">
            Adjust sliders to reallocate the budget. Total always sums to 100%.
          </p>
          <div className="space-y-4">
            {SECTORS.map((sector) => (
              <div key={sector.key} className="space-y-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base">{sector.icon}</span>
                  <div className="flex-1">
                    <SliderControl
                      label={sector.label}
                      value={allocation[sector.key]}
                      min={0}
                      max={80}
                      step={1}
                      unit="%"
                      onChange={(val) => handleSliderChange(sector.key, val)}
                    />
                  </div>
                </div>
                {/* Dollar amount */}
                <p className="text-xs text-navy/30 pl-8">
                  ${((allocation[sector.key] / 100) * totalBudget).toFixed(1)}B
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Comparison table */}
        <div className="space-y-6">
          <div id="outcomes" data-section="Development Outcomes" className="bg-surface rounded-xl border border-navy/10 p-5 sm:p-6">
            <h2 className="text-lg font-heading font-bold text-navy mb-4">
              Development Outcomes
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-navy/10">
                    <th className="text-left py-2 pr-4 font-heading font-semibold text-navy/60 text-xs uppercase tracking-wider">
                      Indicator
                    </th>
                    <th className="text-right py-2 px-3 font-heading font-semibold text-navy/60 text-xs uppercase tracking-wider">
                      Your Allocation
                    </th>
                    <th className="text-right py-2 px-3 font-heading font-semibold text-navy/60 text-xs uppercase tracking-wider">
                      UZB Actual 2024
                    </th>
                    <th className="text-right py-2 pl-3 font-heading font-semibold text-navy/60 text-xs uppercase tracking-wider">
                      Change
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {INDICATORS.map((ind) => {
                    const userVal = outcomes[ind.key];
                    const baseVal = baselineOutcomes[ind.key];
                    const diff = userVal - baseVal;
                    const isImproved = ind.higherIsBetter
                      ? diff > 0.001
                      : diff < -0.001;
                    const isDeclined = ind.higherIsBetter
                      ? diff < -0.001
                      : diff > 0.001;
                    const isNeutral = !isImproved && !isDeclined;

                    let changeColor = "text-navy/40";
                    let arrow = "";
                    if (isImproved) {
                      changeColor = "text-success";
                      arrow = "\u2191";
                    } else if (isDeclined) {
                      changeColor = "text-danger";
                      arrow = "\u2193";
                    }

                    const absDiff = Math.abs(diff);
                    let changeText = "";
                    if (ind.key === "hdi" || ind.key === "giniCoefficient") {
                      changeText = isNeutral
                        ? "---"
                        : `${arrow} ${absDiff.toFixed(3)}`;
                    } else {
                      changeText = isNeutral
                        ? "---"
                        : `${arrow} ${absDiff.toFixed(1)}${ind.unit}`;
                    }

                    return (
                      <tr
                        key={ind.key}
                        className="border-b border-navy/5 last:border-0"
                      >
                        <td className="py-3 pr-4 font-medium text-navy">
                          {ind.label}
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-semibold text-navy">
                          {ind.format(userVal)}
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-navy/50">
                          {ind.format(baseVal)}
                        </td>
                        <td
                          className={`py-3 pl-3 text-right font-mono font-semibold ${changeColor}`}
                        >
                          {changeText}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {isCrisisMode && (
              <div className="mt-4 px-3 py-2 bg-danger/5 border border-danger/20 rounded-lg">
                <p className="text-xs text-danger font-medium">
                  Crisis Mode Active: Total budget reduced by 20% to $
                  {totalBudget.toFixed(1)}B. All outcomes reflect reduced
                  absolute spending despite percentage allocations.
                </p>
              </div>
            )}
          </div>

          {/* Smart analysis panel */}
          <div id="analysis" data-section="Smart Analysis" className="space-y-3">
            <h2 className="text-sm font-heading font-semibold text-navy/60 uppercase tracking-wider">
              Smart Analysis
            </h2>
            {analysisInsights.map((insight, i) => {
              // Determine variant based on content keywords
              let variant: "info" | "success" | "warning" | "danger" = "info";
              if (
                insight.toLowerCase().includes("warning") ||
                insight.toLowerCase().includes("risk")
              ) {
                variant = "warning";
              } else if (
                insight.toLowerCase().includes("strong") ||
                insight.toLowerCase().includes("successful") ||
                insight.toLowerCase().includes("effective")
              ) {
                variant = "success";
              } else if (
                insight.toLowerCase().includes("reduced") ||
                insight.toLowerCase().includes("cuts") ||
                insight.toLowerCase().includes("erosion")
              ) {
                variant = "danger";
              }

              return (
                <InsightPanel key={i} title="Policy Insight" variant={variant}>
                  <p>{insight}</p>
                </InsightPanel>
              );
            })}
          </div>
        </div>
      </div>

      {/* Allocation comparison bar chart */}
      <div id="comparison" data-section="Allocation Comparison" className="bg-surface rounded-xl border border-navy/10 p-5 sm:p-6">
        <h2 className="text-lg font-heading font-bold text-navy mb-4">
          Allocation Comparison
        </h2>
        <p className="text-xs text-navy/40 mb-4">
          Your allocation vs. Uzbekistan&apos;s actual 2024 budget (% of total)
        </p>
        <BarChart
          data={barChartData}
          xDataKey="name"
          series={[
            {
              dataKey: "Your Allocation",
              name: "Your Allocation",
              color: "#0071BC",
            },
            {
              dataKey: "UZB Actual",
              name: "UZB Actual 2024",
              color: "#002244",
            },
          ]}
          height={300}
        />
      </div>

      {/* Methodology note */}
      <div id="methodology" data-section="Methodology" className="bg-navy/[0.03] rounded-xl border border-navy/5 p-5">
        <h3 className="text-sm font-heading font-semibold text-navy/60 mb-2">
          Methodology
        </h3>
        <p className="text-xs text-navy/40 leading-relaxed">
          This simulator uses a simplified multiplier model grounded in
          development economics literature. Budget allocation changes affect HDI,
          poverty, literacy, life expectancy, and inequality through
          sector-specific multipliers with cross-effects (e.g.,
          education-healthcare synergy). Baselines use Uzbekistan 2024 data from
          World Bank WDI. Results are illustrative projections, not forecasts.
        </p>
      </div>
    </div>
  );
}
