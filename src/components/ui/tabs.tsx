import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

/**
 * Tabs
 * ---------------------------------------------------------------------------
 * Figma: two "tabs" instances were inspected, both built from the same
 * underlying tab-item component but styled per orientation:
 *
 *   - Horizontal (node 3:5459) — "All skills / Speaking / Listening / ..."
 *     Active: bottom border 4px brand, label Open Sans SemiBold, text-primary.
 *     Inactive: no border, label Open Sans Regular, text-secondary.
 *     Padding: 16px all sides (space/inset-padding/interactive/md).
 *
 *   - Vertical (node 3:3919) — "Practice test / Test results / Prep material"
 *     Active: left border 4px brand, same label treatment as above.
 *     Inactive: no border.
 *     Padding: 24px all sides (space/inset-padding/interactive/xl).
 *
 * Both are wired here as one Radix Tabs primitive: pass
 * `orientation="vertical"` to get the sidebar treatment.
 * ---------------------------------------------------------------------------
 */

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "flex items-start",
      "data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:gap-4",
      "data-[orientation=vertical]:flex-col data-[orientation=vertical]:w-full",
      className,
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "font-body text-b2 text-text-secondary whitespace-nowrap transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fill-interactive-button-primary-default focus-visible:ring-offset-2",
      "data-[state=active]:font-semibold data-[state=active]:text-text-primary",
      // Horizontal: bottom border, centered content, medium padding
      "data-[orientation=horizontal]:justify-center data-[orientation=horizontal]:p-inset-md",
      "data-[orientation=horizontal]:border-b-4 data-[orientation=horizontal]:border-transparent",
      "data-[orientation=horizontal]:data-[state=active]:border-stroke-interactive-brand-default",
      // Vertical: left border, full width, extra-large padding
      "data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start data-[orientation=vertical]:text-left data-[orientation=vertical]:p-inset-xl",
      "data-[orientation=vertical]:border-l-4 data-[orientation=vertical]:border-transparent",
      "data-[orientation=vertical]:data-[state=active]:border-stroke-interactive-brand-default",
      className,
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn("focus-visible:outline-none", className)}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
