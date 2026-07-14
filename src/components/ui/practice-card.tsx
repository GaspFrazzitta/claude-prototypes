import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * PracticeCard
 * ---------------------------------------------------------------------------
 * Figma: "Card" (node 3:5461, "Repeat the sentence" instance), repeated
 * ~11 times in the practice grid with different illustrations/labels.
 *
 * Confirmed:
 *   - White surface, 1px border (#c6c8c8), radius 12px, bottom padding 8px
 *   - Image region: 150px tall, teal bg (#dcf9f9), rounded top corners,
 *     120px illustration centered
 *   - Title: Open Sans SemiBold 16/24 (body/B2/strong), text-secondary,
 *     16px/8px inset
 *   - Meta row: Open Sans Regular 12/16 (caption/C2), text-tertiary,
 *     format "{duration} | Feedback: {feedbackValue}" where the feedback
 *     value renders SemiBold.
 *
 * The illustrations themselves are bespoke multi-layer character art per
 * skill (e.g. "Illustrations/Repeat the sentence") — rather than hand-copy
 * every SVG group, this component takes `illustration` as a slot so any
 * image/SVG/icon can be dropped in per use case.
 *
 * `badge` is an [INFERRED] optional slot (not present on this particular
 * card, but the same "status-tag" component appears layered on other
 * illustration frames in the file) for cases that need a corner tag.
 *
 * Hover state (added on request, not from Figma): the card scales up
 * slightly with a soft outer shadow and a faint inner glow in a light
 * purple (#C4B5FD, ~violet-300 — a lighter cousin of the brand purple
 * #512eab, not an exact tint of it) and, if `hoverText` is given, a
 * #0D004DCC (80%-opacity navy) layer covers the card with that text in
 * white, caption/C1/strong.
 * ---------------------------------------------------------------------------
 */

export interface PracticeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Illustration/icon rendered in the 150px teal header area. */
  illustration: React.ReactNode;
  /** Card title, e.g. "Repeat the sentence". */
  title: string;
  /** Duration label, e.g. "2 min". */
  duration: string;
  /** Feedback status value, e.g. "Need practice". Omit to hide the row entirely. */
  feedbackValue?: string;
  /** Label preceding the feedback value. Defaults to "Feedback". */
  feedbackLabel?: string;
  /** Optional corner badge over the illustration, e.g. <StatusTag>. [INFERRED slot] */
  badge?: React.ReactNode;
  /** Text shown in the navy hover overlay, e.g. "Repeat each sentence that you hear." Omit to disable the hover overlay entirely. */
  hoverText?: string;
}

const PracticeCard = React.forwardRef<HTMLDivElement, PracticeCardProps>(
  (
    {
      className,
      illustration,
      title,
      duration,
      feedbackValue,
      feedbackLabel = "Feedback",
      badge,
      hoverText,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "group relative flex w-full cursor-pointer flex-col items-start justify-center overflow-hidden rounded-container-xs border border-stroke-container-primary bg-fill-section-primary pb-inset-xs",
          "transition-transform duration-300 ease-out hover:scale-[1.03]",
          "hover:shadow-[0_12px_28px_-8px_rgba(16,17,18,0.18),inset_0_0_28px_2px_rgba(196,181,253,0.45)]",
          className,
        )}
        {...props}
      >
        {hoverText ? (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#0D004DCC] p-6 text-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <p className="font-caption text-c1 font-semibold text-white">{hoverText}</p>
          </div>
        ) : null}

        <div className="flex w-full flex-col items-center justify-center gap-1">
          <div className="relative flex h-[150px] w-full shrink-0 items-center justify-center rounded-t-container-xs bg-fill-illustration-bg">
            {illustration}
            {badge ? (
              <div className="absolute right-2 top-2">{badge}</div>
            ) : null}
          </div>

          <div className="flex w-full flex-col items-start justify-center gap-2 px-inset-container-xs py-inset-container-2xs">
            <p className="w-full font-body text-b2 font-semibold text-text-secondary">
              {title}
            </p>

            {feedbackValue ? (
              <div className="flex w-full items-start gap-2 whitespace-nowrap font-caption text-c2 text-text-tertiary">
                <p>{duration}</p>
                <p aria-hidden="true">|</p>
                <p>
                  {feedbackLabel}: <span className="font-semibold">{feedbackValue}</span>
                </p>
              </div>
            ) : (
              <p className="font-caption text-c2 text-text-tertiary">{duration}</p>
            )}
          </div>
        </div>
      </div>
    );
  },
);
PracticeCard.displayName = "PracticeCard";

export { PracticeCard };
