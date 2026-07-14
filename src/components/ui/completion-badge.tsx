import * as React from "react";
import { Check, Clock, X } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * CompletionBadge
 * ---------------------------------------------------------------------------
 * Not sourced from Figma — built from a provided results-page mockup
 * ("Completed" pill: blue outline, check-circle icon, blue label). Distinct
 * from <StatusTag> (which is a borderless Figma-confirmed chip used on
 * illustration cards) — this is specifically for test/attempt status.
 * ---------------------------------------------------------------------------
 */

const completionBadgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-interactive-circular border px-3 py-1 font-caption text-c1 font-semibold",
  {
    variants: {
      status: {
        completed: "border-[#378ADD] text-[#185FA5]",
        "in-progress": "border-stroke-container-primary text-text-tertiary",
        failed: "border-[#E24B4A] text-[#A32D2D]",
      },
    },
    defaultVariants: {
      status: "completed",
    },
  },
);

const icons: Record<"completed" | "in-progress" | "failed", typeof Check> = {
  completed: Check,
  "in-progress": Clock,
  failed: X,
};

export interface CompletionBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof completionBadgeVariants> {}

const CompletionBadge = React.forwardRef<HTMLSpanElement, CompletionBadgeProps>(
  ({ className, status = "completed", children, ...props }, ref) => {
    const resolvedStatus = status ?? "completed";
    const Icon = icons[resolvedStatus];
    return (
      <span ref={ref} className={cn(completionBadgeVariants({ status: resolvedStatus }), className)} {...props}>
        <Icon className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
        {children}
      </span>
    );
  },
);
CompletionBadge.displayName = "CompletionBadge";

export { CompletionBadge, completionBadgeVariants };
