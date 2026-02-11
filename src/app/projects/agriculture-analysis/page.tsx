"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import InsightPanel from "@/components/ui/InsightPanel";
import {
  regions,
  reformTimeline,
  AVAILABLE_YEARS,
  METRIC_OPTIONS,
  CROP_OPTIONS,
  getAllRegionsMetric,
  getRegionMetric,
  getYearOverYearChange,
  type MetricKey,
  type CropKey,
  type ReformEvent,
} from "@/data/agriculture";

// ---------------------------------------------------------------------------
// SVG path data for Uzbekistan's 14 regions (simplified/schematic boundaries)
// Coordinates are in a 600x400 viewBox space
// ---------------------------------------------------------------------------
const REGION_PATHS: Record<string, string> = {
  karakalpakstan:
    "M 30,30 L 120,20 L 180,40 L 200,80 L 210,130 L 190,180 L 160,200 L 130,210 L 90,200 L 50,170 L 30,120 Z",
  khorezm:
    "M 160,200 L 190,180 L 210,190 L 220,220 L 200,240 L 170,230 Z",
  navoi:
    "M 200,80 L 280,60 L 340,80 L 360,130 L 340,180 L 300,200 L 260,210 L 220,220 L 210,190 L 190,180 L 160,200 L 130,210 L 150,170 L 180,140 L 210,130 Z",
  bukhara:
    "M 130,210 L 160,200 L 170,230 L 200,240 L 220,220 L 260,210 L 270,250 L 250,290 L 200,310 L 150,300 L 110,270 L 100,240 Z",
  samarkand:
    "M 260,210 L 300,200 L 330,210 L 350,230 L 340,260 L 310,270 L 270,250 Z",
  kashkadarya:
    "M 270,250 L 310,270 L 340,260 L 360,280 L 350,320 L 310,340 L 260,330 L 240,300 L 250,290 Z",
  surkhandarya:
    "M 350,320 L 360,280 L 390,290 L 410,320 L 400,360 L 370,370 L 340,350 Z",
  jizzakh:
    "M 300,200 L 340,180 L 380,190 L 390,210 L 380,230 L 350,230 L 330,210 Z",
  syrdarya:
    "M 380,190 L 420,180 L 440,200 L 430,220 L 410,220 L 390,210 Z",
  tashkent_city:
    "M 400,140 L 415,135 L 425,145 L 420,158 L 405,158 Z",
  tashkent_region:
    "M 340,130 L 370,110 L 400,115 L 430,130 L 440,160 L 440,180 L 420,180 L 380,190 L 340,180 L 360,130 Z",
  namangan:
    "M 440,160 L 470,140 L 510,145 L 530,160 L 520,180 L 490,190 L 460,185 L 440,180 Z",
  fergana:
    "M 440,180 L 460,185 L 490,190 L 520,200 L 540,220 L 520,240 L 490,235 L 460,225 L 440,210 L 430,220 L 440,200 Z",
  andijan:
    "M 520,180 L 550,170 L 575,185 L 570,210 L 540,220 L 520,200 L 490,190 L 520,180 Z",
};

// Region label positions (approximate center of each region)
const REGION_LABELS: Record<string, { x: number; y: number }> = {
  karakalpakstan: { x: 120, y: 115 },
  khorezm: { x: 190, y: 210 },
  navoi: { x: 260, y: 140 },
  bukhara: { x: 190, y: 260 },
  samarkand: { x: 305, y: 235 },
  kashkadarya: { x: 305, y: 295 },
  surkhandarya: { x: 375, y: 330 },
  jizzakh: { x: 345, y: 205 },
  syrdarya: { x: 415, y: 200 },
  tashkent_city: { x: 412, y: 148 },
  tashkent_region: { x: 370, y: 165 },
  namangan: { x: 485, y: 165 },
  fergana: { x: 485, y: 215 },
  andijan: { x: 548, y: 195 },
};

