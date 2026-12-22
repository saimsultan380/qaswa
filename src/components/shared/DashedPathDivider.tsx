"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface DashedPathDividerProps {
  variant?: "hero-curve" | "section-bridge";
  className?: string;
}

/**
 * Animated SVG route/path divider inspired by the Vortex cargo reference.
 * Uses stroke-dashoffset / pathLength reveal on scroll and mirrors cleanly in RTL.
 */
export function DashedPathDivider({
  variant = "section-bridge",
  className,
}: DashedPathDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const shouldReduceMotion = useReducedMotion();

  if (variant === "hero-curve") {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn(
          "pointer-events-none relative mx-auto w-full max-w-[1180px] overflow-hidden px-4 rtl:-scale-x-100",
          className
        )}
      >
        <svg
          viewBox="0 0 1120 110"
          fill="none"
          className="h-16 sm:h-24 w-full"
        >
          {/* Base faint track */}
          <path
            d="M 32 16 C 240 16, 290 92, 560 58 C 830 24, 890 94, 1088 94"
            stroke="var(--qaswa-border)"
            strokeWidth="2"
            strokeDasharray="7 8"
            strokeLinecap="round"
          />
          {/* Animated orange active route */}
          <motion.path
            d="M 32 16 C 240 16, 290 92, 560 58 C 830 24, 890 94, 1088 94"
            stroke="var(--qaswa-orange)"
            strokeWidth="2.25"
            strokeDasharray="7 8"
            strokeLinecap="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: 0.3 }}
            animate={
              isInView
                ? { pathLength: 1, opacity: 1 }
                : { pathLength: shouldReduceMotion ? 1 : 0, opacity: 0.3 }
            }
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Route Nodes */}
          <circle cx="32" cy="16" r="6" fill="var(--qaswa-orange-tint)" />
          <circle cx="32" cy="16" r="3.5" fill="var(--qaswa-orange)" />

          <circle cx="560" cy="58" r="7" fill="var(--qaswa-blue-tint)" />
          <circle cx="560" cy="58" r="3.5" fill="var(--qaswa-blue)" />

          <circle cx="1088" cy="94" r="6" fill="var(--qaswa-orange-tint)" />
          <circle cx="1088" cy="94" r="3.5" fill="var(--qaswa-orange)" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none mx-auto w-full max-w-[1040px] px-6 py-2 rtl:-scale-x-100",
        className
      )}
    >
      <svg viewBox="0 0 980 68" fill="none" className="h-12 sm:h-14 w-full">
        <path
          d="M 24 34 C 250 4, 380 64, 490 34 C 600 4, 730 64, 956 34"
          stroke="var(--qaswa-border)"
          strokeWidth="1.75"
          strokeDasharray="6 7"
          strokeLinecap="round"
        />
        <motion.path
          d="M 24 34 C 250 4, 380 64, 490 34 C 600 4, 730 64, 956 34"
          stroke="var(--qaswa-orange)"
          strokeOpacity="0.7"
          strokeWidth="1.75"
          strokeDasharray="6 7"
          strokeLinecap="round"
          initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
          animate={
            isInView
              ? { pathLength: 1 }
              : { pathLength: shouldReduceMotion ? 1 : 0 }
          }
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <circle cx="24" cy="34" r="4" fill="var(--qaswa-orange)" />
        <circle cx="490" cy="34" r="4" fill="var(--qaswa-blue)" />
        <circle cx="956" cy="34" r="4" fill="var(--qaswa-orange)" />
      </svg>
    </div>
  );
}
