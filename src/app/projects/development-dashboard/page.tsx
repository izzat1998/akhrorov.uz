"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import dynamic from "next/dynamic";
import {
  fetchMultiCountry,
  fetchIndicator,
  groupByYear,
  getIndicatorName,
  getIndicatorUnit,
  CENTRAL_ASIA_COUNTRIES,
  WDI_INDICATORS,
  WDIDataPoint,
} from "@/lib/worldbank-api";
import SliderControl from "@/components/ui/SliderControl";
import InsightPanel from "@/components/ui/InsightPanel";
import MiniChart from "@/components/charts/MiniChart";

// Dynamic import of Plotly to avoid SSR issues
const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

// Country colors for consistent chart coloring
const COUNTRY_COLORS: Record<string, string> = {
  UZB: "#0071BC",
  KAZ: "#002244",
  KGZ: "#F4B400",
  TJK: "#00A86B",
  TKM: "#E63946",
};

const COUNTRY_FLAGS: Record<string, string> = {
  UZB: "\u{1F1FA}\u{1F1FF}",
  KAZ: "\u{1F1F0}\u{1F1FF}",
  KGZ: "\u{1F1F0}\u{1F1EC}",
  TJK: "\u{1F1F9}\u{1F1EF}",
  TKM: "\u{1F1F9}\u{1F1F2}",
};

// Indicator options for the dropdown
const INDICATOR_OPTIONS = Object.entries(WDI_INDICATORS).map(([key, val]) => ({
  key,
  code: val.code,
  name: val.name,
  unit: val.unit,
}));

// Mini-chart indicators (always UZB)
const MINI_CHART_INDICATORS = [
  { key: "povertyRate", label: "Poverty Rate", color: "#E63946" },
  { key: "fdi", label: "FDI Inflows (% GDP)", color: "#00A86B" },
  { key: "tradeOpenness", label: "Trade Openness (% GDP)", color: "#F4B400" },
];

// Fallback data for when API is unavailable
const FALLBACK_DATA: Record<string, WDIDataPoint[]> = {
  "NY.GDP.MKTP.KD.ZG": [
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2000, value: 3.8 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2002, value: 4.0 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2004, value: 7.7 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2006, value: 7.3 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2008, value: 9.0 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2010, value: 8.5 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2012, value: 8.2 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2014, value: 8.1 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2016, value: 6.1 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2017, value: 4.5 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2018, value: 5.4 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2019, value: 5.8 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2020, value: 1.6 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2021, value: 7.4 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2022, value: 5.7 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "GDP Growth (annual %)", year: 2023, value: 6.3 },
  ],
  "SI.POV.NAHC": [
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Poverty headcount ratio", year: 2000, value: 27.5 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Poverty headcount ratio", year: 2005, value: 23.5 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Poverty headcount ratio", year: 2010, value: 17.0 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Poverty headcount ratio", year: 2015, value: 14.1 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Poverty headcount ratio", year: 2019, value: 11.0 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Poverty headcount ratio", year: 2021, value: 17.0 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Poverty headcount ratio", year: 2022, value: 14.1 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Poverty headcount ratio", year: 2023, value: 11.0 },
  ],
  "BX.KLT.DINV.WD.GD.ZS": [
    { country: "Uzbekistan", countryCode: "UZB", indicator: "FDI, net inflows (% of GDP)", year: 2000, value: 0.7 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "FDI, net inflows (% of GDP)", year: 2005, value: 0.9 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "FDI, net inflows (% of GDP)", year: 2010, value: 3.2 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "FDI, net inflows (% of GDP)", year: 2015, value: 1.6 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "FDI, net inflows (% of GDP)", year: 2018, value: 2.4 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "FDI, net inflows (% of GDP)", year: 2020, value: 3.0 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "FDI, net inflows (% of GDP)", year: 2022, value: 3.0 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "FDI, net inflows (% of GDP)", year: 2023, value: 3.3 },
  ],
  "NE.TRD.GNFS.ZS": [
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Trade (% of GDP)", year: 2000, value: 55.2 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Trade (% of GDP)", year: 2005, value: 66.7 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Trade (% of GDP)", year: 2010, value: 52.0 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Trade (% of GDP)", year: 2015, value: 38.5 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Trade (% of GDP)", year: 2018, value: 60.1 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Trade (% of GDP)", year: 2020, value: 56.8 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Trade (% of GDP)", year: 2022, value: 62.3 },
    { country: "Uzbekistan", countryCode: "UZB", indicator: "Trade (% of GDP)", year: 2023, value: 58.7 },
  ],
};

