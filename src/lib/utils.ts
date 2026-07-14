import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge class names, resolving Tailwind conflicts (last one wins).
 * Standard shadcn/ui helper — used by every component in this library.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
