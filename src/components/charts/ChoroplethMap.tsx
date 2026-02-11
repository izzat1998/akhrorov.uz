"use client";

import { useState, useMemo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";

export interface RegionData {
  id: string;
  name: string;
  value: number;
}

interface ChoroplethMapProps {
  data: RegionData[];
  geoUrl: string;
  colorScale?: [string, string]; // [min color, max color]
  onRegionClick?: (region: RegionData) => void;
  selectedRegion?: string | null;
  valueLabel?: string;
  projectionConfig?: {
    center?: [number, number];
    scale?: number;
  };
}

function interpolateColor(color1: string, color2: string, factor: number): string {
  const hex = (c: string) => parseInt(c, 16);
  const r1 = hex(color1.slice(1, 3));
  const g1 = hex(color1.slice(3, 5));
  const b1 = hex(color1.slice(5, 7));
  const r2 = hex(color2.slice(1, 3));
  const g2 = hex(color2.slice(3, 5));
  const b2 = hex(color2.slice(5, 7));
  const r = Math.round(r1 + (r2 - r1) * factor);
  const g = Math.round(g1 + (g2 - g1) * factor);
  const b = Math.round(b1 + (b2 - b1) * factor);
  return `rgb(${r},${g},${b})`;
}

export default function ChoroplethMap({
  data,
  geoUrl,
  colorScale = ["#E8F4FD", "#002244"],
  onRegionClick,
  selectedRegion,
  valueLabel = "Value",
  projectionConfig = { center: [64, 41.5], scale: 2200 },
}: ChoroplethMapProps) {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const { minVal, maxVal, dataMap } = useMemo(() => {
    const values = data.map((d) => d.value);
    const map = new Map(data.map((d) => [d.id, d]));
    return {
      minVal: Math.min(...values),
      maxVal: Math.max(...values),
      dataMap: map,
    };
  }, [data]);

  const getColor = (id: string) => {
    const region = dataMap.get(id);
    if (!region) return "#E8E8E8";
    const range = maxVal - minVal;
    const factor = range === 0 ? 0.5 : (region.value - minVal) / range;
    return interpolateColor(colorScale[0], colorScale[1], factor);
  };

  return (
    <div className="relative">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={projectionConfig}
        width={600}
        height={400}
        style={{ width: "100%", height: "auto" }}
      >
        <ZoomableGroup>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const id = geo.properties.NAME_1 || geo.properties.name || geo.id;
                const regionData = dataMap.get(id);
                const isSelected = selectedRegion === id;
                const isHovered = hoveredRegion === id;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={getColor(id)}
                    stroke={isSelected ? "#F4B400" : isHovered ? "#0071BC" : "#FFFFFF"}
                    strokeWidth={isSelected ? 2 : isHovered ? 1.5 : 0.5}
                    style={{
                      default: { outline: "none" },
                      hover: { outline: "none", cursor: "pointer" },
                      pressed: { outline: "none" },
                    }}
                    onMouseEnter={() => setHoveredRegion(id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                    onClick={() => {
                      if (regionData && onRegionClick) {
                        onRegionClick(regionData);
                      }
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      {/* Tooltip */}
      {hoveredRegion && dataMap.get(hoveredRegion) && (
        <div className="absolute top-2 right-2 bg-surface border border-navy/10 rounded-lg px-3 py-2 shadow-lg pointer-events-none">
          <p className="text-sm font-heading font-semibold text-navy">
            {dataMap.get(hoveredRegion)!.name}
          </p>
          <p className="text-xs text-navy/60">
            {valueLabel}: {dataMap.get(hoveredRegion)!.value.toLocaleString()}
          </p>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center justify-center gap-2 mt-2">
        <span className="text-xs text-navy/40">{minVal.toLocaleString()}</span>
        <div
          className="h-2 w-32 rounded-full"
          style={{
            background: `linear-gradient(to right, ${colorScale[0]}, ${colorScale[1]})`,
          }}
        />
        <span className="text-xs text-navy/40">{maxVal.toLocaleString()}</span>
      </div>
    </div>
  );
}
