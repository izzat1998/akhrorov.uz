"use client";

import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface DataSeries {
  dataKey: string;
  name: string;
  color: string;
}

interface LineChartProps {
  data: Record<string, unknown>[];
  xDataKey: string;
  series: DataSeries[];
  height?: number;
  xLabel?: string;
  yLabel?: string;
  ariaLabel?: string;
}

const COLORS = ["#0071BC", "#002244", "#F4B400", "#00A86B", "#E63946"];

export default function LineChart({
  data,
  xDataKey,
  series,
  height = 350,
  xLabel,
  yLabel,
  ariaLabel,
}: LineChartProps) {
  return (
    <div role="img" aria-label={ariaLabel || "Line chart"}>
    <ResponsiveContainer width="100%" height={height}>
      <RechartsLineChart
        data={data}
        margin={{ top: 10, right: 20, left: 10, bottom: xLabel ? 30 : 10 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#002244" strokeOpacity={0.07} />
        <XAxis
          dataKey={xDataKey}
          tick={{ fontSize: 12, fill: "#002244" }}
          tickLine={false}
          axisLine={{ stroke: "#002244", strokeOpacity: 0.1 }}
          label={xLabel ? { value: xLabel, position: "bottom", offset: 15, style: { fontSize: 12, fill: "#002244" } } : undefined}
        />
        <YAxis
          tick={{ fontSize: 12, fill: "#002244" }}
          tickLine={false}
          axisLine={false}
          label={yLabel ? { value: yLabel, angle: -90, position: "insideLeft", offset: 0, style: { fontSize: 12, fill: "#002244" } } : undefined}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#FFFFFF",
            border: "1px solid rgba(0,34,68,0.1)",
            borderRadius: "8px",
            boxShadow: "0 4px 20px rgba(0,34,68,0.08)",
            fontSize: 13,
          }}
        />
        <Legend
          wrapperStyle={{ fontSize: 12, paddingTop: 10 }}
        />
        {series.map((s, i) => (
          <Line
            key={s.dataKey}
            type="monotone"
            dataKey={s.dataKey}
            name={s.name}
            stroke={s.color || COLORS[i % COLORS.length]}
            strokeWidth={2}
            dot={{ r: 3, fill: s.color || COLORS[i % COLORS.length] }}
            activeDot={{ r: 5 }}
          />
        ))}
      </RechartsLineChart>
    </ResponsiveContainer>
    </div>
  );
}
