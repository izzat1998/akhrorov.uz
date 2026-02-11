// Financial Inclusion Data — Global Findex Benchmarks & Model Parameters
// Sources: Global Findex Database (World Bank), Central Bank of Uzbekistan, modeled projections

export interface InclusionBenchmark {
  metric: string;
  uzbekistan: number;
  centralAsia: number;
  world: number;
  unit: string;
}

export interface InterventionParams {
  mobileBankingCoverage: number; // 40-90%
  microfinanceBranches: number; // 200-800
  alternativeCreditScoring: boolean;
  financialLiteracyBudget: number; // 2-20 million USD
}

export interface ProjectionPoint {
  year: number;
  baseline: number;
  intervention: number;
}

export interface CreditProfile {
  age: number;
  monthlyIncome: number;
  employmentType: "formal" | "informal" | "self-employed" | "unemployed";
  creditHistory: "good" | "limited" | "none";
}

export interface CreditScoreResult {
  traditional: number;
  enhanced: number;
  traditionalDecision: "approved" | "denied" | "review";
  enhancedDecision: "approved" | "denied" | "review";
}

export interface GenderGapData {
  category: string;
  male: number;
  female: number;
  gap: number;
}

// Global Findex Benchmarks (2021/2022 data, latest available)
export const inclusionBenchmarks: InclusionBenchmark[] = [
  {
    metric: "Bank Account Ownership",
    uzbekistan: 37,
    centralAsia: 44,
    world: 76,
    unit: "%",
  },
  {
    metric: "Credit Access",
    uzbekistan: 11,
    centralAsia: 16,
    world: 27,
    unit: "%",
  },
  {
    metric: "Mobile Money",
    uzbekistan: 18,
    centralAsia: 22,
    world: 33,
    unit: "%",
  },
  {
    metric: "Women's Financial Access",
    uzbekistan: 28,
    centralAsia: 37,
    world: 74,
    unit: "%",
  },
];

// Gender gap data
export const genderGapData: GenderGapData[] = [
  { category: "Account Access", male: 45, female: 28, gap: 17 },
  { category: "Formal Loan Access", male: 15, female: 7, gap: 8 },
  { category: "Digital Payments", male: 25, female: 12, gap: 13 },
];

// Default intervention parameters
export const DEFAULT_INTERVENTIONS: InterventionParams = {
  mobileBankingCoverage: 40,
  microfinanceBranches: 200,
  alternativeCreditScoring: false,
  financialLiteracyBudget: 2,
};

// Model parameters for intervention projections
const IMPACT_COEFFICIENTS = {
  mobileBankingCoverage: {
    accountOwnership: 0.35, // each 1% coverage increase → 0.35% account ownership increase
    creditAccess: 0.15,
    mobileMoney: 0.8,
    womensAccess: 0.4,
  },
  microfinanceBranches: {
    accountOwnership: 0.02, // each branch → 0.02% increase
    creditAccess: 0.03,
    mobileMoney: 0.005,
    womensAccess: 0.025,
  },
  alternativeCreditScoring: {
    accountOwnership: 2,     // binary: on/off adds flat increase
    creditAccess: 8,
    mobileMoney: 1,
    womensAccess: 5,
  },
  financialLiteracyBudget: {
    accountOwnership: 0.8,  // each $1M → 0.8% increase
    creditAccess: 0.3,
    mobileMoney: 0.5,
    womensAccess: 0.6,
  },
};

/**
 * Projects financial inclusion metrics from 2024 to 2032 based on interventions.
 * Returns year-by-year projection for account ownership (primary metric).
 */
