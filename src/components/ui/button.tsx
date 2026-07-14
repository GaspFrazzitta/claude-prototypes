import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Button
 * ---------------------------------------------------------------------------
 * Figma: "button-default" component set (node 3:3826 instance inspected).
 *
 * Confirmed from Figma (type=primary, size=md, icon=none, state=default):
 *   - pill shape (radius: 80px)
 *   - fill was #a80087 in Figma; overridden to #512eab per request
 *     (see src/styles/tokens.css), white label
 *   - padding: 20px horizontal / 12px vertical
 *   - label: Open Sans SemiBold 16/24 (body/B2/strong)
 *
 * Figma also exposes these variant axes on the component set which we
 * carry through in the prop API, with reasonable values filled in for
 * combinations we weren't able to inspect directly (marked below):
 *   - variant: primary [confirmed] | secondary [confirmed, node 3:4201] | tertiary [inferred]
 *     (Figma calls this axis "type" — renamed to "variant" here because
 *     ButtonProps extends React.ButtonHTMLAttributes, which already has
 *     its own native `type` attribute ("button"/"submit"/"reset"); reusing
 *     that name created a real conflict TypeScript couldn't resolve —
 *     every `<Button type="secondary">` call was silently being type-checked
 *     against the native HTML attribute instead of this variant.)
 *   - size: md [confirmed] | sm | lg [inferred]
 *   - icon: none [confirmed] | leading | trailing (maps to the Figma
 *     "set-main-icon" / "set-secondary-icon" instance-swap slots)
 *   - disabled: no [confirmed] | yes [inferred — 40% opacity + no pointer events]
 * ---------------------------------------------------------------------------
 */

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "rounded-interactive-circular font-body font-semibold text-b2",
    "transition-colors duration-150",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "focus-visible:ring-fill-interactive-button-primary-default",
    "disabled:pointer-events-none disabled:opacity-40",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-fill-interactive-button-primary-default text-text-primary-inverse hover:bg-fill-interactive-button-primary-hover active:bg-fill-interactive-button-primary-active",
        // [CONFIRMED] node 3:4201 ("Browse questions") — white fill, 1px #c6c8c8 border, text-primary label
        secondary:
          "bg-fill-interactive-button-secondary-default text-text-primary border border-stroke-interactive-secondary-default hover:bg-fill-container-secondary",
        // [INFERRED] no fill/border, brand-colored label — no confirmed Figma instance yet
        tertiary: "bg-transparent text-text-brand hover:bg-fill-illustration-bg/40",
      },
      size: {
        // [INFERRED] scaled down from confirmed md
        sm: "px-inset-md py-inset-2xs text-c1",
        // [CONFIRMED] px-20 py-12, text b2/16
        md: "px-inset-lg py-inset-sm text-b2",
        // [INFERRED] scaled up from confirmed md
        lg: "px-inset-xl py-inset-md text-b1",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render the child element instead of a <button> (Radix Slot / asChild pattern). */
  asChild?: boolean;
  /** Icon rendered before the label. Pass a lucide-react icon element, e.g. <Play />. */
  leadingIcon?: React.ReactNode;
  /** Icon rendered after the label. */
  trailingIcon?: React.ReactNode;
  /** Shows a spinner in place of the leading icon and disables the button. */
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      leadingIcon,
      trailingIcon,
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          leadingIcon
        )}
        {children}
        {!isLoading && trailingIcon}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
