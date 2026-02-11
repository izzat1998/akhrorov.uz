import { ReactNode } from "react";

interface InsightPanelProps {
  title?: string;
  children: ReactNode;
  variant?: "info" | "success" | "warning" | "danger";
}

const variantStyles = {
  info: {
    border: "border-l-wbblue",
    bg: "bg-wbblue/[0.03]",
    titleColor: "text-wbblue",
    accent: "text-wbblue",
  },
  success: {
    border: "border-l-success",
    bg: "bg-success/[0.03]",
    titleColor: "text-success",
    accent: "text-success",
  },
  warning: {
    border: "border-l-gold",
    bg: "bg-gold/[0.04]",
    titleColor: "text-gold",
    accent: "text-gold",
  },
  danger: {
    border: "border-l-danger",
    bg: "bg-danger/[0.03]",
    titleColor: "text-danger",
    accent: "text-danger",
  },
};

export default function InsightPanel({
  title = "Key Insight",
  children,
  variant = "info",
}: InsightPanelProps) {
  const style = variantStyles[variant];

  return (
    <div
      className={`${style.bg} border-l-2 ${style.border} px-5 py-4 sm:px-6`}
    >
      <h4
        className={`text-xs font-mono font-medium ${style.titleColor} mb-2 tracking-wider uppercase`}
      >
        {title}
      </h4>
      <div className="text-sm text-darktext/70 leading-relaxed font-body">
        {children}
      </div>
    </div>
  );
}
