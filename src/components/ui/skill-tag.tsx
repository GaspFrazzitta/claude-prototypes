import * as React from "react";
import { skillColor, skillPastelColor, skillLabel, type Skill } from "@/components/ui/skill-progress-chart";
import { cn } from "@/lib/utils";

/**
 * SkillTag
 * ---------------------------------------------------------------------------
 * Not sourced from Figma — built to match a provided reference image:
 * a solid pastel pill (full radius) with bold black text, one color per
 * skill. Shares its color source (`skillColor`/`skillPastelColor`) with
 * <SkillProgressChart> so the chart lines and these tags never drift
 * apart if the palette changes.
 *
 * Deliberately separate from <StatusTag> — StatusTag carries semantic
 * meaning (success/warning/error) via a small, low-key chip; this is a
 * brand-colored category pill with its own distinct shape (rounded-full
 * vs. 4px) and much bolder presence, so mixing the two into one
 * component would confuse two different jobs.
 * ---------------------------------------------------------------------------
 */

export interface SkillTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  skill: Skill;
}

const SkillTag = React.forwardRef<HTMLSpanElement, SkillTagProps>(
  ({ skill, className, style, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center whitespace-nowrap rounded-interactive-circular px-4 py-1.5 font-body text-b2 font-bold text-[#101112]",
          className,
        )}
        style={{ backgroundColor: skillPastelColor[skill], ...style }}
        {...props}
      >
        {skillLabel[skill]}
      </span>
    );
  },
);
SkillTag.displayName = "SkillTag";

export { SkillTag };
