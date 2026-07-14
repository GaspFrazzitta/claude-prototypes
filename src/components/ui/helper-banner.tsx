import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { playChime, cancelPendingChime } from "@/lib/play-chime";

/**
 * HelperBanner
 * ---------------------------------------------------------------------------
 * Not sourced from Figma — built from a provided mockup: a floating tip
 * banner in the bottom-right corner with a pulsing brand icon, a message,
 * and a dismiss control. Generic/reusable — PracticeToTake supplies the
 * specific "you've improved" message and the navigate-to-results
 * behavior; this component just owns the shell, motion, and sound.
 *
 * Behavior:
 *   - Floating variant (default): appears 2s after mount (long enough
 *     that it reads as "the app noticed something," not an instant
 *     popup) with a slide-up/scale-in entrance, and plays a short
 *     synthesized chime (see lib/play-chime.ts) right as it appears.
 *   - Inline variant: sits in normal page flow wherever the caller
 *     places it (e.g. below a chart), rather than floating fixed to the
 *     viewport corner. No shadow — uses the same box border every other
 *     card uses instead. Shows immediately, no delay/chime/entrance
 *     animation — it's part of the page's content, not a notification
 *     interrupting it, so there's nothing to "announce."
 *   - Dismissing just hides this mounted instance — nothing is persisted
 *     (no localStorage flag), so navigating away and back remounts the
 *     component and it appears again. That's what "reappears every time
 *     the user lands back on the page" means in practice: it's not
 *     special reappearance logic, it's the *absence* of any
 *     dismiss-forever logic.
 *   - Clicking the banner itself (not the dismiss button) fires
 *     `onAction` — callers typically navigate somewhere from this.
 *
 * Colors on the floating variant are exact values from the request,
 * not tokens: shadow `#AAA5EE`, background `#EFEEF7`. The inline variant
 * keeps the same `#EFEEF7` background (still reads as a highlighted
 * tip) but swaps the shadow for `border-stroke-container-primary` and
 * `rounded-container-2xs` — the same border *and* corner radius its
 * sibling boxes on the page use (the chart card and the history table),
 * rather than the floating variant's own `rounded-container-sm`.
 *
 * Sound is fully scoped to the floating variant: the inline variant
 * never calls playChime at all. One subtlety worth knowing — if the
 * floating banner's chime gets queued (blocked by the browser until a
 * gesture happens, see lib/play-chime.ts) and then the person navigates
 * away before ever clicking anything, that queued chime is now
 * cancelled on unmount instead of being left to fire later on whatever
 * page they land on next — without that, a click on an inline banner
 * elsewhere could trigger a chime that actually came from a different
 * page's floating banner.
 *
 * The default message text on PracticeToTake has an explicit line
 * break matching the two-line split in the provided mockup, rather than
 * leaving it to wrap naturally — natural wrapping is sensitive to exact
 * banner width and would drift to 3 lines at this font size/icon size
 * unless the banner is kept wide enough, which is why it's ~600px
 * instead of ~420px.
 * ---------------------------------------------------------------------------
 */

export interface HelperBannerProps {
  icon?: React.ReactNode;
  children: React.ReactNode;
  onAction?: () => void;
  onDismiss?: () => void;
  /** Delay before the banner appears and chimes, in ms. Ignored for the inline variant, which shows immediately. */
  appearDelay?: number;
  /** "floating" (default): fixed bottom-right notification with shadow, delay, and chime. "inline": sits in normal page flow, bordered instead of shadowed, shows immediately with no sound. */
  variant?: "floating" | "inline";
  className?: string;
}

function PulsingMark({ size = "size-24" }: { size?: string }) {
  return (
    <div className={cn("relative shrink-0", size)}>
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 181 181"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="90.5"
          cy="90.5"
          r="90.5"
          fill="#C1BFFF"
          fillOpacity="0.1"
          className="origin-center animate-helper-pulse"
          style={{ transformBox: "fill-box", animationDelay: "0ms" }}
        />
        <circle
          cx="90.5"
          cy="90.5"
          r="73.5793"
          fill="#C1BFFF"
          fillOpacity="0.2"
          className="origin-center animate-helper-pulse"
          style={{ transformBox: "fill-box", animationDelay: "300ms" }}
        />
        <circle
          cx="90.5"
          cy="90.5"
          r="53.5822"
          fill="#DAD8FF"
          className="origin-center animate-helper-pulse"
          style={{ transformBox: "fill-box", animationDelay: "600ms" }}
        />
      </svg>
      <img
        src="/images/pearson-mark-badge.svg"
        alt=""
        className="absolute inset-0 size-full"
        aria-hidden="true"
      />
    </div>
  );
}

function HelperBanner({
  icon,
  children,
  onAction,
  onDismiss,
  appearDelay = 2000,
  variant = "floating",
  className,
}: HelperBannerProps) {
  const isInline = variant === "inline";
  const [isMounted, setIsMounted] = React.useState(isInline);
  const [isDismissed, setIsDismissed] = React.useState(false);

  React.useEffect(() => {
    if (isInline) return; // inline variant shows immediately, no delay/chime
    const timer = setTimeout(() => {
      setIsMounted(true);
      playChime();
    }, appearDelay);
    return () => {
      clearTimeout(timer);
      // If this unmounts (navigated away) before a queued chime got to
      // play, drop the queue too — otherwise it can fire later on
      // whatever page the person happens to click on next.
      cancelPendingChime();
    };
  }, [appearDelay, isInline]);

  if (isDismissed || !isMounted) return null;

  return (
    <div
      role="status"
      onClick={onAction}
      className={cn(
        "flex cursor-pointer items-center gap-4 p-4 pr-10",
        isInline
          ? "relative w-full rounded-container-2xs border border-stroke-container-primary"
          : "fixed bottom-6 right-6 z-50 w-[min(600px,calc(100vw-3rem))] rounded-container-sm animate-banner-in",
        className,
      )}
      style={{
        backgroundColor: "#EFEEF7",
        ...(isInline ? {} : { boxShadow: "0 12px 32px -4px #AAA5EE, 0 4px 12px -2px #AAA5EE" }),
      }}
    >
      {icon ?? <PulsingMark size={isInline ? "size-16" : "size-24"} />}

      <p className="font-body text-b2 text-text-primary">{children}</p>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsDismissed(true);
          onDismiss?.();
        }}
        aria-label="Dismiss"
        className="absolute right-3 top-3 flex size-6 items-center justify-center rounded-full text-text-tertiary transition-colors hover:bg-black/5 hover:text-text-primary"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}

export { HelperBanner };
