import type { CSSProperties, ReactNode } from "react";
import { CustomScrollbar } from "@/components/CustomScrollbar";

export type ScrollAreaProps = {
  children: ReactNode;
  className?: string;
  /** Accessible name announced when the scroll region receives focus. */
  label?: string;
  maxHeight?: number | string;
  orientation?: "vertical" | "horizontal" | "both";
  style?: CSSProperties;
  autoHide?: boolean;
  /** Reveals the scrollbar only while the pointer is over the area. */
  showOnHover?: boolean;
  thickness?: number;
};

export function ScrollArea({
  autoHide = false,
  children,
  className,
  label,
  maxHeight = 240,
  orientation = "vertical",
  showOnHover = false,
  style,
  thickness,
}: ScrollAreaProps) {
  return (
    <CustomScrollbar
      autoHide={autoHide}
      className={className}
      label={label}
      maxHeight={maxHeight}
      orientation={orientation}
      showOnHover={showOnHover}
      style={style}
      thickness={thickness}
    >
      {children}
    </CustomScrollbar>
  );
}
