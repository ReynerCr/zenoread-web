import { cn } from "@/lib/utils";
import { LogoSourceProps, LogoSource } from "./LogoSource";
import type { RefObject } from "react";

export interface ZenoLogoBaseProps extends LogoSourceProps {
  withBackground?: boolean;
  bgColor?: string;
  ref?: RefObject<HTMLDivElement | null> | null;
}

export const ZenoLogoBase = ({
  withBackground = true,
  theme = "light",
  className = "",
  bgColor = theme === "light" ? "#FFFFFF" : "#151C2C",
  ref = null,
  ...restProps
}: ZenoLogoBaseProps) => {
  const content = <LogoSource theme={theme} {...restProps} />;

  if (!withBackground) {
    return (
      <div className={cn("brand-symbol transition-colors", className)} ref={ref}>
        {content}
      </div>
    );
  }

  return (
    <div
      className={cn("brand-symbol-tile transition-colors rounded-[16.14%]", className)}
      style={{ backgroundColor: bgColor }}
      ref={ref}
    >
      {content}
    </div>
  );
};
