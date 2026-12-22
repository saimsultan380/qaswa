"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import type { StatItem } from "@/data/site";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

interface StatCardProps {
  stats: StatItem[];
  locale: AppLocale;
  badgeLabel?: string;
  className?: string;
}

function CountUpValue({
  target,
  suffix,
  active,
  instant,
}: {
  target: number;
  suffix: string;
  active: boolean;
  instant: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!active || instant) return;

    let startTime: number | null = null;
    const durationMs = 1300;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, instant, target]);

  return (
    <span dir="ltr" className="inline-block tabular-nums">
      {instant ? target : displayValue}
      {suffix}
    </span>
  );
}

export function StatCard({
  stats,
  locale,
  badgeLabel,
  className,
}: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-card border border-line bg-surface p-5 sm:p-7 shadow-float",
        className
      )}
    >
      {badgeLabel && (
        <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
          <span className="text-eyebrow text-subtle">{badgeLabel}</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue">
            <span className="h-2 w-2 rounded-full bg-brand-orange" />
            KSA
          </span>
        </div>
      )}

      {/* 3-column compact row on mobile & desktop per prompt.md Section 13 */}
      <div className="grid grid-cols-3 gap-3 sm:gap-6 divide-x rtl:divide-x-reverse divide-line">
        {stats.map((stat, idx) => (
          <div
            key={stat.id}
            className={cn("flex flex-col", idx > 0 && "ps-3 sm:ps-6")}
          >
            <span className="font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-none tracking-tight text-brand-orange">
              <CountUpValue
                target={stat.numericValue}
                suffix={stat.suffix}
                active={isInView}
                instant={Boolean(shouldReduceMotion)}
              />
            </span>
            <span className="mt-2 text-xs sm:text-sm font-medium leading-snug text-slate">
              {stat.label[locale]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
