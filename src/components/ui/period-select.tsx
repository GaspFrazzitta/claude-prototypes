import * as React from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * PeriodSelect
 * ---------------------------------------------------------------------------
 * Not sourced from Figma — the pill dropdown ("Week ▾") from the provided
 * "Class attendance" chart mockup, rebuilt with this library's tokens
 * (Plus Jakarta Sans, brand purple accent) instead of the mockup's own
 * indigo palette. Built on Radix DropdownMenu for accessible keyboard
 * nav — same primitive family as the rest of this library.
 * ---------------------------------------------------------------------------
 */

export type Period = "weekly" | "monthly" | "overall";

const periodLabel: Record<Period, string> = {
  weekly: "Week",
  monthly: "Month",
  overall: "Overall",
};

export interface PeriodSelectProps {
  value: Period;
  onValueChange: (value: Period) => void;
  className?: string;
}

function PeriodSelect({ value, onValueChange, className }: PeriodSelectProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-interactive-circular border border-stroke-container-primary bg-fill-section-primary px-4 py-2 font-body text-b2 font-semibold text-text-primary shadow-sm transition-colors hover:bg-fill-container-secondary",
            className,
          )}
        >
          {periodLabel[value]}
          <ChevronDown className="size-4" aria-hidden="true" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={6}
          className="z-50 min-w-[140px] overflow-hidden rounded-container-2xs border border-stroke-container-primary bg-fill-section-primary p-1 shadow-lg"
        >
          {(Object.keys(periodLabel) as Period[]).map((key) => (
            <DropdownMenu.Item
              key={key}
              onSelect={() => onValueChange(key)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-2 rounded-interactive-xs px-3 py-2 font-body text-b2 text-text-primary outline-none transition-colors",
                "hover:bg-fill-container-secondary focus:bg-fill-container-secondary",
              )}
            >
              {periodLabel[key]}
              {value === key ? <Check className="size-4 text-text-brand" aria-hidden="true" /> : null}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

export { PeriodSelect, periodLabel };