export function projectInclusion(
  interventions: InterventionParams
): ProjectionPoint[] {
  const baselineRate = 37; // Uzbekistan 2024 baseline account ownership
  const naturalGrowthRate = 1.5; // 1.5% per year organic growth

  // Calculate total intervention effect (cumulative by 2032)
  const mobileDelta =
    (interventions.mobileBankingCoverage - DEFAULT_INTERVENTIONS.mobileBankingCoverage) *
    IMPACT_COEFFICIENTS.mobileBankingCoverage.accountOwnership;
  const microfinanceDelta =
    (interventions.microfinanceBranches - DEFAULT_INTERVENTIONS.microfinanceBranches) *
    IMPACT_COEFFICIENTS.microfinanceBranches.accountOwnership;
  const creditScoringDelta = interventions.alternativeCreditScoring
    ? IMPACT_COEFFICIENTS.alternativeCreditScoring.accountOwnership
    : 0;
  const literacyDelta =
    (interventions.financialLiteracyBudget - DEFAULT_INTERVENTIONS.financialLiteracyBudget) *
    IMPACT_COEFFICIENTS.financialLiteracyBudget.accountOwnership;

  const totalInterventionEffect =
    mobileDelta + microfinanceDelta + creditScoringDelta + literacyDelta;

  const points: ProjectionPoint[] = [];

  for (let year = 2024; year <= 2032; year++) {
    const yearsFromBase = year - 2024;
    const baseline = Math.min(
      baselineRate + naturalGrowthRate * yearsFromBase,
      100
    );
    // Intervention effects phase in gradually (S-curve adoption)
    const adoptionFactor =
      yearsFromBase === 0 ? 0 : 1 / (1 + Math.exp(-(yearsFromBase - 3)));
    const intervention = Math.min(
      baseline + totalInterventionEffect * adoptionFactor,
      100
    );

    points.push({
      year,
      baseline: Math.round(baseline * 10) / 10,
      intervention: Math.round(intervention * 10) / 10,
    });
  }

  return points;
}

/**
 * Projects all 4 financial inclusion metrics at 2032 based on interventions.
 * Used to show the full impact beyond just account ownership.
 */
export function projectAllMetrics(
  interventions: InterventionParams
): { metric: string; baseline: number; projected: number; gain: number }[] {
  const baselines: Record<string, number> = {
    accountOwnership: 37,
    creditAccess: 11,
    mobileMoney: 18,
    womensAccess: 28,
  };

  const labels: Record<string, string> = {
    accountOwnership: "Account Ownership",
    creditAccess: "Credit Access",
    mobileMoney: "Mobile Money",
    womensAccess: "Women's Access",
  };

  const naturalGrowthRate = 1.5;
  const yearsToProject = 8; // 2024 to 2032
  const adoptionFactor = 1 / (1 + Math.exp(-(yearsToProject - 3)));

  const mobileDelta =
    interventions.mobileBankingCoverage - DEFAULT_INTERVENTIONS.mobileBankingCoverage;
  const microfinanceDelta =
    interventions.microfinanceBranches - DEFAULT_INTERVENTIONS.microfinanceBranches;
  const literacyDelta =
    interventions.financialLiteracyBudget - DEFAULT_INTERVENTIONS.financialLiteracyBudget;

  type CoeffKey = "accountOwnership" | "creditAccess" | "mobileMoney" | "womensAccess";

  return Object.entries(baselines).map(([key, baseVal]) => {
    const k = key as CoeffKey;
    const baseline = Math.min(baseVal + naturalGrowthRate * yearsToProject, 100);

    let interventionGain = 0;
    interventionGain += mobileDelta * IMPACT_COEFFICIENTS.mobileBankingCoverage[k];
    interventionGain += microfinanceDelta * IMPACT_COEFFICIENTS.microfinanceBranches[k];
    if (interventions.alternativeCreditScoring) {
      interventionGain += IMPACT_COEFFICIENTS.alternativeCreditScoring[k];
    }
    interventionGain += literacyDelta * IMPACT_COEFFICIENTS.financialLiteracyBudget[k];

    const projected = Math.min(baseline + interventionGain * adoptionFactor, 100);
    const gain = Math.round((projected - baseline) * 10) / 10;

    return {
      metric: labels[key],
      baseline: Math.round(baseline * 10) / 10,
      projected: Math.round(projected * 10) / 10,
      gain,
    };
  });
}

/**
 * Calculates credit scores using traditional and enhanced scoring models.
 */
