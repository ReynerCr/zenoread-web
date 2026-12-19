import { memo, useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { ZenoLogoBase, type ZenoLogoBaseProps } from "./ZenoLogoBase";
import { cn } from "@/lib/utils";

export const HOURGLASS_FLIP_DURATION_MS = 1200;

interface BrandLogoProps extends ZenoLogoBaseProps {
  turns?: number;
}

export const BrandLogo = memo(function BrandLogo({
  turns = 0,
  withSolidSand = true,
  className,
  ...restProps
}: BrandLogoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const previous = useRef(turns);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const hourglass = ref.current?.querySelector<SVGGElement>(".hourglass");
    if (!hourglass) return;

    const from = previous.current * 180;
    const to = turns * 180;
    previous.current = turns;

    hourglass.style.transform = `rotate(${to}deg)`;

    if (from === to || reducedMotion) return;

    const animation = hourglass.animate(
      [
        { transform: `rotate(${from}deg) scale(1)`, offset: 0 },
        { transform: `rotate(${from}deg) scale(1.4)`, offset: 0.25 },
        { transform: `rotate(${to}deg) scale(1.4)`, offset: 0.75 },
        { transform: `rotate(${to}deg) scale(1)`, offset: 1 },
      ],
      { duration: HOURGLASS_FLIP_DURATION_MS, easing: "ease-in-out" },
    );

    return () => animation.cancel();
  }, [turns, reducedMotion]);

  return (
    <ZenoLogoBase
      withSolidSand={withSolidSand}
      className={cn(turns % 2 !== 0 && "hourglass-inverted", className)}
      aria-hidden="true"
      {...restProps}
      ref={ref}
    />
  );
});
