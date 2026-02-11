// Agricultural Sector Data for Uzbekistan — 14 Regions
// Sources: stat.uz, FAO, World Bank Climate Portal (curated & modeled)

export interface RegionAgriData {
  id: string;
  name: string;
  cropYield: { [year: number]: number }; // tonnes per hectare
  irrigationEfficiency: { [year: number]: number }; // percentage
  arableLand: { [year: number]: number }; // thousand hectares
  agriculturalEmployment: { [year: number]: number }; // percentage of regional workforce
  primaryCrops: string[];
  cottonYield: { [year: number]: number }; // tonnes/ha
  wheatYield: { [year: number]: number }; // tonnes/ha
  fruitVegYield: { [year: number]: number }; // tonnes/ha
}

export interface ReformEvent {
  year: number;
  title: string;
  description: string;
  affectedRegions: string[];
  metric: string;
}

export const regions: RegionAgriData[] = [
  {
    id: "tashkent_region",
    name: "Tashkent Region",
    cropYield: { 2017: 4.2, 2019: 4.5, 2020: 4.8, 2022: 5.1, 2024: 5.4 },
    irrigationEfficiency: { 2017: 52, 2019: 55, 2020: 60, 2022: 65, 2024: 68 },
    arableLand: { 2017: 380, 2019: 375, 2020: 370, 2022: 368, 2024: 365 },
    agriculturalEmployment: { 2017: 22, 2019: 20, 2020: 19, 2022: 17, 2024: 16 },
    primaryCrops: ["Wheat", "Fruits", "Vegetables"],
    cottonYield: { 2017: 2.5, 2019: 2.7, 2020: 2.8, 2022: 3.0, 2024: 3.1 },
    wheatYield: { 2017: 4.5, 2019: 4.8, 2020: 5.0, 2022: 5.2, 2024: 5.5 },
    fruitVegYield: { 2017: 12.0, 2019: 13.5, 2020: 14.2, 2022: 15.0, 2024: 16.0 },
  },
  {
    id: "samarkand",
    name: "Samarkand",
    cropYield: { 2017: 3.8, 2019: 4.0, 2020: 4.3, 2022: 4.6, 2024: 4.9 },
    irrigationEfficiency: { 2017: 48, 2019: 51, 2020: 55, 2022: 60, 2024: 64 },
    arableLand: { 2017: 420, 2019: 418, 2020: 415, 2022: 412, 2024: 410 },
    agriculturalEmployment: { 2017: 35, 2019: 33, 2020: 31, 2022: 28, 2024: 26 },
    primaryCrops: ["Cotton", "Wheat", "Fruits"],
    cottonYield: { 2017: 2.6, 2019: 2.9, 2020: 3.1, 2022: 3.3, 2024: 3.5 },
    wheatYield: { 2017: 3.8, 2019: 4.1, 2020: 4.3, 2022: 4.5, 2024: 4.7 },
    fruitVegYield: { 2017: 14.0, 2019: 15.5, 2020: 16.2, 2022: 17.0, 2024: 18.5 },
  },
  {
    id: "bukhara",
    name: "Bukhara",
    cropYield: { 2017: 3.5, 2019: 3.7, 2020: 4.0, 2022: 4.2, 2024: 4.5 },
    irrigationEfficiency: { 2017: 42, 2019: 45, 2020: 50, 2022: 55, 2024: 58 },
    arableLand: { 2017: 310, 2019: 308, 2020: 305, 2022: 302, 2024: 300 },
    agriculturalEmployment: { 2017: 30, 2019: 28, 2020: 26, 2022: 24, 2024: 22 },
    primaryCrops: ["Cotton", "Wheat", "Karakul Sheep"],
    cottonYield: { 2017: 2.4, 2019: 2.6, 2020: 2.8, 2022: 3.0, 2024: 3.2 },
    wheatYield: { 2017: 3.5, 2019: 3.7, 2020: 3.9, 2022: 4.1, 2024: 4.3 },
    fruitVegYield: { 2017: 8.0, 2019: 9.0, 2020: 9.5, 2022: 10.0, 2024: 11.0 },
  },
  {
    id: "fergana",
    name: "Fergana",
    cropYield: { 2017: 4.5, 2019: 4.8, 2020: 5.0, 2022: 5.3, 2024: 5.6 },
    irrigationEfficiency: { 2017: 55, 2019: 58, 2020: 62, 2022: 67, 2024: 70 },
    arableLand: { 2017: 290, 2019: 288, 2020: 285, 2022: 283, 2024: 280 },
    agriculturalEmployment: { 2017: 38, 2019: 36, 2020: 34, 2022: 31, 2024: 29 },
    primaryCrops: ["Cotton", "Fruits", "Vegetables", "Silk"],
    cottonYield: { 2017: 2.8, 2019: 3.1, 2020: 3.3, 2022: 3.5, 2024: 3.7 },
    wheatYield: { 2017: 4.2, 2019: 4.5, 2020: 4.7, 2022: 4.9, 2024: 5.1 },
    fruitVegYield: { 2017: 16.0, 2019: 17.5, 2020: 18.5, 2022: 19.5, 2024: 21.0 },
  },
  {
    id: "andijan",
    name: "Andijan",
    cropYield: { 2017: 4.3, 2019: 4.6, 2020: 4.8, 2022: 5.1, 2024: 5.4 },
    irrigationEfficiency: { 2017: 53, 2019: 56, 2020: 60, 2022: 65, 2024: 68 },
    arableLand: { 2017: 250, 2019: 248, 2020: 245, 2022: 243, 2024: 240 },
    agriculturalEmployment: { 2017: 36, 2019: 34, 2020: 32, 2022: 29, 2024: 27 },
    primaryCrops: ["Cotton", "Wheat", "Vegetables"],
    cottonYield: { 2017: 2.7, 2019: 3.0, 2020: 3.2, 2022: 3.4, 2024: 3.6 },
    wheatYield: { 2017: 4.0, 2019: 4.3, 2020: 4.5, 2022: 4.7, 2024: 4.9 },
    fruitVegYield: { 2017: 15.0, 2019: 16.0, 2020: 17.0, 2022: 18.0, 2024: 19.5 },
  },
  {
    id: "namangan",
    name: "Namangan",
    cropYield: { 2017: 4.0, 2019: 4.3, 2020: 4.5, 2022: 4.8, 2024: 5.1 },
    irrigationEfficiency: { 2017: 50, 2019: 53, 2020: 57, 2022: 62, 2024: 65 },
    arableLand: { 2017: 280, 2019: 278, 2020: 275, 2022: 273, 2024: 270 },
    agriculturalEmployment: { 2017: 34, 2019: 32, 2020: 30, 2022: 27, 2024: 25 },
    primaryCrops: ["Cotton", "Fruits", "Wheat"],
    cottonYield: { 2017: 2.6, 2019: 2.9, 2020: 3.0, 2022: 3.2, 2024: 3.4 },
    wheatYield: { 2017: 3.9, 2019: 4.2, 2020: 4.4, 2022: 4.6, 2024: 4.8 },
    fruitVegYield: { 2017: 14.5, 2019: 15.5, 2020: 16.5, 2022: 17.5, 2024: 18.5 },
  },
  {
    id: "kashkadarya",
    name: "Kashkadarya",
    cropYield: { 2017: 3.6, 2019: 3.8, 2020: 4.1, 2022: 4.4, 2024: 4.7 },
    irrigationEfficiency: { 2017: 44, 2019: 47, 2020: 52, 2022: 57, 2024: 60 },
    arableLand: { 2017: 450, 2019: 448, 2020: 445, 2022: 442, 2024: 440 },
    agriculturalEmployment: { 2017: 40, 2019: 38, 2020: 36, 2022: 33, 2024: 30 },
    primaryCrops: ["Cotton", "Wheat", "Livestock"],
    cottonYield: { 2017: 2.5, 2019: 2.7, 2020: 2.9, 2022: 3.1, 2024: 3.3 },
    wheatYield: { 2017: 3.4, 2019: 3.7, 2020: 3.9, 2022: 4.1, 2024: 4.3 },
    fruitVegYield: { 2017: 9.0, 2019: 10.0, 2020: 10.5, 2022: 11.5, 2024: 12.5 },
  },
  {
    id: "surkhandarya",
    name: "Surkhandarya",
    cropYield: { 2017: 3.9, 2019: 4.2, 2020: 4.4, 2022: 4.7, 2024: 5.0 },
    irrigationEfficiency: { 2017: 46, 2019: 49, 2020: 54, 2022: 58, 2024: 62 },
    arableLand: { 2017: 340, 2019: 338, 2020: 335, 2022: 332, 2024: 330 },
    agriculturalEmployment: { 2017: 42, 2019: 40, 2020: 38, 2022: 35, 2024: 32 },
    primaryCrops: ["Cotton", "Citrus", "Vegetables"],
    cottonYield: { 2017: 2.7, 2019: 3.0, 2020: 3.2, 2022: 3.4, 2024: 3.6 },
    wheatYield: { 2017: 3.6, 2019: 3.9, 2020: 4.1, 2022: 4.3, 2024: 4.5 },
    fruitVegYield: { 2017: 18.0, 2019: 19.5, 2020: 20.5, 2022: 22.0, 2024: 23.5 },
  },
  {
    id: "jizzakh",
    name: "Jizzakh",
    cropYield: { 2017: 3.3, 2019: 3.5, 2020: 3.8, 2022: 4.1, 2024: 4.3 },
    irrigationEfficiency: { 2017: 40, 2019: 43, 2020: 48, 2022: 53, 2024: 56 },
    arableLand: { 2017: 350, 2019: 348, 2020: 345, 2022: 342, 2024: 340 },
    agriculturalEmployment: { 2017: 38, 2019: 36, 2020: 34, 2022: 31, 2024: 28 },
    primaryCrops: ["Cotton", "Wheat", "Livestock"],
    cottonYield: { 2017: 2.3, 2019: 2.5, 2020: 2.7, 2022: 2.9, 2024: 3.1 },
    wheatYield: { 2017: 3.2, 2019: 3.4, 2020: 3.6, 2022: 3.8, 2024: 4.0 },
    fruitVegYield: { 2017: 7.5, 2019: 8.0, 2020: 8.5, 2022: 9.5, 2024: 10.0 },
  },
  {
    id: "syrdarya",
    name: "Syrdarya",
    cropYield: { 2017: 3.7, 2019: 3.9, 2020: 4.2, 2022: 4.5, 2024: 4.8 },
    irrigationEfficiency: { 2017: 50, 2019: 53, 2020: 58, 2022: 62, 2024: 65 },
    arableLand: { 2017: 270, 2019: 268, 2020: 265, 2022: 263, 2024: 260 },
    agriculturalEmployment: { 2017: 32, 2019: 30, 2020: 28, 2022: 26, 2024: 24 },
    primaryCrops: ["Cotton", "Rice", "Wheat"],
    cottonYield: { 2017: 2.6, 2019: 2.8, 2020: 3.0, 2022: 3.2, 2024: 3.4 },
    wheatYield: { 2017: 3.8, 2019: 4.0, 2020: 4.2, 2022: 4.4, 2024: 4.6 },
    fruitVegYield: { 2017: 8.5, 2019: 9.5, 2020: 10.0, 2022: 10.5, 2024: 11.5 },
  },
  {
    id: "khorezm",
    name: "Khorezm",
    cropYield: { 2017: 3.4, 2019: 3.6, 2020: 3.9, 2022: 4.2, 2024: 4.5 },
    irrigationEfficiency: { 2017: 38, 2019: 41, 2020: 46, 2022: 51, 2024: 55 },
    arableLand: { 2017: 260, 2019: 258, 2020: 255, 2022: 253, 2024: 250 },
    agriculturalEmployment: { 2017: 36, 2019: 34, 2020: 32, 2022: 29, 2024: 27 },
    primaryCrops: ["Cotton", "Rice", "Vegetables"],
    cottonYield: { 2017: 2.4, 2019: 2.6, 2020: 2.8, 2022: 3.0, 2024: 3.2 },
    wheatYield: { 2017: 3.3, 2019: 3.5, 2020: 3.7, 2022: 3.9, 2024: 4.1 },
    fruitVegYield: { 2017: 10.0, 2019: 11.0, 2020: 11.5, 2022: 12.5, 2024: 13.5 },
  },
  {
    id: "navoi",
    name: "Navoi",
    cropYield: { 2017: 2.8, 2019: 3.0, 2020: 3.2, 2022: 3.5, 2024: 3.7 },
    irrigationEfficiency: { 2017: 35, 2019: 38, 2020: 42, 2022: 47, 2024: 50 },
    arableLand: { 2017: 200, 2019: 198, 2020: 195, 2022: 193, 2024: 190 },
    agriculturalEmployment: { 2017: 18, 2019: 17, 2020: 16, 2022: 14, 2024: 13 },
    primaryCrops: ["Wheat", "Cotton", "Melons"],
    cottonYield: { 2017: 2.0, 2019: 2.2, 2020: 2.4, 2022: 2.6, 2024: 2.8 },
    wheatYield: { 2017: 2.8, 2019: 3.0, 2020: 3.2, 2022: 3.4, 2024: 3.6 },
    fruitVegYield: { 2017: 6.0, 2019: 6.5, 2020: 7.0, 2022: 7.5, 2024: 8.0 },
  },
  {
    id: "karakalpakstan",
    name: "Karakalpakstan",
    cropYield: { 2017: 2.2, 2019: 2.4, 2020: 2.6, 2022: 2.9, 2024: 3.1 },
    irrigationEfficiency: { 2017: 30, 2019: 33, 2020: 37, 2022: 42, 2024: 45 },
    arableLand: { 2017: 480, 2019: 470, 2020: 460, 2022: 450, 2024: 440 },
    agriculturalEmployment: { 2017: 28, 2019: 27, 2020: 25, 2022: 23, 2024: 21 },
    primaryCrops: ["Cotton", "Rice", "Livestock"],
    cottonYield: { 2017: 1.8, 2019: 2.0, 2020: 2.2, 2022: 2.4, 2024: 2.6 },
    wheatYield: { 2017: 2.2, 2019: 2.4, 2020: 2.6, 2022: 2.8, 2024: 3.0 },
    fruitVegYield: { 2017: 5.0, 2019: 5.5, 2020: 6.0, 2022: 6.5, 2024: 7.0 },
  },
  {
    id: "tashkent_city",
    name: "Tashkent City",
    cropYield: { 2017: 3.0, 2019: 3.2, 2020: 3.4, 2022: 3.6, 2024: 3.8 },
    irrigationEfficiency: { 2017: 60, 2019: 63, 2020: 66, 2022: 70, 2024: 73 },
    arableLand: { 2017: 25, 2019: 23, 2020: 22, 2022: 20, 2024: 18 },
    agriculturalEmployment: { 2017: 3, 2019: 3, 2020: 2, 2022: 2, 2024: 2 },
    primaryCrops: ["Urban Agriculture", "Greenhouses"],
    cottonYield: { 2017: 0, 2019: 0, 2020: 0, 2022: 0, 2024: 0 },
    wheatYield: { 2017: 3.0, 2019: 3.2, 2020: 3.4, 2022: 3.5, 2024: 3.6 },
    fruitVegYield: { 2017: 20.0, 2019: 22.0, 2020: 23.0, 2022: 25.0, 2024: 27.0 },
  },
];