export function calculateCreditScore(profile: CreditProfile): CreditScoreResult {
  // Traditional scoring model (conservative, based on formal data only)
  let traditional = 300; // base score

  // Age factor
  if (profile.age >= 25 && profile.age <= 55) traditional += 50;
  else if (profile.age >= 18 && profile.age < 25) traditional += 20;
  else traditional += 30;

  // Income factor (formal income only)
  if (profile.monthlyIncome >= 5000000) traditional += 150; // 5M+ UZS
  else if (profile.monthlyIncome >= 3000000) traditional += 100;
  else if (profile.monthlyIncome >= 1500000) traditional += 50;
  else traditional += 10;

  // Employment factor (penalizes informal/self-employed)
  if (profile.employmentType === "formal") traditional += 120;
  else if (profile.employmentType === "self-employed") traditional += 40;
  else if (profile.employmentType === "informal") traditional += 10;
  else traditional += 0;

  // Credit history (binary: good or nothing)
  if (profile.creditHistory === "good") traditional += 180;
  else if (profile.creditHistory === "limited") traditional += 30;
  else traditional += 0;

  // Enhanced scoring model (incorporates alternative data)
  let enhanced = traditional;

  // Mobile money usage proxy (self-employed/informal get credit for digital footprint)
  if (profile.employmentType === "self-employed") enhanced += 60;
  else if (profile.employmentType === "informal") enhanced += 40;

  // Alternative income verification (utility bills, mobile top-up patterns)
  if (profile.monthlyIncome >= 1500000 && profile.monthlyIncome < 3000000) {
    enhanced += 40; // middle-income boost from alternative data
  }

  // Community reputation factor (for those without formal credit history)
  if (profile.creditHistory === "none") enhanced += 70;
  else if (profile.creditHistory === "limited") enhanced += 40;

  // Young borrower potential (under 30 with income)
  if (profile.age < 30 && profile.monthlyIncome >= 1500000) {
    enhanced += 30;
  }

  // Clamp scores
  traditional = Math.min(Math.max(traditional, 300), 850);
  enhanced = Math.min(Math.max(enhanced, 300), 850);

  // Decision thresholds
  const getDecision = (score: number): "approved" | "denied" | "review" => {
    if (score >= 650) return "approved";
    if (score >= 500) return "review";
    return "denied";
  };

  return {
    traditional,
    enhanced,
    traditionalDecision: getDecision(traditional),
    enhancedDecision: getDecision(enhanced),
  };
}

/**
 * Default credit profiles for demo purposes
 */
export const DEMO_PROFILES: { label: string; profile: CreditProfile }[] = [
  {
    label: "Young Entrepreneur",
    profile: {
      age: 24,
      monthlyIncome: 2500000,
      employmentType: "self-employed",
      creditHistory: "none",
    },
  },
  {
    label: "Market Vendor",
    profile: {
      age: 38,
      monthlyIncome: 1800000,
      employmentType: "informal",
      creditHistory: "limited",
    },
  },
  {
    label: "Bank Employee",
    profile: {
      age: 32,
      monthlyIncome: 4000000,
      employmentType: "formal",
      creditHistory: "good",
    },
  },
  {
    label: "Rural Farmer",
    profile: {
      age: 45,
      monthlyIncome: 1200000,
      employmentType: "self-employed",
      creditHistory: "none",
    },
  },
];

/**
 * Generates intervention impact summary text
 */
export function generateInterventionInsight(
  interventions: InterventionParams
): string {
  const projections = projectInclusion(interventions);
  const finalYear = projections[projections.length - 1];
  const gain = Math.round((finalYear.intervention - finalYear.baseline) * 10) / 10;

  if (gain < 2) {
    return "Current intervention levels produce marginal improvement over baseline. Consider scaling mobile banking coverage or enabling alternative credit scoring for significant impact.";
  }

  const parts: string[] = [];

  if (interventions.mobileBankingCoverage > 60) {
    parts.push(
      "Expanded mobile banking coverage is the primary driver of inclusion gains, particularly in rural areas where branch access is limited."
    );
  }

  if (interventions.alternativeCreditScoring) {
    parts.push(
      "Alternative credit scoring enables access for the estimated 40% of working adults who lack formal credit history, particularly benefiting women and informal sector workers."
    );
  }

  if (interventions.microfinanceBranches > 400) {
    parts.push(
      "Scaled microfinance network provides physical touchpoints essential for building trust in underbanked communities."
    );
  }

  if (interventions.financialLiteracyBudget > 10) {
    parts.push(
      "Significant financial literacy investment creates demand-side readiness, with evidence showing 15-20% higher product adoption in educated populations."
    );
  }

  if (parts.length === 0) {
    parts.push(
      `This combination of interventions could increase account ownership by an estimated ${gain} percentage points by 2032 compared to baseline trends.`
    );
  }

  return parts.join(" ");
}
