import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * IconSquare
 * ---------------------------------------------------------------------------
 * Figma: "icon-square" (node 3:5447) — a 48px teal rounded chip holding a
 * centered 24px icon. In the inspected instance it wraps the
 * "education/presentation-chart" icon; use lucide-react's <Presentation />
 * as the closest equivalent, or pass any icon element.
 *
 * Confirmed: size 48px, radius 8px, bg #dcf9f9, icon 24px centered.
 * `size` variant below adds smaller/larger steps [INFERRED].
 * ---------------------------------------------------------------------------
 */

const iconSquareVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-container-2xs bg-fill-illustration-bg text-text-primary",
  {
    variants: {
      size: {
        // [INFERRED]
        sm: "size-8 [&_svg]:size-4",
        // [CONFIRMED] 48px chip / 24px icon
        md: "size-12 [&_svg]:size-6",
        // [INFERRED]
        lg: "size-16 [&_svg]:size-8",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export interface IconSquareProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof iconSquareVariants> {
  /** A lucide-react icon element, e.g. <Presentation />. */
  icon: React.ReactNode;
}

const IconSquare = React.forwardRef<HTMLDivElement, IconSquareProps>(
  ({ className, size, icon, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(iconSquareVariants({ size }), className)}
        {...props}
      >
        {icon}
      </div>
    );
  },
);
IconSquare.displayName = "IconSquare";

export { IconSquare, iconSquareVariants };
