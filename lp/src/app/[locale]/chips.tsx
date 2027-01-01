import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

/**
 * A picture of a chip on a YouTube channel, in YouTube's own measurements.
 * Five of them fit a 375px phone when smaller.
 */
export function Chip({
  children,
  menu = false,
  selected = false,
}: {
  children: ReactNode;
  menu?: boolean;
  selected?: boolean;
}): ReactNode {
  return (
    <span
      className={`inline-flex h-7 shrink-0 items-center gap-0.5 whitespace-nowrap rounded-md px-1.5 font-medium font-page text-[11px] sm:h-8 sm:rounded-lg sm:px-3 sm:text-sm ${
        selected ? "bg-[#0f0f0f] text-[#f1f1f1]" : "bg-[#f2f2f2] text-[#0f0f0f]"
      }`}
    >
      {children}
      {menu && (
        <ChevronDown aria-hidden="true" className="-mr-1 size-4 sm:size-5" strokeWidth={1.75} />
      )}
    </span>
  );
}
