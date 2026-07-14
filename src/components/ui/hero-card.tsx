import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * HeroCard
 * ---------------------------------------------------------------------------
 * Figma: nodes 3:3810 ("Full practice test") and 3:4188 ("Practice by
 * skill") — the two large feature cards at the top of the practice screen.
 *
 * This wasn't in the original component pass; discovered while assembling
 * the screen. Confirmed from both instances:
 *   - White card, 1px border (#dfe1e1), 16px radius, 32px padding, 42px gap
 *   - 192px illustration tile, 8px radius, illustration ~140px centered,
 *     <StatusTag> originally pinned near the top-left corner in Figma;
 *     per request, now positioned top-right with an 8px top/right margin
 *     instead (see badge wrapper below).
 *   - Title: Open Sans SemiBold 24/32 (heading/H5), text-primary
 *   - Description: Open Sans Regular 14/20 (caption/C1), text-tertiary
 *   - Meta list: 2 lines, Open Sans SemiBold 12/16 (caption/C2), text-tertiary
 *   - CTA: <Button> — first instance uses variant="primary", second uses
 *     variant="secondary" with a trailing chevron icon. Right-aligned with
 *     the text column above it (`self-end`), per request — title/
 *     description/meta stay left-aligned.
 *
 * The illustration tile background differs between the two inspected
 * instances (a lavender tone on the first, confirmed teal #dcf9f9 on the
 * second) — exposed here as `tileClassName` rather than hardcoded.
 * ---------------------------------------------------------------------------
 */

export interface HeroCardProps extends React.HTMLAttributes<HTMLDivElement> {
  illustration: React.ReactNode;
  /** Background classes for the 192px illustration tile, e.g. "bg-[#dcf9f9]". */
  tileClassName?: string;
  badge?: React.ReactNode;
  title: string;
  description: string;
  /** Short meta lines rendered below the description, e.g. ["30 min", "Generates a score"]. */
  meta: string[];
  cta: React.ReactNode;
}

const HeroCard = React.forwardRef<HTMLDivElement, HeroCardProps>(
  (
    { className, illustration, tileClassName, badge, title, description, meta, cta, ...props },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex w-full items-start gap-[42px] rounded-container-sm border border-stroke-container-light bg-fill-section-primary p-inset-container-md",
          className,
        )}
        {...props}
      >
        <div
          className={cn(
            "relative flex size-[192px] shrink-0 items-center justify-center rounded-container-2xs",
            tileClassName ?? "bg-fill-illustration-bg",
          )}
        >
          {illustration}
          {badge ? <div className="absolute right-2 top-2">{badge}</div> : null}
        </div>

        <div className="flex h-full min-w-0 flex-1 flex-col items-start gap-inset-container-sm">
          <div className="flex w-full flex-col items-start gap-inset-container-2xs">
            <h3 className="w-full font-heading text-h5 font-semibold text-text-primary">
              {title}
            </h3>
            <p className="font-caption text-c1 text-text-tertiary">{description}</p>
          </div>

          <ul className="flex w-full flex-col items-start gap-1 font-caption text-c2 font-semibold text-text-tertiary">
            {meta.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>

          <div className="mt-auto self-end">{cta}</div>
        </div>
      </div>
    );
  },
);
HeroCard.displayName = "HeroCard";

export { HeroCard };
