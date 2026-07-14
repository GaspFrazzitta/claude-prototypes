import * as React from "react";
import { ChevronDown, UserCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * NavBar
 * ---------------------------------------------------------------------------
 * Figma: "Main navigation [Logged in]" (node 3:2580).
 *
 * Confirmed: white bar, 48px horizontal / 24px vertical padding, Pearson
 * logo, nav links (Open Sans SemiBold 18/24 — the "Results" link was
 * hidden/opacity:0 in the source frame, so it's omitted here by default),
 * active link in brand color, and a "My account" control (user icon +
 * label + chevron). The language selector and cart in the source frame
 * were both opacity:0 (unused on this screen) and are intentionally left
 * out — pass them via `endSlot` if a future screen needs them.
 *
 * Logo renders at a fixed 137x48px (`.pearson-logo` in src/index.css) —
 * it's an inline SVG, so it's already crisp at any pixel density.
 * ---------------------------------------------------------------------------
 */

export interface NavLink {
  label: string;
  href?: string;
  active?: boolean;
}

export interface NavBarProps extends React.HTMLAttributes<HTMLElement> {
  links: NavLink[];
  accountLabel?: string;
  /** Optional extra content on the right, before the account control. */
  endSlot?: React.ReactNode;
  logo?: React.ReactNode;
}

const PearsonLogo = () => (
  <svg
    width={137}
    height={48}
    viewBox="0 0 137 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pearson-logo"
    role="img"
    aria-label="Pearson"
  >
    <g clipPath="url(#nav-bar-pearson-logo-clip)">
      <path d="M6.70264 14.1112V14.115C6.70264 14.115 7.1713 17.6864 7.1713 23.7825C7.1713 29.8786 6.70264 33.4538 6.70264 33.4494V33.4532C9.09794 30.9222 10.5673 27.5231 10.5673 23.7831V23.7812C10.5673 20.0412 9.09794 16.6422 6.70264 14.1112Z" fill="#0D004D" />
      <path d="M6.78702 20.5135C6.28475 18.6233 5.34426 16.8423 4.04164 15.2242C2.92421 13.9754 1.5677 12.8851 0.0304408 12C1.5214 14.346 2.52468 18.7338 2.52468 23.7598C2.52468 28.7858 1.52331 33.1634 0.03488 35.512C0.0234647 35.5385 0.0114153 35.565 0 35.5915C0.857415 35.1004 1.65902 34.5454 2.39404 33.9343C4.9314 31.5302 6.60057 28.645 7.06923 25.5067C7.13645 24.9473 7.17133 24.3779 7.17133 23.8002C7.17133 22.6682 7.03816 21.5684 6.78702 20.5128V20.5135Z" fill="#0D004D" />
      <path d="M95.5444 19.2012C90.7735 19.2012 86.9722 22.9216 86.9722 27.6036C86.9722 32.2855 90.7614 35.9908 95.5324 35.9908C100.303 35.9908 104.093 32.2817 104.093 27.6004C104.093 22.9191 100.315 19.2018 95.5438 19.2018L95.5444 19.2012ZM95.533 32.2186C92.7914 32.2186 91.1007 30.0967 91.1007 27.6036C91.1007 25.1104 92.7921 22.9854 95.533 22.9854C98.2739 22.9854 99.9653 25.1073 99.9653 27.6004C99.9653 30.0935 98.2739 32.2186 95.533 32.2186Z" fill="#0D004D" />
      <path d="M35.54 19.2031C30.8084 19.2031 27.3876 23.0063 27.387 27.6276C27.387 32.1492 30.6606 36.0009 35.4138 36.0009C38.8435 36.0009 41.9655 33.9535 43.1451 30.7647H38.9824C38.3374 31.6182 37.0741 32.343 35.4398 32.343C32.8352 32.343 31.6512 30.4919 31.5142 29.0784H43.4191C43.4889 28.6232 43.5269 27.8675 43.5269 27.3422C43.5269 22.4475 39.9095 19.2031 35.54 19.2031ZM31.5237 25.9931C31.5237 24.2412 33.2589 22.8219 35.3986 22.8219C37.5383 22.8219 39.2747 24.2418 39.2747 25.9931H31.5231H31.5237Z" fill="#0D004D" />
      <path d="M112.322 19.2031C108.304 19.2031 105.056 22.4343 105.056 26.4357V35.5912H109.13L109.132 26.4413C109.132 24.3737 110.607 23.0561 112.316 23.0561C114.024 23.0561 115.491 24.3838 115.489 26.4521L115.48 35.5912H119.589V26.4382C119.59 22.4368 116.341 19.2031 112.322 19.2031Z" fill="#0D004D" />
      <path d="M73.8826 19.7139C73.433 19.5043 72.457 19.2031 71.3427 19.2031C68.1306 19.2031 66.8819 21.6641 66.7436 21.9368V19.6122H62.8865L62.8757 35.5893L66.9472 35.5912V25.137C67.0588 24.9211 68.2016 22.9804 70.5677 22.9804C71.4524 22.9804 72.2578 23.2519 72.462 23.351L73.8832 19.7133L73.8826 19.7139Z" fill="#0D004D" />
      <path d="M52.9211 19.2012C48.1844 19.2012 44.333 22.8806 44.333 27.6736C44.333 32.1618 47.71 36.0091 52.2742 35.9996C54.5719 35.9952 56.3844 35.0147 57.3268 33.5936V35.5911H61.4515L61.4483 27.3927C61.4464 22.7733 57.5893 19.2012 52.9217 19.2012H52.9211ZM52.8932 32.2722C50.1516 32.2722 48.4603 30.1188 48.4603 27.6257C48.4603 25.1325 50.1523 22.9791 52.8932 22.9791C55.6341 22.9791 57.3261 25.1325 57.3261 27.6257C57.3261 30.1188 55.6341 32.2722 52.8932 32.2722Z" fill="#0D004D" />
      <path d="M81.2298 26.0521C78.5231 25.4789 77.4405 25.2428 77.4405 24.3267C77.4405 23.2901 78.8281 22.7503 80.2924 22.7503C82.5159 22.7503 84.1597 23.9934 84.3423 24.1316L86.3717 21.1669C85.3329 20.4737 83.3574 19.2022 80.2556 19.2022C75.9495 19.2022 73.4458 21.6429 73.4458 24.3646C73.4458 27.2296 76.2191 28.5831 79.4014 29.2505C81.836 29.7612 82.5818 29.9575 82.5818 30.813C82.5818 31.9797 81.1942 32.4507 79.7819 32.4507C77.6035 32.4507 75.7961 31.3301 74.6989 30.1615L72.4324 33.0915C73.3779 33.9867 75.8259 35.9987 79.7128 35.9987C83.5997 35.9987 86.6774 33.7979 86.6774 31.0693C86.6774 27.7687 84.4102 26.7245 81.2298 26.0509V26.0521Z" fill="#0D004D" />
      <path d="M20.6088 12H12.5699L12.5674 35.5915H16.6128L16.616 27.0913H20.6088C25.3119 27.0913 28.4581 23.8583 28.4581 19.5457C28.4581 15.233 25.3119 12 20.6088 12ZM20.1008 23.2509H16.616V15.8397H20.1008C22.8754 15.8397 24.3308 17.3221 24.3308 19.545C24.3308 21.7679 22.8754 23.2503 20.1008 23.2503V23.2509Z" fill="#0D004D" />
    </g>
    <defs>
      <clipPath id="nav-bar-pearson-logo-clip">
        <rect width="120" height="24" fill="white" transform="translate(0 12)" />
      </clipPath>
    </defs>
  </svg>
);

const NavBar = React.forwardRef<HTMLElement, NavBarProps>(
  ({ className, links, accountLabel = "My account", endSlot, logo, ...props }, ref) => {
    return (
      <header
        ref={ref}
        className={cn(
          "flex w-full items-end justify-between border-b border-stroke-container-light bg-fill-section-primary px-12 py-inset-container-sm",
          className,
        )}
        {...props}
      >
        <div className="flex items-center gap-16">
          {logo ?? <PearsonLogo />}
          <nav className="flex items-start gap-12">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href ?? "#"}
                className={cn(
                  "font-body text-[18px] font-semibold leading-6",
                  link.active ? "text-text-brand" : "text-text-primary",
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          {endSlot}
          <button
            type="button"
            className="flex items-center gap-2 rounded-interactive-circular py-inset-sm pl-inset-md pr-inset-sm text-[18px] font-semibold text-text-primary hover:bg-fill-container-secondary"
          >
            <UserCircle2 className="size-6" aria-hidden="true" />
            <span className="font-body">{accountLabel}</span>
            <ChevronDown className="size-6" aria-hidden="true" />
          </button>
        </div>
      </header>
    );
  },
);
NavBar.displayName = "NavBar";

export { NavBar };
