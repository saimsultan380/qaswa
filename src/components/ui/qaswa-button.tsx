import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "white" | "tertiary";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "rounded-md bg-brand-orange text-surface hover:bg-brand-orange-hover hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "rounded-md border border-brand-blue/25 bg-surface text-brand-blue hover:border-brand-blue hover:bg-brand-blue-tint hover:-translate-y-0.5 active:translate-y-0",
  white:
    "rounded-md bg-surface text-ink hover:bg-canvas hover:-translate-y-0.5 active:translate-y-0",
  tertiary:
    "inline-flex items-center gap-2 text-brand-blue font-semibold relative after:absolute after:bottom-0 after:inset-x-0 after:h-[1.5px] after:origin-left rtl:after:origin-right after:scale-x-0 hover:after:scale-x-100 after:bg-brand-orange after:transition-transform after:duration-300",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm sm:text-[15px]",
  lg: "px-7 py-3.5 text-[15px] sm:text-base",
};

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  externalArrow?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export function QaswaLinkButton({
  variant = "primary",
  size = "md",
  showArrow = true,
  externalArrow = false,
  icon,
  children,
  className,
  href,
  ...rest
}: LinkButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2.5 font-display font-bold transition-all duration-200 cursor-pointer",
        variantStyles[variant],
        variant !== "tertiary" && sizeStyles[size],
        className
      )}
      {...rest}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {showArrow && (
        <span
          className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
          aria-hidden="true"
        >
          {externalArrow ? (
            <ArrowUpRight className="h-4 w-4 stroke-[2]" />
          ) : (
            <ArrowRight className="h-4 w-4 stroke-[2]" />
          )}
        </span>
      )}
    </a>
  );
}

type NativeButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function QaswaButton({
  variant = "primary",
  size = "md",
  showArrow = false,
  icon,
  children,
  className,
  ...rest
}: NativeButtonProps) {
  return (
    <button
      className={cn(
        "group inline-flex items-center justify-center gap-2.5 font-display font-bold transition-all duration-200 cursor-pointer",
        variantStyles[variant],
        variant !== "tertiary" && sizeStyles[size],
        className
      )}
      {...rest}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {showArrow && (
        <span
          className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
          aria-hidden="true"
        >
          <ArrowRight className="h-4 w-4 stroke-[2]" />
        </span>
      )}
    </button>
  );
}
