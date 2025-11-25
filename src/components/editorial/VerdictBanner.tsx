"use client";

import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type VerdictType = "verified" | "disputed" | "unverified" | "mixed";

interface VerdictBannerProps {
  verdict: VerdictType;
  confidence: number;
  className?: string;
}

const VERDICT_CONFIG = {
  verified: {
    label: "VERIFIED",
    icon: CheckCircle2,
    color: "text-[var(--editorial-verified)]",
    bg: "bg-[var(--editorial-verified)]/10",
    border: "border-[var(--editorial-verified)]",
  },
  disputed: {
    label: "DISPUTED",
    icon: XCircle,
    color: "text-[var(--editorial-disputed)]",
    bg: "bg-[var(--editorial-disputed)]/10",
    border: "border-[var(--editorial-disputed)]",
  },
  unverified: {
    label: "UNVERIFIED",
    icon: AlertCircle,
    color: "text-[var(--editorial-neutral)]",
    bg: "bg-[var(--editorial-neutral)]/10",
    border: "border-[var(--editorial-neutral)]",
  },
  mixed: {
    label: "MIXED EVIDENCE",
    icon: AlertCircle,
    color: "text-[var(--editorial-blue)]",
    bg: "bg-[var(--editorial-blue)]/10",
    border: "border-[var(--editorial-blue)]",
  },
};

export default function VerdictBanner({
  verdict,
  confidence,
  className,
}: VerdictBannerProps) {
  const config = VERDICT_CONFIG[verdict];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "border-l-4 p-6 paper-texture",
        config.bg,
        config.border,
        className
      )}
    >
      <div className="flex items-start gap-4">
        <Icon className={cn("w-8 h-8 shrink-0", config.color)} />
        <div className="flex-1">
          <h3 className={cn("byline text-lg font-bold mb-1", config.color)}>
            {config.label}
          </h3>
          <p className="text-sm editorial-sans text-muted-foreground mb-3">
            Confidence Level: {Math.round(confidence * 100)}%
          </p>
          <div className="w-full bg-border rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${confidence * 100}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={cn("h-full", config.bg.replace("/10", ""))}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
