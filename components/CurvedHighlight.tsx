import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const CURVE_PATHS = {
  arch: "M2 9.5C52 3 148 2.5 198 8.5",
  wave: "M2 8.5C45 3.5 92 11 138 6C162 3.5 182 5.5 198 8",
  tilt: "M2 10C65 7.5 135 4.5 198 3.5",
  swoop: "M2 10.5C68 3 146 11.5 238 4.5",
} as const;

export type CurveVariant = keyof typeof CURVE_PATHS;

interface CurvedStrokeProps {
  variant: CurveVariant;
  className?: string;
  strokeWidth?: number;
  strokeClassName?: string;
}

/**
 * Hand-drawn curved SVG underline stroke using the semantic primary accent.
 */
export function CurvedStroke({
  variant,
  className,
  strokeWidth = 2.4,
  strokeClassName,
}: CurvedStrokeProps) {
  const viewBox = variant === "swoop" ? "0 0 240 14" : "0 0 200 13";

  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full overflow-visible",
        className
      )}
    >
      <path
        d={CURVE_PATHS[variant]}
        strokeWidth={strokeWidth}
        className={cn(
          "fill-none stroke-primary [stroke-linecap:round]",
          strokeClassName
        )}
      />
    </svg>
  );
}

interface CurvedHighlightProps {
  children: ReactNode;
  variant: CurveVariant;
}

/**
 * Inline emphasis wrapper pairing slate brand text with a delicate curved crimson underline.
 */
export function CurvedHighlight({ children, variant }: CurvedHighlightProps) {
  return (
    <span className="relative inline-block whitespace-nowrap font-medium text-brand">
      {children}
      <CurvedStroke
        variant={variant}
        strokeWidth={1.7}
        strokeClassName="stroke-primary/75"
        className="-bottom-1 h-2"
      />
    </span>
  );
}
