import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * StatusTag
 * ---------------------------------------------------------------------------
 * Figma: "status-tag" (node 3:3813, instance labeled "Realistic").
 *
 * Confirmed: white pill-corner chip (radius 4px), padding 8px/4px,
 * label in Open Sans SemiBold 14/20 (caption/C1/strong), teal text (#227777).
 *
 * Only one tone was inspected in this file. The `tone` prop below adds the
 * other semantic tones [INFERRED] so the component can represent different
 * statuses (e.g. difficulty level, completion state) — confirm exact hex
 * values against Figma once those variants are available.
 * ---------------------------------------------------------------------------
 */

const statusTagVariants = cva(
  "inline-flex items-center justify-center rounded-interactive-xs bg-fill-section-primary px-inset-xs py-inset-2xs font-caption font-semibold text-c1 whitespace-nowrap",
  {
    variants: {
      tone: {
        // [CONFIRMED] the only tone inspected in Figma
        info: "text-text-status-info",
        // [INFERRED]
        neutral: "text-text-secondary",
        // [INFERRED]
        success: "text-[#1c7c3c]",
        // [INFERRED]
        warning: "text-[#8a5a00]",
        // [INFERRED]
        error: "text-[#b3261e]",
      },
    },
    defaultVariants: {
      tone: "info",
    },
  },
);

export interface StatusTagProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusTagVariants> {}

const StatusTag = React.forwardRef<HTMLSpanElement, StatusTagProps>(
  ({ className, tone, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(statusTagVariants({ tone }), className)}
        {...props}
      />
    );
  },
);
StatusTag.displayName = "StatusTag";

export { StatusTag, statusTagVariants };