// ---------------------------------------------------------------------------
// Color interpolation (same as ChoroplethMap for consistency)
// ---------------------------------------------------------------------------
function interpolateColor(
  color1: string,
  color2: string,
  factor: number
): string {
  const hex = (c: string) => parseInt(c, 16);
  const r1 = hex(color1.slice(1, 3)),
    g1 = hex(color1.slice(3, 5)),
    b1 = hex(color1.slice(5, 7));
  const r2 = hex(color2.slice(1, 3)),
    g2 = hex(color2.slice(3, 5)),
    b2 = hex(color2.slice(5, 7));
  const r = Math.round(r1 + (r2 - r1) * factor);
  const g = Math.round(g1 + (g2 - g1) * factor);
  const b = Math.round(b1 + (b2 - b1) * factor);
  return `rgb(${r},${g},${b})`;
}

// ---------------------------------------------------------------------------
// Policy insights keyed by context
// ---------------------------------------------------------------------------
function generateInsight(
  metric: MetricKey | CropKey,
  year: number,
  selectedRegionId: string | null,
  activeReform: ReformEvent | null
): { title: string; text: string; variant: "info" | "success" | "warning" } {
  if (activeReform) {
    const regionNames = activeReform.affectedRegions
      .map((id) => regions.find((r) => r.id === id)?.name)
      .filter(Boolean)
      .join(", ");
    return {
      title: `${activeReform.title} (${activeReform.year})`,
      text: `${activeReform.description} Most affected regions: ${regionNames}.`,
      variant: "info",
    };
  }

  if (selectedRegionId) {
    const region = regions.find((r) => r.id === selectedRegionId);
    if (region) {
      if (
        selectedRegionId === "karakalpakstan" ||
        selectedRegionId === "khorezm"
      ) {
        return {
          title: "Aral Sea Impact Zone",
          text: `${region.name}'s agricultural performance reflects the Aral Sea ecological crisis. Irrigation efficiency remains among the lowest nationwide, and arable land continues to shrink due to salinization. The 2020 Water Resource Management Reform targets these regions with drip irrigation subsidies, though recovery will be gradual.`,
          variant: "warning",
        };
      }
      if (["fergana", "andijan", "namangan"].includes(selectedRegionId)) {
        return {
          title: "Fergana Valley - Agricultural Hub",
          text: `${region.name} benefits from fertile soils and established irrigation in the Fergana Valley. Post-2017 cotton reform shifted production toward higher-value fruits and vegetables, with these regions adapting faster due to better infrastructure. Yield growth has consistently outpaced the national average.`,
          variant: "success",
        };
      }
      return {
        title: `Regional Focus: ${region.name}`,
        text: `${region.name} produces primarily ${region.primaryCrops.join(", ")}. Since 2017, the region has seen improvements in irrigation efficiency and crop diversification as part of nationwide agricultural modernization.`,
        variant: "info",
      };
    }
  }

  if (metric === "cottonYield") {
    return {
      title: "Cotton Sector Transformation",
      text: "Post-2017 cotton reform shifted Uzbekistan from state-mandated quotas to market pricing. Regions with better irrigation infrastructure (Fergana, Andijan) adapted faster, showing 18% higher yield growth compared to water-scarce western regions.",
      variant: "info",
    };
  }
  if (metric === "irrigationEfficiency") {
    return {
      title: "Irrigation Modernization",
      text: "The 2020 Water Resource Management Reform introduced volumetric water pricing and subsidized drip irrigation. While national efficiency improved from ~45% to ~60%, Karakalpakstan and Navoi still lag below 50%, reflecting the severity of the Aral Sea crisis.",
      variant: "warning",
    };
  }
  if (metric === "fruitVegYield") {
    return {
      title: "Diversification Success",
      text: "Fruit and vegetable production has surged since export liberalization in 2022. Surkhandarya leads with citrus, while the Fergana Valley dominates in stone fruits. Cold chain logistics subsidies have reduced post-harvest losses by an estimated 15%.",
      variant: "success",
    };
  }

  return {
    title: "Agricultural Transformation",
    text: `Uzbekistan's agricultural sector has undergone significant reform since 2017. Viewing ${year} data reveals the ongoing transition from cotton monoculture toward diversified, market-oriented agriculture. Regional disparities remain a key policy challenge.`,
    variant: "info",
  };
}

