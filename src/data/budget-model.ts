// Budget Impact Simulator — Economic Model
// Simplified but economically grounded multiplier model

export interface BudgetAllocation {
  healthcare: number; // percentage
  education: number;
  agriculture: number;
  infrastructure: number;
  defense: number;
  socialProtection: number;
  other: number;
}

export interface DevelopmentOutcomes {
  hdi: number;
  povertyRate: number;
  literacyRate: number;
  lifeExpectancy: number;
  giniCoefficient: number;
}

// Uzbekistan 2024 baseline
export const TOTAL_BUDGET_USD = 33.5; // billions (2024 consolidated budget)
export const BASELINE_YEAR = 2024;

// Uzbekistan 2024 baseline outcomes
export const BASELINE_OUTCOMES: DevelopmentOutcomes = {
  hdi: 0.727,
  povertyRate: 11.0,
  literacyRate: 99.9,
  lifeExpectancy: 72.4,
  giniCoefficient: 0.346,
};

// Uzbekistan actual 2024 allocation (approximate)
export const UZBEKISTAN_ACTUAL: BudgetAllocation = {
  healthcare: 12,
  education: 18,
  agriculture: 8,
  infrastructure: 15,
  defense: 10,
  socialProtection: 22,
  other: 15,
};

// Scenario presets
export const SCENARIOS: Record<string, { name: string; allocation: BudgetAllocation; description: string }> = {
  uzbekistan: {
    name: "Uzbekistan Actual 2024",
    allocation: UZBEKISTAN_ACTUAL,
    description: "Current Uzbekistan budget allocation as of 2024.",
  },
  southKorea1980: {
    name: "South Korea 1980",
    allocation: {
      healthcare: 6,
      education: 22,
      agriculture: 10,
      infrastructure: 25,
      defense: 15,
      socialProtection: 10,
      other: 12,
    },
    description: "South Korea in its rapid industrialization phase — heavy investment in education and infrastructure.",
  },
  singapore: {
    name: "Singapore Model",
    allocation: {
      healthcare: 14,
      education: 20,
      agriculture: 2,
      infrastructure: 22,
      defense: 18,
      socialProtection: 12,
      other: 12,
    },
    description: "Singapore's model: strong infrastructure, education, and healthcare with minimal agriculture.",
  },
  nordic: {
    name: "Nordic Model",
    allocation: {
      healthcare: 18,
      education: 20,
      agriculture: 5,
      infrastructure: 12,
      defense: 5,
      socialProtection: 30,
      other: 10,
    },
    description: "Nordic countries: high social protection and universal healthcare/education.",
  },
  crisis: {
    name: "Crisis Mode -20%",
    allocation: {
      healthcare: 10,
      education: 14,
      agriculture: 6,
      infrastructure: 8,
      defense: 12,
      socialProtection: 32,
      other: 18,
    },
    description: "Budget cut scenario: reduced overall spending, increased social safety nets.",
  },
};

// Multiplier constants — how each 1% increase in allocation affects outcomes
// These are simplified but grounded in development economics literature
const MULTIPLIERS = {
  healthcare: {
    hdi: 0.003,         // +0.003 HDI per 1% allocation increase
    povertyRate: -0.15, // reduces poverty
    literacyRate: 0.0,
    lifeExpectancy: 0.25, // +0.25 years per 1%
    giniCoefficient: -0.002,
  },
  education: {
    hdi: 0.004,         // strongest HDI impact
    povertyRate: -0.2,  // education reduces poverty long-term
    literacyRate: 0.05, // +0.05% per 1%
    lifeExpectancy: 0.1,
    giniCoefficient: -0.003, // reduces inequality
  },
  agriculture: {
    hdi: 0.001,
    povertyRate: -0.25, // strong rural poverty reduction
    literacyRate: 0.0,
    lifeExpectancy: 0.05,
    giniCoefficient: -0.002,
  },
  infrastructure: {
    hdi: 0.002,
    povertyRate: -0.1,
    literacyRate: 0.0,
    lifeExpectancy: 0.05,
    giniCoefficient: -0.001,
  },
  defense: {
    hdi: 0.0,
    povertyRate: 0.0,
    literacyRate: 0.0,
    lifeExpectancy: 0.0,
    giniCoefficient: 0.0,
  },
  socialProtection: {
    hdi: 0.002,
    povertyRate: -0.35, // strongest poverty reduction
    literacyRate: 0.01,
    lifeExpectancy: 0.1,
    giniCoefficient: -0.005, // strongest inequality reducer
  },
  other: {
    hdi: 0.0005,
    povertyRate: -0.05,
    literacyRate: 0.0,
    lifeExpectancy: 0.02,
    giniCoefficient: -0.0005,
  },
};

// Cross-effects: education + healthcare synergy on HDI
const SYNERGY_BONUS_HDI = 0.0002; // per combined % above baseline

/**
 * Calculates development outcomes from a budget allocation.
 * Uses the Uzbekistan 2024 baseline as reference.
 */
