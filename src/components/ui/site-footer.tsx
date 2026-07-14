import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * SiteFooter
 * ---------------------------------------------------------------------------
 * Figma: "Footer" (node 4:6496).
 *
 * Confirmed: white background, a link-group column (heading + plain
 * links, Open Sans SemiBold/Regular 16/24), a divider, then a legal row
 * with underlined caption links (14/20) and a copyright note, all in
 * text-tertiary (#505759).
 * ---------------------------------------------------------------------------
 */

export interface FooterColumn {
  heading: string;
  links: { label: string; href?: string }[];
}

export interface SiteFooterProps extends React.HTMLAttributes<HTMLElement> {
  columns: FooterColumn[];
  legalLinks: { label: string; href?: string }[];
  copyright: string;
}

const SiteFooter = React.forwardRef<HTMLElement, SiteFooterProps>(
  ({ className, columns, legalLinks, copyright, ...props }, ref) => {
    return (
      <footer ref={ref} className={cn("w-full bg-fill-section-primary", className)} {...props}>
        <div className="flex flex-wrap gap-8 px-8 pb-4 pt-12">
          {columns.map((column) => (
            <div key={column.heading} className="flex min-w-[160px] flex-1 flex-col items-start gap-4">
              <p className="font-body text-b2 font-semibold text-text-primary">{column.heading}</p>
              <ul className="flex flex-col items-start">
                {column.links.map((link) => (
                  <li key={link.label} className="py-inset-sm">
                    <a href={link.href ?? "#"} className="font-body text-b2 text-text-secondary">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex w-full flex-col items-center justify-center border-t border-stroke-container-primary px-6 py-inset-container-md">
          <div className="flex w-full flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href ?? "#"}
                  className="font-caption text-c1 text-text-tertiary underline"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p className="font-caption text-c1 text-text-tertiary">{copyright}</p>
          </div>
        </div>
      </footer>
    );
  },
);
SiteFooter.displayName = "SiteFooter";

export { SiteFooter };
