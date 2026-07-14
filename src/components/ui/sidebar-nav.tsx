import * as React from "react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

/**
 * SidebarNav
 * ---------------------------------------------------------------------------
 * The floating left sidebar ("Practice test" / "Test results" / "Prep
 * material") is navigation between separate pages/routes, not tab panels
 * within one page — so unlike the first pass, this is no longer built on
 * <Tabs> (Radix Tabs manages same-page panel switching; it has no concept
 * of a URL, so clicking "Test results" from the practice screen couldn't
 * actually take you anywhere). This uses react-router's <NavLink> instead,
 * with the exact same visual treatment as the original vertical-tabs
 * design (left border 4px brand color when active, same padding/type).
 *
 * Items without a `to` render as an inert, muted row instead of a link
 * (used for "Prep material", which has no page yet).
 *
 * `overflow-hidden` on the outer <aside> is required, not decorative —
 * without it, the first/last item's full-width hover/active background
 * paints a flat rectangle right over the container's rounded top/bottom
 * corners.
 *
 * Motion (added by request, not from Figma/mockup):
 *   - Hovering the whole sidebar: a soft shadow bloom — just enough to
 *     feel tactile, no lift/transform (kept clear of the scroll-settle
 *     effect below, which owns `transform`).
 *   - Hovering a link: the existing background fade now pairs with a
 *     gentle 2px rightward slide, giving hover a bit of life without
 *     being showy.
 *   - Scroll-stop "settle": since the sidebar is `sticky`, it can feel
 *     static/mechanical once it catches up during a scroll. Rather than
 *     a bounce (a keyframe pulse that overshoots and springs back), this
 *     tracks scroll direction and, ~150ms after the last scroll event,
 *     nudges the sidebar a few px further in the direction it was just
 *     travelling, then eases it back to rest over ~900ms with a smooth
 *     decelerating curve — one continuous glide to a stop, not an
 *     oscillation. Done via direct style manipulation (not a CSS
 *     keyframe) because the nudge direction depends on live scroll
 *     direction, which a fixed keyframe can't express.
 * ---------------------------------------------------------------------------
 */

export interface SidebarNavItem {
  label: string;
  /** Route path, e.g. "/results". Omit to render a disabled placeholder row. */
  to?: string;
}

export interface SidebarNavProps extends React.HTMLAttributes<HTMLElement> {
  items: SidebarNavItem[];
}

/** Smooth decelerating curve — a settle should feel like it's running out of momentum, not springing. */
const SETTLE_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

const SidebarNav = React.forwardRef<HTMLElement, SidebarNavProps>(
  ({ className, items, ...props }, forwardedRef) => {
    const asideRef = React.useRef<HTMLElement | null>(null);
    React.useImperativeHandle(forwardedRef, () => asideRef.current as HTMLElement);

    React.useEffect(() => {
      let lastScrollY = window.scrollY;
      let scrollStopTimer: ReturnType<typeof setTimeout>;

      function settle(direction: 1 | -1) {
        const el = asideRef.current;
        if (!el) return;
        // Snap to a small offset in the direction of travel with no
        // transition, then transition smoothly back to rest — this is
        // what makes it read as "coasting to a stop" rather than a
        // spring/bounce (there's no overshoot-past-rest-and-return).
        el.style.transition = "none";
        el.style.transform = `translateY(${direction * 4}px)`;
        // Force a reflow so the browser commits the untransitioned
        // position above before the transition below is applied.
        void el.offsetHeight;
        el.style.transition = `transform 900ms ${SETTLE_EASE}`;
        el.style.transform = "translateY(0)";
      }

      function handleScroll() {
        const currentScrollY = window.scrollY;
        const direction: 1 | -1 = currentScrollY > lastScrollY ? 1 : -1;
        lastScrollY = currentScrollY;

        clearTimeout(scrollStopTimer);
        scrollStopTimer = setTimeout(() => settle(direction), 150);
      }

      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", handleScroll);
        clearTimeout(scrollStopTimer);
      };
    }, []);

    return (
      <aside
        ref={asideRef}
        className={cn(
          "w-full shrink-0 self-start overflow-hidden rounded-container-xs border border-stroke-container-primary bg-fill-section-primary transition-shadow duration-300 ease-out lg:sticky lg:top-8 lg:w-[232px]",
          "hover:shadow-md",
          className,
        )}
        {...props}
      >
        <nav className="flex w-full flex-col items-start">
          {items.map((item) =>
            item.to ? (
              <NavLink
                key={item.label}
                to={item.to}
                end
                className={({ isActive }) =>
                  cn(
                    "w-full border-l-4 border-transparent p-inset-xl text-left font-body text-b2 text-text-secondary transition-all duration-200 ease-out",
                    "hover:translate-x-0.5 hover:bg-fill-container-secondary",
                    isActive && "border-stroke-interactive-brand-default font-semibold text-text-primary",
                  )
                }
              >
                {item.label}
              </NavLink>
            ) : (
              <span
                key={item.label}
                aria-disabled="true"
                className="w-full cursor-not-allowed border-l-4 border-transparent p-inset-xl text-left font-body text-b2 text-text-disabled"
              >
                {item.label}
              </span>
            ),
          )}
        </nav>
      </aside>
    );
  },
);
SidebarNav.displayName = "SidebarNav";

export { SidebarNav };