export function calculateOutcomes(
  allocation: BudgetAllocation,
  budgetMultiplier: number = 1.0
): DevelopmentOutcomes {
  const baseline = UZBEKISTAN_ACTUAL;
  const outcomes = { ...BASELINE_OUTCOMES };

  // Calculate deltas from baseline for each sector
  // In crisis mode (budgetMultiplier < 1), effective spending power is reduced:
  // e.g., allocating 12% of a 20%-smaller budget = 9.6% effective spending
  const sectors = [
    "healthcare",
    "education",
    "agriculture",
    "infrastructure",
    "defense",
    "socialProtection",
    "other",
  ] as const;

  for (const sector of sectors) {
    const effectiveAllocation = allocation[sector] * budgetMultiplier;
    const delta = effectiveAllocation - baseline[sector];
    const multiplier = MULTIPLIERS[sector];

    outcomes.hdi += delta * multiplier.hdi;
    outcomes.povertyRate += delta * multiplier.povertyRate;
    outcomes.literacyRate += delta * multiplier.literacyRate;
    outcomes.lifeExpectancy += delta * multiplier.lifeExpectancy;
    outcomes.giniCoefficient += delta * multiplier.giniCoefficient;
  }

  // Cross-effect: education + healthcare synergy
  const eduDelta = allocation.education * budgetMultiplier - baseline.education;
  const healthDelta = allocation.healthcare * budgetMultiplier - baseline.healthcare;
  if (eduDelta > 0 && healthDelta > 0) {
    outcomes.hdi += (eduDelta + healthDelta) * SYNERGY_BONUS_HDI;
  }

  // Clamp values to realistic ranges
  outcomes.hdi = clamp(outcomes.hdi, 0.4, 0.95);
  outcomes.povertyRate = clamp(outcomes.povertyRate, 1, 60);
  outcomes.literacyRate = clamp(outcomes.literacyRate, 70, 100);
  outcomes.lifeExpectancy = clamp(outcomes.lifeExpectancy, 55, 85);
  outcomes.giniCoefficient = clamp(outcomes.giniCoefficient, 0.2, 0.6);

  return {
    hdi: round(outcomes.hdi, 3),
    povertyRate: round(outcomes.povertyRate, 1),
    literacyRate: round(outcomes.literacyRate, 1),
    lifeExpectancy: round(outcomes.lifeExpectancy, 1),
    giniCoefficient: round(outcomes.giniCoefficient, 3),
  };
}

/**
 * Generates a smart analysis text based on the allocation pattern.
 */
export function generateAnalysis(allocation: BudgetAllocation): string[] {
  const insights: string[] = [];
  const baseline = UZBEKISTAN_ACTUAL;

  // Education analysis
  if (allocation.education > baseline.education + 5) {
    insights.push(
      "Strong education investment mirrors successful development strategies (South Korea, Singapore). " +
      "Expect long-term GDP gains and improved human capital, though results take 5-10 years to materialize."
    );
  } else if (allocation.education < baseline.education - 5) {
    insights.push(
      "Reduced education spending risks long-term human capital erosion. " +
      "Historical evidence shows education cuts are among the most costly reversals for developing economies."
    );
  }

  // Healthcare analysis
  if (allocation.healthcare < 10) {
    insights.push(
      "Warning: Healthcare allocation below 10% is significantly below WHO recommended minimums. " +
      "Expect deteriorating health outcomes, especially in rural areas where access is already limited."
    );
  } else if (allocation.healthcare > 20) {
    insights.push(
      "Healthcare investment above 20% approaches OECD average levels. " +
      "This can yield significant life expectancy and HDI improvements, particularly if directed toward primary care and preventive services."
    );
  }

  // Social protection analysis
  if (allocation.socialProtection > 25) {
    insights.push(
      "High social protection spending is the most effective tool for immediate poverty reduction and inequality. " +
      "Nordic countries demonstrate this model can sustain both equity and growth."
    );
  } else if (allocation.socialProtection < 15) {
    insights.push(
      "Low social protection leaves vulnerable populations exposed. " +
      "This can increase inequality (Gini) and slow poverty reduction progress."
    );
  }

  // Infrastructure analysis
  if (allocation.infrastructure > 20) {
    insights.push(
      "Heavy infrastructure investment provides short-term GDP stimulus and long-term connectivity gains. " +
      "Critical for Uzbekistan's trade corridor ambitions in Central Asia."
    );
  }

  // Defense spending
  if (allocation.defense > 15) {
    insights.push(
      "High defense allocation diverts resources from productive sectors. " +
      "Development economics literature consistently shows negative opportunity cost of military spending."
    );
  }

  // Overall balance
  const productiveSectors = allocation.education + allocation.healthcare + allocation.infrastructure;
  if (productiveSectors > 60) {
    insights.push(
      "This allocation prioritizes growth-generating sectors. Similar investment patterns drove rapid development in East Asian economies during the 1970s-1990s."
    );
  }

  if (insights.length === 0) {
    insights.push(
      "This allocation is broadly similar to Uzbekistan's current budget structure. " +
      "Moderate adjustments within 5% of baseline typically produce marginal changes in development outcomes."
    );
  }

  return insights;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function round(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}
