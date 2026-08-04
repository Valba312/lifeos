"use client";

import { motion } from "framer-motion";
import { TrendingDown, TrendingUp, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TrendDirection } from "@/types";

interface TrendIndicatorProps {
  direction: TrendDirection;
  value: number;
  className?: string;
}

export function TrendIndicator({
  direction,
  value,
  className,
}: TrendIndicatorProps) {
  const Icon =
    direction === "up"
      ? TrendingUp
      : direction === "down"
        ? TrendingDown
        : Minus;

  const colorClass =
    direction === "up"
      ? "text-success"
      : direction === "down"
        ? "text-danger"
        : "text-muted-foreground";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      className={cn("flex items-center gap-1 text-xs font-medium", colorClass, className)}
    >
      <Icon className="h-3.5 w-3.5" />
      {direction !== "neutral" && (
        <span>
          {direction === "up" ? "+" : "-"}
          {value}
        </span>
      )}
      {direction === "neutral" && <span>—</span>}
    </motion.div>
  );
}
