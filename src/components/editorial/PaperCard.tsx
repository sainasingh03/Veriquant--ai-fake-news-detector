"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PaperCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "bordered" | "elevated";
}

export default function PaperCard({
  children,
  className,
  variant = "default",
}: PaperCardProps) {
  return (
    <div
      className={cn(
        "bg-card paper-texture transition-all duration-300",
        {
          "border border-border": variant === "bordered",
          "border-2 border-foreground shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1":
            variant === "elevated",
          "": variant === "default",
        },
        className
      )}
    >
      {children}
    </div>
  );
}
