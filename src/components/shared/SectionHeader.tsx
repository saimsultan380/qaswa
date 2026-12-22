import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  titleLead: string;
  titleRest: string;
  subtitle?: string;
  align?: "start" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  titleLead,
  titleRest,
  subtitle,
  align = "start",
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "max-w-3xl space-y-4",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      <p className="text-eyebrow text-brand-blue">{eyebrow}</p>

      <h2 className="text-display-h2 text-ink">
        <span>{titleLead}</span>{" "}
        <span>{titleRest}</span>
      </h2>

      {subtitle && (
        <p
          className={cn(
            "text-base sm:text-lg leading-relaxed text-slate max-w-2xl",
            isCenter && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