// Simple in-memory cache
const dataCache = new Map<string, { data: WDIDataPoint[]; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

async function cachedFetchMultiCountry(
  countries: string[],
  indicator: string,
  startYear: number,
  endYear: number
): Promise<WDIDataPoint[]> {
  const key = `${countries.sort().join(",")}-${indicator}-${startYear}-${endYear}`;
  const cached = dataCache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  const data = await fetchMultiCountry(countries, indicator, startYear, endYear);

  if (data.length > 0) {
    dataCache.set(key, { data, timestamp: Date.now() });
    return data;
  }

  // Fallback: use embedded sample data
  const fallback = FALLBACK_DATA[indicator];
  if (fallback) {
    const filtered = fallback.filter(
      (d) =>
        countries.includes(d.countryCode) &&
        d.year >= startYear &&
        d.year <= endYear
    );
    return filtered;
  }

  return [];
}

async function cachedFetchIndicator(
  countryCode: string,
  indicator: string,
  startYear: number,
  endYear: number
): Promise<WDIDataPoint[]> {
  const key = `${countryCode}-${indicator}-${startYear}-${endYear}`;
  const cached = dataCache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  const data = await fetchIndicator(countryCode, indicator, startYear, endYear);

  if (data.length > 0) {
    dataCache.set(key, { data, timestamp: Date.now() });
    return data;
  }

  // Fallback
  const fallback = FALLBACK_DATA[indicator];
  if (fallback) {
    return fallback.filter(
      (d) =>
        d.countryCode === countryCode &&
        d.year >= startYear &&
        d.year <= endYear
    );
  }

  return [];
}

function generateInsight(
  data: WDIDataPoint[],
  indicatorCode: string,
  selectedCountries: string[]
): { text: string; variant: "info" | "success" | "warning" | "danger" } {
  const indicatorName = getIndicatorName(indicatorCode);
  const unit = getIndicatorUnit(indicatorCode);

  // Get UZB data
  const uzbData = data
    .filter((d) => d.countryCode === "UZB")
    .sort((a, b) => a.year - b.year);

  if (uzbData.length < 2) {
    return {
      text: `Select a time range with available data to see insights about ${indicatorName}.`,
      variant: "info",
    };
  }

  const firstPoint = uzbData[0];
  const lastPoint = uzbData[uzbData.length - 1];
  const startVal = firstPoint.value!;
  const endVal = lastPoint.value!;
  const change = endVal - startVal;
  const pctChange = startVal !== 0 ? ((change / Math.abs(startVal)) * 100) : 0;
  const direction = change > 0 ? "increased" : "decreased";
  const absChange = Math.abs(change);
  const absPctChange = Math.abs(pctChange);

  let variant: "info" | "success" | "warning" | "danger" = "info";

  // Determine variant based on indicator and direction
  const positiveGrowthIndicators = [
    "NY.GDP.MKTP.KD.ZG",
    "NY.GDP.PCAP.PP.CD",
    "NE.TRD.GNFS.ZS",
    "BX.KLT.DINV.WD.GD.ZS",
  ];
  const negativeGrowthIndicators = [
    "SI.POV.NAHC",
    "FP.CPI.TOTL.ZG",
    "SL.UEM.TOTL.ZS",
  ];

  if (positiveGrowthIndicators.includes(indicatorCode)) {
    variant = change > 0 ? "success" : "warning";
  } else if (negativeGrowthIndicators.includes(indicatorCode)) {
    variant = change < 0 ? "success" : "warning";
  }

  let text = `Uzbekistan's ${indicatorName} has ${direction} by ${absChange.toFixed(1)}${unit} (${absPctChange.toFixed(1)}%) from ${firstPoint.year} to ${lastPoint.year}.`;

  // Compare with regional average if multiple countries selected
  if (selectedCountries.length > 1) {
    const otherCountries = selectedCountries.filter((c) => c !== "UZB");
    const otherData = data.filter(
      (d) => otherCountries.includes(d.countryCode) && d.value !== null
    );

    if (otherData.length > 0) {
      // Get latest values for other countries
      const latestOtherValues = otherCountries
        .map((code) => {
          const countryPoints = otherData
            .filter((d) => d.countryCode === code)
            .sort((a, b) => b.year - a.year);
          return countryPoints[0]?.value;
        })
        .filter((v): v is number => v != null);

      if (latestOtherValues.length > 0) {
        const regionalAvg =
          latestOtherValues.reduce((a, b) => a + b, 0) /
          latestOtherValues.length;
        const diff = endVal - regionalAvg;
        const comparison = diff > 0 ? "outpacing" : "trailing";
        const comparisonUnit = unit === "%" ? "percentage points" : unit;
        text += ` Currently ${comparison} the regional average by ${Math.abs(diff).toFixed(1)} ${comparisonUnit}.`;
      }
    }
  }

  return { text, variant };
}

export default function DevelopmentDashboardPage() {
  // Controls state
  const [selectedCountries, setSelectedCountries] = useState<string[]>(["UZB"]);
  const [startYear, setStartYear] = useState(2000);
  const [endYear, setEndYear] = useState(2024);
  const [selectedIndicator, setSelectedIndicator] = useState(
    INDICATOR_OPTIONS[0].code
  );
  const [chartType, setChartType] = useState<"line" | "bar">("line");

  // Data state
  const [mainData, setMainData] = useState<WDIDataPoint[]>([]);
  const [miniChartData, setMiniChartData] = useState<
    Record<string, WDIDataPoint[]>
  >({});
  const [loading, setLoading] = useState(true);
  const [miniLoading, setMiniLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  // Ref to track if initial load has happened
  const initialLoadDone = useRef(false);

  // Fetch main chart data
  const fetchMainData = useCallback(async () => {
    setLoading(true);
    setUsingFallback(false);
    try {
      const data = await cachedFetchMultiCountry(
        selectedCountries,
        selectedIndicator,
        startYear,
        endYear
      );
      setMainData(data);
      // Detect if we got fallback data (only UZB when multiple countries requested)
      if (data.length > 0 && selectedCountries.length > 1) {
        const countriesInData = new Set(data.map((d) => d.countryCode));
        if (countriesInData.size === 1 && countriesInData.has("UZB")) {
          setUsingFallback(true);
        }
      }
    } catch {
      setUsingFallback(true);
      const fallback = FALLBACK_DATA[selectedIndicator] || [];
      setMainData(
        fallback.filter(
          (d) =>
            selectedCountries.includes(d.countryCode) &&
            d.year >= startYear &&
            d.year <= endYear
        )
      );
    }
    setLoading(false);
  }, [selectedCountries, selectedIndicator, startYear, endYear]);

  // Fetch mini-chart data (always UZB)
  const fetchMiniData = useCallback(async () => {
    setMiniLoading(true);
    const results: Record<string, WDIDataPoint[]> = {};

    await Promise.all(
      MINI_CHART_INDICATORS.map(async (mini) => {
        const indicatorCode = WDI_INDICATORS[mini.key].code;
        const data = await cachedFetchIndicator(
          "UZB",
          indicatorCode,
          startYear,
          endYear
        );
        results[mini.key] = data;
      })
    );

    setMiniChartData(results);
    setMiniLoading(false);
  }, [startYear, endYear]);

  useEffect(() => {
    fetchMainData();
  }, [fetchMainData]);

  useEffect(() => {
    if (!initialLoadDone.current) {
      fetchMiniData();
      initialLoadDone.current = true;
    }
  }, [fetchMiniData]);

  // Refetch mini charts when time range changes
  useEffect(() => {
    if (initialLoadDone.current) {
      fetchMiniData();
    }
  }, [startYear, endYear, fetchMiniData]);

  // Toggle country selection
  const toggleCountry = (code: string) => {
    setSelectedCountries((prev) => {
      if (prev.includes(code)) {
        // Don't allow deselecting all countries
        if (prev.length === 1) return prev;
        return prev.filter((c) => c !== code);
      }
      return [...prev, code];
    });
  };

  // Build Plotly chart data
  const plotlyData = useMemo(() => {
    if (mainData.length === 0) return [];

    const grouped = groupByYear(mainData);
    const countries = selectedCountries;

    if (chartType === "line") {
      return countries.map((code) => {
        const countryName =
          CENTRAL_ASIA_COUNTRIES.find((c) => c.code === code)?.name || code;
        const years = grouped.map((g) => g.year as number);
        const values = grouped.map((g) => (g[code] as number) ?? null);

        return {
          x: years,
          y: values,
          type: "scatter" as const,
          mode: "lines+markers" as const,
          name: countryName,
          line: { color: COUNTRY_COLORS[code], width: 2.5 },
          marker: { color: COUNTRY_COLORS[code], size: 6 },
          connectgaps: false,
          hovertemplate: `<b>${countryName}</b><br>Year: %{x}<br>Value: %{y:.2f}${getIndicatorUnit(selectedIndicator)}<extra></extra>`,
        };
      });
    }

    // Bar chart
    return countries.map((code) => {
      const countryName =
        CENTRAL_ASIA_COUNTRIES.find((c) => c.code === code)?.name || code;
      const years = grouped.map((g) => g.year as number);
      const values = grouped.map((g) => (g[code] as number) ?? null);

      return {
        x: years,
        y: values,
        type: "bar" as const,
        name: countryName,
        marker: { color: COUNTRY_COLORS[code], opacity: 0.85 },
        hovertemplate: `<b>${countryName}</b><br>Year: %{x}<br>Value: %{y:.2f}${getIndicatorUnit(selectedIndicator)}<extra></extra>`,
      };
    });
  }, [mainData, selectedCountries, chartType, selectedIndicator]);

  // Plotly layout
  const plotlyLayout = useMemo(
    () => ({
      autosize: true,
      height: 420,
      margin: { l: 60, r: 30, t: 30, b: 50 },
      paper_bgcolor: "transparent",
      plot_bgcolor: "transparent",
      font: { family: "'DM Sans', sans-serif", color: "#002244" },
      xaxis: {
        title: "Year",
        gridcolor: "rgba(0,34,68,0.06)",
        tickfont: { size: 12 },
        dtick: endYear - startYear > 15 ? 5 : endYear - startYear > 8 ? 2 : 1,
      },
      yaxis: {
        title: getIndicatorName(selectedIndicator),
        gridcolor: "rgba(0,34,68,0.06)",
        tickfont: { size: 12 },
        zeroline: true,
        zerolinecolor: "rgba(0,34,68,0.1)",
      },
      legend: {
        orientation: "h" as const,
        yanchor: "bottom" as const,
        y: 1.02,
        xanchor: "right" as const,
        x: 1,
        font: { size: 12 },
      },
      barmode: "group" as const,
      hovermode: "x unified" as const,
    }),
    [selectedIndicator, startYear, endYear]
  );

  // Generate insight
  const insight = useMemo(
    () =>
      generateInsight(
        mainData,
        selectedIndicator,
        selectedCountries
      ),
    [mainData, selectedIndicator, selectedCountries]
  );

  const currentIndicatorName = getIndicatorName(selectedIndicator);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-navy">
          Uzbekistan Development Dashboard
        </h1>
        <p className="text-navy/60 mt-2">
          Explore Uzbekistan&apos;s development trajectory and compare with
          Central Asian peers using real World Bank data.
        </p>
      </div>

      {/* Controls Panel */}
      <div id="controls" data-section="Dashboard Controls" className="bg-surface rounded-xl border border-navy/5 p-5 shadow-sm space-y-5">
        <h2 className="text-sm font-heading font-semibold text-navy/70 uppercase tracking-wide">
          Dashboard Controls
        </h2>

        {/* Country Selection */}
        <div>
          <label className="text-sm font-medium text-navy block mb-2">
            Countries
          </label>
          <div className="flex flex-wrap gap-2">
            {CENTRAL_ASIA_COUNTRIES.map((country) => {
              const isSelected = selectedCountries.includes(country.code);
              return (
                <button
                  key={country.code}
                  onClick={() => toggleCountry(country.code)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${
                    isSelected
                      ? "bg-wbblue text-white border-wbblue shadow-sm"
                      : "bg-light text-navy/60 border-navy/10 hover:border-wbblue/30 hover:text-navy"
                  }`}
                >
                  <span className="mr-1.5">{COUNTRY_FLAGS[country.code]}</span>
                  {country.code}
                </button>
              );
            })}
          </div>
        </div>

        {/* Indicator Dropdown */}
        <div>
          <label
            htmlFor="indicator-select"
            className="text-sm font-medium text-navy block mb-2"
          >
            Indicator
          </label>
          <select
            id="indicator-select"
            value={selectedIndicator}
            onChange={(e) => setSelectedIndicator(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-navy/10 bg-light text-navy text-sm focus:outline-none focus:ring-2 focus:ring-wbblue/30 focus:border-wbblue"
          >
            {INDICATOR_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.name}
              </option>
            ))}
          </select>
        </div>

        {/* Time Range Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SliderControl
            label="Start Year"
            value={startYear}
            min={2000}
            max={endYear - 1}
            unit=""
            onChange={setStartYear}
          />
          <SliderControl
            label="End Year"
            value={endYear}
            min={startYear + 1}
            max={2024}
            unit=""
            onChange={setEndYear}
          />
        </div>
      </div>

      {/* Fallback data warning */}
      {usingFallback && (
        <div className="flex items-center gap-2 text-xs text-gold-dark bg-gold/5 border border-gold/20 rounded-lg px-3 py-2">
          <span className="font-semibold">Note:</span>
          <span>Using cached sample data — World Bank API temporarily unavailable. Some countries may not appear.</span>
        </div>
      )}

      {/* Main Chart */}
      <div id="main-chart" data-section="Main Chart" className="bg-surface rounded-xl border border-navy/5 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-heading font-semibold text-navy">
            {currentIndicatorName}
          </h2>
          <div className="flex gap-1 bg-light rounded-lg p-0.5">
            <button
              onClick={() => setChartType("line")}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                chartType === "line"
                  ? "bg-wbblue text-white shadow-sm"
                  : "text-navy/50 hover:text-navy"
              }`}
            >
              Line
            </button>
            <button
              onClick={() => setChartType("bar")}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                chartType === "bar"
                  ? "bg-wbblue text-white shadow-sm"
                  : "text-navy/50 hover:text-navy"
              }`}
            >
              Bar
            </button>
          </div>
        </div>

        {loading ? (
          <div className="space-y-3 animate-pulse">
            <div className="h-[420px] bg-navy/5 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-8 h-8 border-2 border-wbblue/30 border-t-wbblue rounded-full animate-spin mx-auto mb-2" />
                <p className="text-sm text-navy/40">Loading data from World Bank...</p>
              </div>
            </div>
          </div>
        ) : plotlyData.length === 0 ? (
          <div className="h-[420px] bg-navy/5 rounded-lg flex items-center justify-center">
            <p className="text-sm text-navy/40">
              No data available for the selected parameters. Try adjusting the
              time range or indicator.
            </p>
          </div>
        ) : (
          <div className="w-full">
            <Plot
              data={plotlyData}
              layout={plotlyLayout}
              config={{
                responsive: true,
                displayModeBar: true,
                displaylogo: false,
                modeBarButtonsToRemove: [
                  "select2d",
                  "lasso2d",
                  "autoScale2d",
                ],
              }}
              style={{ width: "100%", height: "420px" }}
              useResizeHandler
            />
          </div>
        )}
      </div>

      {/* Insight Panel */}
      <div id="insight" data-section="Data Insight">
        <InsightPanel title="Data Insight" variant={insight.variant}>
          <p>{insight.text}</p>
        </InsightPanel>
      </div>

      {/* Mini Charts */}
      <div id="key-indicators" data-section="Key Indicators">
        <h2 className="text-lg font-heading font-semibold text-navy mb-4">
          Key Indicators — Uzbekistan
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {MINI_CHART_INDICATORS.map((mini) => {
            const data = miniChartData[mini.key] || [];
            const chartData = data.map((d) => ({ value: d.value ?? 0 }));
            const latestVal =
              data.length > 0
                ? `${data[data.length - 1].value?.toFixed(1)}${getIndicatorUnit(WDI_INDICATORS[mini.key].code)}`
                : "N/A";

            return (
              <div
                key={mini.key}
                className="bg-surface rounded-xl border border-navy/5 p-4 shadow-sm"
              >
                {miniLoading ? (
                  <div className="space-y-2 animate-pulse">
                    <div className="h-3 bg-navy/5 rounded w-2/3" />
                    <div className="h-[60px] bg-navy/5 rounded" />
                  </div>
                ) : (
                  <MiniChart
                    data={chartData}
                    color={mini.color}
                    label={mini.label}
                    latestValue={latestVal}
                    height={60}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Data Source Attribution */}
      <div className="text-xs text-navy/30 text-center pb-4">
        Data source: World Bank World Development Indicators (WDI) API. Updated
        periodically. Some indicators may have limited data availability for
        certain countries and years.
      </div>
    </div>
  );
}
