import * as React from "react";
import { StatusTag } from "@/components/ui/status-tag";
import { cn } from "@/lib/utils";

/**
 * SkillHistoryList
 * ---------------------------------------------------------------------------
 * Not sourced from Figma — built for the "Skills practice" tab: skill name
 * on the left, a category tag and a feedback tag right-aligned (category
 * first, then feedback). Three feedback levels map to <StatusTag> tones:
 * Good → success, Intermediate → warning, Need practice → error. The
 * category tag uses the neutral tone to stay visually distinct from the
 * feedback tag's semantic color.
 * ---------------------------------------------------------------------------
 */

export type SkillFeedbackLevel = "good" | "intermediate" | "need-practice";
export type SkillCategory = "speaking" | "listening" | "writing" | "reading";

const feedbackLabel: Record<SkillFeedbackLevel, string> = {
  good: "Good",
  intermediate: "Intermediate",
  "need-practice": "Need practice",
};

const feedbackTone: Record<SkillFeedbackLevel, "success" | "warning" | "error"> = {
  good: "success",
  intermediate: "warning",
  "need-practice": "error",
};

const categoryLabel: Record<SkillCategory, string> = {
  speaking: "Speaking",
  listening: "Listening",
  writing: "Writing",
  reading: "Reading",
};

export interface SkillHistoryItem {
  name: string;
  category: SkillCategory;
  feedback: SkillFeedbackLevel;
}

export interface SkillHistoryListProps extends React.HTMLAttributes<HTMLDivElement> {
  items: SkillHistoryItem[];
}

const SkillHistoryList = React.forwardRef<HTMLDivElement, SkillHistoryListProps>(
  ({ className, items, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "divide-y divide-stroke-container-primary overflow-hidden rounded-container-2xs border border-stroke-container-primary bg-fill-section-primary",
          className,
        )}
        {...props}
      >
        {items.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-inset-container-md px-inset-container-md py-inset-md"
          >
            <p className="font-body text-b2 text-text-primary">{item.name}</p>
            <div className="flex items-center gap-2">
              <StatusTag tone="neutral">{categoryLabel[item.category]}</StatusTag>
              <StatusTag tone={feedbackTone[item.feedback]}>{feedbackLabel[item.feedback]}</StatusTag>
            </div>
          </div>
        ))}
      </div>
    );
  },
);
SkillHistoryList.displayName = "SkillHistoryList";

export { SkillHistoryList };
