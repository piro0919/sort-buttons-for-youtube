import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

const SIZES = {
  /** YouTube's own measurements. Five of them fit a 375px phone when smaller. */
  page: "h-7 rounded-md px-1.5 text-[11px] sm:h-8 sm:rounded-lg sm:px-3 sm:text-sm",
  large:
    "h-7 rounded-md px-1.5 text-[11px] sm:h-10 sm:rounded-[10px] sm:px-3.5 sm:text-base lg:h-9 lg:px-3 lg:text-sm xl:h-10 xl:px-3.5 xl:text-base",
};

/** A chip that looks like the ones on a YouTube channel. */
export function Chip({
  children,
  expanded,
  menu = false,
  onClick,
  selected = false,
  size = "page",
}: {
  children: ReactNode;
  expanded?: boolean;
  menu?: boolean;
  /** Without a handler the chip is only a picture of one. */
  onClick?: () => void;
  selected?: boolean;
  size?: keyof typeof SIZES;
}): ReactNode {
  const look = `inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap font-medium font-page ${SIZES[size]} ${
    selected ? "bg-[#0f0f0f] text-[#f1f1f1]" : "bg-[#f2f2f2] text-[#0f0f0f]"
  }`;
  const content = (
    <>
      {children}
      {menu && (
        <ChevronDown aria-hidden="true" className="-mr-1 size-4 sm:size-5" strokeWidth={1.75} />
      )}
    </>
  );

  if (!onClick) return <span className={look}>{content}</span>;

  return (
    <button
      aria-expanded={menu ? expanded : undefined}
      aria-pressed={menu ? undefined : selected}
      className={`${look} cursor-pointer transition-colors ${selected ? "" : "hover:bg-[#e5e5e5]"}`}
      onClick={onClick}
      type="button"
    >
      {content}
    </button>
  );
}
