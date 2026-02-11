// World Bank WDI API Client
// Documentation: https://datahelpdesk.worldbank.org/knowledgebase/articles/898581

const BASE_URL = "https://api.worldbank.org/v2";

export interface WDIDataPoint {
  country: string;
  countryCode: string;
  indicator: string;
  year: number;
  value: number | null;
}

export interface CountryMeta {
  code: string;
  name: string;
}

// Central Asian countries
export const CENTRAL_ASIA_COUNTRIES: CountryMeta[] = [
  { code: "UZB", name: "Uzbekistan" },
  { code: "KAZ", name: "Kazakhstan" },
  { code: "KGZ", name: "Kyrgyz Republic" },
  { code: "TJK", name: "Tajikistan" },
  { code: "TKM", name: "Turkmenistan" },
];

// Key WDI indicators used across the portfolio
export const WDI_INDICATORS: Record<string, { code: string; name: string; unit: string }> = {
  gdpGrowth: {
    code: "NY.GDP.MKTP.KD.ZG",
    name: "GDP Growth (annual %)",
    unit: "%",
  },
  gdpPerCapitaPPP: {
    code: "NY.GDP.PCAP.PP.CD",
    name: "GDP per capita, PPP (current international $)",
    unit: "$",
  },
  povertyRate: {
    code: "SI.POV.NAHC",
    name: "Poverty headcount ratio at national poverty lines (% of population)",
    unit: "%",
  },
  fdi: {
    code: "BX.KLT.DINV.WD.GD.ZS",
    name: "Foreign direct investment, net inflows (% of GDP)",
    unit: "%",
  },
  tradeOpenness: {
    code: "NE.TRD.GNFS.ZS",
    name: "Trade (% of GDP)",
    unit: "%",
  },
  inflation: {
    code: "FP.CPI.TOTL.ZG",
    name: "Inflation, consumer prices (annual %)",
    unit: "%",
  },
  unemployment: {
    code: "SL.UEM.TOTL.ZS",
    name: "Unemployment, total (% of total labor force)",
    unit: "%",
  },
  govExpenditure: {
    code: "GC.XPN.TOTL.GD.ZS",
    name: "Expense (% of GDP)",
    unit: "%",
  },
};

interface WDIRecord {
  indicator: { id: string; value: string };
  country: { id: string; value: string };
  date: string;
  value: number | null;
}

/**
 * Fetches a single indicator for a single country from the WDI API.
 */
export async function fetchIndicator(
  countryCode: string,
  indicatorCode: string,
  startYear: number = 2000,
  endYear: number = 2024
): Promise<WDIDataPoint[]> {
  const url = `${BASE_URL}/country/${countryCode}/indicator/${indicatorCode}?date=${startYear}:${endYear}&format=json&per_page=500`;

  try {
    const response = await fetch(url, { next: { revalidate: 3600 } });
    if (!response.ok) throw new Error(`WDI API error: ${response.status}`);

    const json = await response.json();

    // WDI API returns [metadata, data[]] — data is the second element
    if (!json || !Array.isArray(json) || json.length < 2 || !json[1]) {
      return [];
    }

    const records: WDIRecord[] = json[1];

    return records
      .filter((r) => r.value !== null)
      .map((r) => ({
        country: r.country.value,
        countryCode: r.country.id,
        indicator: r.indicator.value,
        year: parseInt(r.date),
        value: r.value,
      }))
      .sort((a, b) => a.year - b.year);
  } catch (error) {
    console.error(`Failed to fetch WDI data for ${countryCode}/${indicatorCode}:`, error);
    return [];
  }
}

/**
 * Fetches a single indicator for multiple countries.
 */
export async function fetchMultiCountry(
  countryCodes: string[],
  indicatorCode: string,
  startYear: number = 2000,
  endYear: number = 2024
): Promise<WDIDataPoint[]> {
  const countryStr = countryCodes.join(";");
  const url = `${BASE_URL}/country/${countryStr}/indicator/${indicatorCode}?date=${startYear}:${endYear}&format=json&per_page=1000`;

  try {
    const response = await fetch(url, { next: { revalidate: 3600 } });
    if (!response.ok) throw new Error(`WDI API error: ${response.status}`);

    const json = await response.json();

    if (!json || !Array.isArray(json) || json.length < 2 || !json[1]) {
      return [];
    }

    const records: WDIRecord[] = json[1];

    return records
      .filter((r) => r.value !== null)
      .map((r) => ({
        country: r.country.value,
        countryCode: r.country.id,
        indicator: r.indicator.value,
        year: parseInt(r.date),
        value: r.value!,
      }))
      .sort((a, b) => a.year - b.year || a.countryCode.localeCompare(b.countryCode));
  } catch (error) {
    console.error(`Failed to fetch WDI multi-country data:`, error);
    return [];
  }
}

/**
 * Groups WDI data points by year for charting.
 * Returns array of { year, CountryA: value, CountryB: value, ... }
 */
export function groupByYear(
  data: WDIDataPoint[]
): Record<string, number | string>[] {
  const yearMap = new Map<number, Record<string, number | string>>();

  for (const point of data) {
    if (point.value === null) continue;
    if (!yearMap.has(point.year)) {
      yearMap.set(point.year, { year: point.year });
    }
    yearMap.get(point.year)![point.countryCode] = Math.round(point.value * 100) / 100;
  }

  return Array.from(yearMap.values()).sort(
    (a, b) => (a.year as number) - (b.year as number)
  );
}

/**
 * Gets a human-readable indicator name from its code.
 */
export function getIndicatorName(code: string): string {
  const entry = Object.values(WDI_INDICATORS).find((i) => i.code === code);
  return entry?.name ?? code;
}

/**
 * Gets the unit for an indicator code.
 */
export function getIndicatorUnit(code: string): string {
  const entry = Object.values(WDI_INDICATORS).find((i) => i.code === code);
  return entry?.unit ?? "";
}