// ---------------------------------------------------------------------------
// Main Page Component
// ---------------------------------------------------------------------------
export default function AgricultureAnalysisPage() {
  // State
  const [selectedMetric, setSelectedMetric] = useState<MetricKey>("cropYield");
  const [selectedCrop, setSelectedCrop] = useState<CropKey>("cottonYield");
  const [showYear, setShowYear] = useState(2024);
  const [compareYear, setCompareYear] = useState(2017);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [activeReform, setActiveReform] = useState<ReformEvent | null>(null);

  // Determine active metric (cropYield uses the crop sub-selector)
  const activeMetric: MetricKey | CropKey =
    selectedMetric === "cropYield" ? selectedCrop : selectedMetric;
  const activeUnit =
    selectedMetric === "cropYield"
      ? "t/ha"
      : METRIC_OPTIONS.find((m) => m.key === selectedMetric)?.unit ?? "";

  // Choropleth data
  const mapData = useMemo(
    () => getAllRegionsMetric(activeMetric, showYear),
    [activeMetric, showYear]
  );
  const { minVal, maxVal, dataMap } = useMemo(() => {
    const values = mapData.map((d) => d.value);
    const map = new Map(mapData.map((d) => [d.id, d]));
    return {
      minVal: values.length ? Math.min(...values) : 0,
      maxVal: values.length ? Math.max(...values) : 1,
      dataMap: map,
    };
  }, [mapData]);

  const getColor = useCallback(
    (id: string) => {
      const region = dataMap.get(id);
      if (!region || region.value === 0) return "#E8E8E8";
      const range = maxVal - minVal;
      const factor = range === 0 ? 0.5 : (region.value - minVal) / range;
      return interpolateColor("#E8F4FD", "#002244", factor);
    },
    [dataMap, minVal, maxVal]
  );

  // Selected region detail data
  const selectedRegionData = useMemo(() => {
    if (!selectedRegion) return null;
    const region = regions.find((r) => r.id === selectedRegion);
    if (!region) return null;

    const metrics = METRIC_OPTIONS.map((m) => {
      const currentVal = getRegionMetric(selectedRegion, m.key, showYear);
      const change = getYearOverYearChange(
        selectedRegion,
        m.key,
        compareYear,
        showYear
      );
      return { ...m, currentVal, change };
    });

    // Also add current crop yield
    const cropVal = getRegionMetric(selectedRegion, selectedCrop, showYear);
    const cropChange = getYearOverYearChange(
      selectedRegion,
      selectedCrop,
      compareYear,
      showYear
    );
    const cropLabel =
      CROP_OPTIONS.find((c) => c.key === selectedCrop)?.label ?? "Crop";

    return { region, metrics, cropVal, cropChange, cropLabel };
  }, [selectedRegion, showYear, compareYear, selectedCrop]);

  // Reform-highlighted regions
  const highlightedRegions = useMemo(
    () => (activeReform ? new Set(activeReform.affectedRegions) : new Set<string>()),
    [activeReform]
  );

  // Insight
  const insight = useMemo(
    () => generateInsight(activeMetric, showYear, selectedRegion, activeReform),
    [activeMetric, showYear, selectedRegion, activeReform]
  );

  // Max values for metric bars
  const metricMaxes: Record<string, number> = {
    cropYield: 6,
    irrigationEfficiency: 100,
    arableLand: 500,
    agriculturalEmployment: 50,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-navy">
          Agricultural Sector Analysis
        </h1>
        <p className="text-navy/60 mt-2 max-w-2xl">
          Interactive choropleth map of Uzbekistan showing agricultural
          performance by region. Explore how post-2017 reforms have reshaped the
          sector across 14 regions.
        </p>
      </div>

      {/* Controls */}
      <div id="controls" data-section="Map Controls" className="bg-surface rounded-xl border border-navy/5 p-4 sm:p-6 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Metric */}
          <div>
            <label className="block text-xs font-heading font-semibold text-navy/50 uppercase tracking-wider mb-1.5">
              Metric
            </label>
            <select
              value={selectedMetric}
              onChange={(e) => {
                setSelectedMetric(e.target.value as MetricKey);
                setActiveReform(null);
              }}
              className="w-full rounded-lg border border-navy/10 bg-light px-3 py-2 text-sm text-navy font-body focus:outline-none focus:ring-2 focus:ring-wbblue/30"
            >
              {METRIC_OPTIONS.map((m) => (
                <option key={m.key} value={m.key}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          {/* Crop toggle (visible only for crop yield metric) */}
          <div>
            <label className="block text-xs font-heading font-semibold text-navy/50 uppercase tracking-wider mb-1.5">
              Crop Type
            </label>
            <div className="flex rounded-lg border border-navy/10 overflow-hidden">
              {CROP_OPTIONS.map((c) => (
                <button
                  key={c.key}
                  onClick={() => {
                    setSelectedMetric("cropYield");
                    setSelectedCrop(c.key as CropKey);
                    setActiveReform(null);
                  }}
                  className={`flex-1 px-2 py-2 text-xs font-heading font-medium transition-colors ${
                    selectedMetric === "cropYield" && selectedCrop === c.key
                      ? "bg-navy text-white"
                      : "bg-light text-navy/60 hover:bg-navy/5"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Show year */}
          <div>
            <label className="block text-xs font-heading font-semibold text-navy/50 uppercase tracking-wider mb-1.5">
              Show Year
            </label>
            <select
              value={showYear}
              onChange={(e) => setShowYear(Number(e.target.value))}
              className="w-full rounded-lg border border-navy/10 bg-light px-3 py-2 text-sm text-navy font-body focus:outline-none focus:ring-2 focus:ring-wbblue/30"
            >
              {AVAILABLE_YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Compare to */}
          <div>
            <label className="block text-xs font-heading font-semibold text-navy/50 uppercase tracking-wider mb-1.5">
              Compare To
            </label>
            <select
              value={compareYear}
              onChange={(e) => setCompareYear(Number(e.target.value))}
              className="w-full rounded-lg border border-navy/10 bg-light px-3 py-2 text-sm text-navy font-body focus:outline-none focus:ring-2 focus:ring-wbblue/30"
            >
              {AVAILABLE_YEARS.filter((y) => y !== showYear).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Map + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div id="map" data-section="Regional Map" className="lg:col-span-2 bg-surface rounded-xl border border-navy/5 p-4 sm:p-6 shadow-sm">
          <div className="relative">
            <svg
              viewBox="0 0 600 400"
              className="w-full h-auto"
              role="img"
              aria-label="Choropleth map of Uzbekistan agricultural regions"
            >
              {/* Background */}
              <rect width="600" height="400" fill="#F8F9FA" rx="8" />

              {/* Region shapes */}
              {Object.entries(REGION_PATHS).map(([id, pathD]) => {
                const isSelected = selectedRegion === id;
                const isHovered = hoveredRegion === id;
                const isHighlighted = highlightedRegions.has(id);
                const fillColor = getColor(id);

                return (
                  <g key={id}>
                    <path
                      d={pathD}
                      fill={fillColor}
                      stroke={
                        isSelected
                          ? "#F4B400"
                          : isHovered
                            ? "#0071BC"
                            : isHighlighted
                              ? "#F4B400"
                              : "#FFFFFF"
                      }
                      strokeWidth={
                        isSelected ? 2.5 : isHovered ? 2 : isHighlighted ? 2 : 0.8
                      }
                      className="cursor-pointer transition-colors duration-200"
                      onMouseEnter={() => setHoveredRegion(id)}
                      onMouseLeave={() => setHoveredRegion(null)}
                      onClick={() => {
                        setSelectedRegion(selectedRegion === id ? null : id);
                        setActiveReform(null);
                      }}
                    />
                    {/* Pulsing ring for reform-highlighted regions */}
                    {isHighlighted && !isSelected && (
                      <circle
                        cx={REGION_LABELS[id]?.x ?? 0}
                        cy={REGION_LABELS[id]?.y ?? 0}
                        r="12"
                        fill="none"
                        stroke="#F4B400"
                        strokeWidth="1.5"
                        opacity="0.7"
                      >
                        <animate
                          attributeName="r"
                          from="8"
                          to="18"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.7"
                          to="0"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Region labels (small text) */}
              {regions.map((region) => {
                const pos = REGION_LABELS[region.id];
                if (!pos) return null;
                const val = dataMap.get(region.id);
                // Don't show label for tiny Tashkent City
                if (region.id === "tashkent_city") return null;
                return (
                  <g key={`label-${region.id}`} pointerEvents="none">
                    <text
                      x={pos.x}
                      y={pos.y - 6}
                      textAnchor="middle"
                      className="fill-navy/70 font-body"
                      fontSize="7"
                      fontWeight="600"
                    >
                      {region.name.replace(" Region", "")}
                    </text>
                    {val && (
                      <text
                        x={pos.x}
                        y={pos.y + 5}
                        textAnchor="middle"
                        className="fill-navy/50 font-body"
                        fontSize="6"
                      >
                        {val.value.toFixed(1)} {activeUnit}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Hover tooltip */}
            <AnimatePresence>
              {hoveredRegion && dataMap.get(hoveredRegion) && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="absolute top-2 right-2 bg-surface border border-navy/10 rounded-lg px-3 py-2 shadow-lg pointer-events-none z-10"
                >
                  <p className="text-sm font-heading font-semibold text-navy">
                    {dataMap.get(hoveredRegion)!.name}
                  </p>
                  <p className="text-xs text-navy/60">
                    {METRIC_OPTIONS.find((m) => m.key === selectedMetric)
                      ?.label ??
                      CROP_OPTIONS.find((c) => c.key === selectedCrop)
                        ?.label}
                    :{" "}
                    <span className="font-mono font-semibold text-navy">
                      {dataMap.get(hoveredRegion)!.value.toFixed(1)}{" "}
                      {activeUnit}
                    </span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Legend */}
            <div className="flex items-center justify-center gap-2 mt-3">
              <span className="text-xs text-navy/40 font-mono">
                {minVal.toFixed(1)}
              </span>
              <div
                className="h-2 w-36 rounded-full"
                style={{
                  background:
                    "linear-gradient(to right, #E8F4FD, #002244)",
                }}
              />
              <span className="text-xs text-navy/40 font-mono">
                {maxVal.toFixed(1)}
              </span>
              <span className="text-xs text-navy/40 ml-1">{activeUnit}</span>
            </div>
          </div>
        </div>

        {/* Region Detail Panel */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {selectedRegionData ? (
              <motion.div
                key={selectedRegionData.region.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-surface rounded-xl border border-navy/5 p-5 shadow-sm space-y-5"
              >
                {/* Region header */}
                <div className="flex items-center gap-2">
                  <span className="text-lg" role="img" aria-label="location">
                    📍
                  </span>
                  <h3 className="text-lg font-heading font-bold text-navy">
                    {selectedRegionData.region.name}
                  </h3>
                </div>

                <p className="text-xs text-navy/50">
                  Primary crops:{" "}
                  {selectedRegionData.region.primaryCrops.join(", ")}
                </p>

                {/* Metric bars */}
                <div className="space-y-4">
                  {selectedRegionData.metrics.map((m) => {
                    const barMax = metricMaxes[m.key] ?? 100;
                    const pct =
                      m.currentVal !== null
                        ? Math.min((m.currentVal / barMax) * 100, 100)
                        : 0;
                    return (
                      <div key={m.key} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-heading font-semibold text-navy/70">
                            {m.label}
                          </span>
                          <span className="text-xs font-mono text-navy">
                            {m.currentVal?.toFixed(1) ?? "N/A"}{" "}
                            {m.unit}
                          </span>
                        </div>
                        <div className="h-2 bg-navy/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="h-full rounded-full bg-wbblue"
                          />
                        </div>
                        {m.change && (
                          <p className="text-xs text-navy/50">
                            vs {compareYear}:{" "}
                            <span
                              className={
                                m.change.percentage >= 0
                                  ? "text-success font-semibold"
                                  : "text-danger font-semibold"
                              }
                            >
                              {m.change.percentage >= 0 ? "↑" : "↓"}
                              {Math.abs(m.change.percentage)}%
                            </span>
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Crop specific */}
                <div className="border-t border-navy/5 pt-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-heading font-semibold text-navy/70">
                      {selectedRegionData.cropLabel} Yield
                    </span>
                    <span className="text-xs font-mono text-navy">
                      {selectedRegionData.cropVal?.toFixed(1) ?? "N/A"} t/ha
                    </span>
                  </div>
                  {selectedRegionData.cropChange && (
                    <p className="text-xs text-navy/50">
                      vs {compareYear}:{" "}
                      <span
                        className={
                          selectedRegionData.cropChange.percentage >= 0
                            ? "text-success font-semibold"
                            : "text-danger font-semibold"
                        }
                      >
                        {selectedRegionData.cropChange.percentage >= 0
                          ? "↑"
                          : "↓"}
                        {Math.abs(selectedRegionData.cropChange.percentage)}%
                      </span>
                    </p>
                  )}
                </div>

                <button
                  onClick={() => setSelectedRegion(null)}
                  className="w-full text-xs text-navy/40 hover:text-navy/60 transition-colors mt-2"
                >
                  Close panel
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-surface rounded-xl border border-navy/5 p-5 shadow-sm flex flex-col items-center justify-center min-h-[300px] text-center"
              >
                <div className="text-3xl mb-3 opacity-30">🗺️</div>
                <p className="text-sm text-navy/40 font-heading">
                  Click a region on the map to view detailed agricultural data
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Reform Timeline */}
      <div id="reforms" data-section="Reform Timeline" className="bg-surface rounded-xl border border-navy/5 p-4 sm:p-6 shadow-sm">
        <h2 className="text-lg font-heading font-bold text-navy mb-4">
          Agricultural Reform Timeline
        </h2>
        <div className="relative">
          {/* Horizontal line */}
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-navy/10" />

          <div className="flex justify-between items-start overflow-x-auto pb-2 snap-x scrollbar-hide gap-1">
            {reformTimeline.map((reform) => {
              const isActive = activeReform?.year === reform.year;
              return (
                <button
                  key={reform.year}
                  onClick={() => {
                    setActiveReform(isActive ? null : reform);
                    setSelectedRegion(null);
                  }}
                  className="relative flex flex-col items-center min-w-[100px] px-2 group snap-center"
                >
                  {/* Dot */}
                  <div
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-xs font-heading font-bold transition-all z-10 ${
                      isActive
                        ? "bg-gold border-gold text-navy scale-110"
                        : "bg-surface border-navy/20 text-navy/60 group-hover:border-wbblue group-hover:text-wbblue"
                    }`}
                  >
                    {reform.year}
                  </div>
                  {/* Title */}
                  <p
                    className={`text-xs font-heading font-medium mt-2 text-center leading-tight max-w-[100px] transition-colors ${
                      isActive ? "text-navy" : "text-navy/50 group-hover:text-navy/70"
                    }`}
                  >
                    {reform.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Reform description tooltip */}
          <AnimatePresence>
            {activeReform && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-4 bg-gold/5 border border-gold/20 rounded-lg p-4"
              >
                <h4 className="text-sm font-heading font-bold text-navy">
                  {activeReform.title} ({activeReform.year})
                </h4>
                <p className="text-sm text-navy/70 mt-1 leading-relaxed">
                  {activeReform.description}
                </p>
                <p className="text-xs text-navy/40 mt-2">
                  Affected regions highlighted on map
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Policy Insight Panel */}
      <InsightPanel title={insight.title} variant={insight.variant}>
        <p>{insight.text}</p>
      </InsightPanel>

      {/* Summary statistics */}
      <div id="summary" data-section="Summary Statistics" className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            label: "Regions",
            value: "14",
            sub: "administrative divisions",
          },
          {
            label: "Cotton Yield Growth",
            value: "+32%",
            sub: "2017-2024, leading regions",
          },
          {
            label: "Irrigation Improvement",
            value: "+15pp",
            sub: "national average",
          },
          {
            label: "Reform Milestones",
            value: "5",
            sub: "since 2017",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-surface rounded-xl border border-navy/5 p-4 shadow-sm text-center"
          >
            <p className="text-2xl font-heading font-bold text-navy">
              {stat.value}
            </p>
            <p className="text-xs font-heading font-semibold text-navy/50 mt-1">
              {stat.label}
            </p>
            <p className="text-xs text-navy/30 mt-0.5">{stat.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
