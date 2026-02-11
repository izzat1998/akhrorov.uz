"use client";

import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface BarSeries {
  dataKey: string;
  name: string;
  color: string;
}

interface BarChartProps {
  data: Record<string, unknown>[];
  xDataKey: string;
  series: BarSeries[];
  height?: number;
  stacked?: boolean;
  layout?: "horizontal" | "vertical";
  ariaLabel?: string;
}

const COLORS = ["#0071BC", "#002244", "#F4B400", "#00A86B", "#E63946"];

export default function BarChart({
  data,
  xDataKey,
  series,
  height = 350,
  stacked = false,
  layout = "horizontal",
  ariaLabel,
}: BarChartProps) {
  const isVertical = layout === "vertical";

  return (
    <div role="img" aria-label={ariaLabel || "Bar chart"}>
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBarChart
        data={data}
        layout={layout}
        margin={{ top: 10, right: 20, left: isVertical ? 80 : 10, bottom: 10 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#002244" strokeOpacity={0.07} />
        {isVertical ? (
          <>
            <XAxis type="number" tick={{ fontSize: 12, fill: "#002244" }} tickLine={false} />
            <YAxis
              dataKey={xDataKey}
              type="category"
              tick={{ fontSize: 12, fill: "#002244" }}
              tickLine={false}
              axisLine={false}
              width={75}
            />
          </>
        ) : (
          <>
            <XAxis
              dataKey={xDataKey}
              tick={{ fontSize: 12, fill: "#002244" }}
              tickLine={false}
              axisLine={{ stroke: "#002244", strokeOpacity: 0.1 }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#002244" }}
              tickLine={false}
              axisLine={false}
            />
          </>
        )}
        <Tooltip
          contentStyle={{
            backgroundColor: "#FFFFFF",
            border: "1px solid rgba(0,34,68,0.1)",
            borderRadius: "8px",
            boxShadow: "0 4px 20px rgba(0,34,68,0.08)",
            fontSize: 13,
          }}
        />
        <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
        {series.map((s, i) => (
          <Bar
            key={s.dataKey}
            dataKey={s.dataKey}
            name={s.name}
            fill={s.color || COLORS[i % COLORS.length]}
            stackId={stacked ? "stack" : undefined}
            radius={[4, 4, 0, 0]}
          />
        ))}
      </RechartsBarChart>
    </ResponsiveContainer>
    </div>
  );
}