export const reformTimeline: ReformEvent[] = [
  {
    year: 2017,
    title: "Cotton Sector Reform",
    description:
      "Presidential decree initiating reforms to address forced labor in cotton harvesting and introducing market-based pricing. " +
      "State order quotas gradually reduced, allowing farmers to begin diversifying crops and selling on the open market.",
    affectedRegions: ["kashkadarya", "bukhara", "fergana", "andijan", "surkhandarya"],
    metric: "cottonYield",
  },
  {
    year: 2019,
    title: "Land Reform Act",
    description:
      "Land Code amendments allowing 30-50 year leases and consolidation of smallholdings into cluster farms. " +
      "Introduction of transparent land allocation through auctions, replacing administrative distribution.",
    affectedRegions: ["samarkand", "kashkadarya", "jizzakh", "syrdarya", "navoi"],
    metric: "arableLand",
  },
  {
    year: 2020,
    title: "Water Resource Management Reform",
    description:
      "Introduction of volumetric water pricing and water user associations (WUAs). " +
      "Investment in drip irrigation subsidies and canal modernization programs, particularly in water-scarce regions.",
    affectedRegions: ["karakalpakstan", "khorezm", "bukhara", "navoi", "jizzakh"],
    metric: "irrigationEfficiency",
  },
  {
    year: 2022,
    title: "Export Liberalization",
    description:
      "Removal of export restrictions on fresh fruits and vegetables. " +
      "Introduction of cold chain logistics subsidies and export credit guarantees for agricultural products.",
    affectedRegions: ["fergana", "andijan", "namangan", "samarkand", "surkhandarya"],
    metric: "fruitVegYield",
  },
  {
    year: 2024,
    title: "Agricultural Cluster Strategy",
    description:
      "National program to create integrated agricultural clusters combining production, processing, and export. " +
      "Tax incentives for value-added processing facilities and cold storage infrastructure.",
    affectedRegions: ["tashkent_region", "samarkand", "fergana", "kashkadarya", "surkhandarya"],
    metric: "cropYield",
  },
];

