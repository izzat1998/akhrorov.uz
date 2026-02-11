"use client";

import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface MiniChartProps {
  data: { value: number }[];
  color?: string;
  height?: number;
  label?: string;
  latestValue?: string;
}

export default function MiniChart({
  data,
  color = "#0071BC",
  height = 60,
  label,
  latestValue,
}: MiniChartProps) {
  return (
    <div className="space-y-1">
      {(label || latestValue) && (
        <div className="flex items-center justify-between">
          {label && (
            <span className="text-xs font-medium text-navy/60">{label}</span>
          )}
          {latestValue && (
            <span className="text-sm font-mono font-semibold text-navy">
              {latestValue}
            </span>
          )}
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data}>
          <Tooltip
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "1px solid rgba(0,34,68,0.1)",
              borderRadius: "6px",
              fontSize: 11,
              padding: "4px 8px",
            }}
            formatter={(value) => [Number(value).toFixed(1), ""]}
            labelFormatter={() => ""}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 3, fill: color }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
