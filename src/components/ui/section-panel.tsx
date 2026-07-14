import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * SectionPanel
 * ---------------------------------------------------------------------------
 * Not sourced from Figma — built from a provided results-page mockup.
 * Same visual header treatment as <Accordion>'s trigger row (icon-square +
 * title, white bg, rounded container) but static — no chevron, no
 * collapse — for pages like "Full test practice results" where the
 * section is always expanded.
 * ---------------------------------------------------------------------------
 */

export interface SectionPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Rendered on the left of the header, typically an <IconSquare>. */
  icon?: React.ReactNode;
  title: string;
}

const SectionPanel = React.forwardRef<HTMLDivElement, SectionPanelProps>(
  ({ className, icon, title, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "overflow-hidden rounded-container-2xs border border-stroke-container-primary bg-fill-section-primary",
          className,
        )}
        {...props}
      >
        <div className="flex items-center gap-inset-container-xs p-inset-container-md">
          {icon}
          <h3 className="font-heading text-h6 font-semibold text-text-primary">{title}</h3>
        </div>
        {children}
      </div>
    );
  },
);
SectionPanel.displayName = "SectionPanel";

export { SectionPanel };
