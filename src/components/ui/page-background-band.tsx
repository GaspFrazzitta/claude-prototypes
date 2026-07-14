import * as React from "react";

/**
 * PageBackgroundBand
 * ---------------------------------------------------------------------------
 * Not sourced from Figma — the decorative wave background from a provided
 * mockup, applied behind the top portion of a page (nav stays plain
 * white; this starts right below it, and whatever page content is
 * rendered inside fades back to the plain page background past
 * `height`). Originally written inline on PracticeToTake; extracted here
 * once TestResults and PrepMaterial needed the same treatment, so all
 * three stay in sync from one place instead of three copies.
 *
 * Usage: wrap the page's <main> (or equivalent) in this, and give that
 * child element `relative z-10` — without that, the child (being
 * non-positioned, in-flow content) paints *behind* this component's
 * absolutely-positioned decorative div per normal CSS stacking rules,
 * hiding everything under a solid background instead of the other way
 * around.
 * ---------------------------------------------------------------------------
 */

export interface PageBackgroundBandProps {
  height?: number;
  children: React.ReactNode;
}

function PageBackgroundBand({ height = 460, children }: PageBackgroundBandProps) {
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute inset-x-0 top-0"
        style={{
          height,
          backgroundImage: "url(/images/pearson-wave-bg.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

export { PageBackgroundBand };
