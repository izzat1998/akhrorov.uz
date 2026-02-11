"use client";

import { motion } from "framer-motion";
import { ReactNode, KeyboardEvent } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export default function Card({
  children,
  className = "",
  hover = true,
  onClick,
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -2 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      onClick={onClick}
      onKeyDown={onClick ? (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } } : undefined}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={`bg-surface border border-navy/[0.06] p-6 transition-all duration-300 ${
        hover ? "hover:border-navy/[0.12] hover:shadow-[0_8px_40px_rgba(27,42,61,0.06)]" : ""
      } ${
        onClick ? "cursor-pointer focus:outline-none focus:ring-1 focus:ring-gold/40" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