// Available years for comparison
export const AVAILABLE_YEARS = [2017, 2019, 2020, 2022, 2024];

// Metric definitions for dropdowns
export const METRIC_OPTIONS = [
  { key: "cropYield", label: "Crop Yield (t/ha)", unit: "t/ha" },
  { key: "irrigationEfficiency", label: "Irrigation Efficiency (%)", unit: "%" },
  { key: "arableLand", label: "Arable Land (1000 ha)", unit: "1000 ha" },
  { key: "agriculturalEmployment", label: "Agricultural Employment (%)", unit: "%" },
] as const;

export const CROP_OPTIONS = [
  { key: "cottonYield", label: "Cotton" },
  { key: "wheatYield", label: "Wheat" },
  { key: "fruitVegYield", label: "Fruits & Vegetables" },
] as const;

export type MetricKey = (typeof METRIC_OPTIONS)[number]["key"];
export type CropKey = (typeof CROP_OPTIONS)[number]["key"];

/**
 * Get metric value for a region at a given year
 */
export function getRegionMetric(
  regionId: string,
  metric: MetricKey | CropKey,
  year: number
): number | null {
  const region = regions.find((r) => r.id === regionId);
  if (!region) return null;
  const data = region[metric as keyof RegionAgriData] as Record<number, number> | undefined;
  if (!data || typeof data !== "object") return null;
  return data[year] ?? null;
}

/**
 * Get all regions' data for a given metric and year (for choropleth coloring)
 */
export function getAllRegionsMetric(
  metric: MetricKey | CropKey,
  year: number
): { id: string; name: string; value: number }[] {
  return regions
    .map((region) => {
      const data = region[metric as keyof RegionAgriData] as Record<number, number> | undefined;
      const value = data && typeof data === "object" ? data[year] ?? 0 : 0;
      return { id: region.id, name: region.name, value };
    })
    .filter((r) => r.value > 0);
}

/**
 * Calculate year-over-year change for a region
 */
export function getYearOverYearChange(
  regionId: string,
  metric: MetricKey | CropKey,
  fromYear: number,
  toYear: number
): { absolute: number; percentage: number } | null {
  const from = getRegionMetric(regionId, metric, fromYear);
  const to = getRegionMetric(regionId, metric, toYear);
  if (from === null || to === null || from === 0) return null;
  return {
    absolute: Math.round((to - from) * 100) / 100,
    percentage: Math.round(((to - from) / from) * 1000) / 10,
  };
}
