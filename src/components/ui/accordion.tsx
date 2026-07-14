import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Accordion
 * ---------------------------------------------------------------------------
 * Figma: "Result accordion - PEXT" header (node 3:5445, "Table header +
 * chevron"), used e.g. for the "Practice any skill" section.
 *
 * Confirmed:
 *   - White header, 32px padding, rounded top corners (8px)
 *   - Left: 48px icon-square + title (Open Sans SemiBold 20/28, heading/H6)
 *   - Right: 24px caret icon (caret-up when expanded — this file's
 *     collapsed state used a different row ("Frame 71490") with a
 *     caret-right and summary stats, which is specific to test-result
 *     screens rather than a generic accordion, so it isn't included here)
 *
 * Built on Radix Accordion for full keyboard/ARIA support; only the
 * visual chrome of the trigger row is opinionated, `children` of
 * AccordionContent is fully generic.
 * ---------------------------------------------------------------------------
 */

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "overflow-hidden rounded-container-2xs border border-stroke-container-primary bg-fill-section-primary",
      className,
    )}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

export interface AccordionTriggerProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> {
  /** Rendered on the left, before the title — typically an <IconSquare>. */
  icon?: React.ReactNode;
}

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(({ className, children, icon, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex w-full items-center justify-between gap-inset-container-xs bg-fill-section-primary p-inset-container-md text-left transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fill-interactive-button-primary-default focus-visible:ring-offset-2",
        "[&[data-state=open]>svg]:rotate-0 [&[data-state=closed]>svg]:rotate-180",
        className,
      )}
      {...props}
    >
      <span className="flex items-center gap-inset-container-xs">
        {icon}
        <span className="font-heading text-h6 font-semibold text-text-primary">
          {children}
        </span>
      </span>
      <ChevronUp className="size-6 shrink-0 text-text-primary transition-transform duration-200" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("p-inset-container-xs", className)}>{children}</div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
