import Image from "next/image";
import { cn } from "@/lib/utils";

interface QaswaLogoProps {
  locale?: "en" | "ar";
  className?: string;
  showTagline?: boolean;
}

export function QaswaLogo({
  locale = "en",
  className,
  showTagline = false,
}: QaswaLogoProps) {
  return (
    <span className={cn("inline-flex select-none items-center gap-2.5", className)}>
      <Image
        src="/brand/qaswa-mark.svg"
        width={44}
        height={44}
        alt=""
        unoptimized
        className="size-11 shrink-0"
      />
      <span className="flex flex-col">
        <span className="font-display text-xl font-extrabold tracking-tight text-ink">
          {locale === "ar" ? "قسوة" : "Qaswa"}
        </span>
        {showTagline && (
          <span className="text-xs font-medium text-subtle">
            {locale === "ar" ? "مبانٍ جاهزة وحاويات شحن" : "Cabins & Containers"}
          </span>
        )}
      </span>
    </span>
  );
}
