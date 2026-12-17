import type { CSSProperties, HTMLAttributes } from "react";
import { useOptionalTheme } from "../../app/providers";
import { cn } from "../../lib/cn";
import SpotlightCard from "../reactbits/SpotlightCard/SpotlightCard";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  padded?: boolean;
};

export function Card({
  className,
  padded = true,
  style,
  ...props
}: CardProps) {
  const themeContext = useOptionalTheme();
  const theme = themeContext?.theme ?? "light";
  const hasZeroPadding = !padded || /\bp-0\b/.test(className ?? "");

  return (
    <SpotlightCard
      theme={theme}
      spotlightColor={theme === "dark" ? "#ff9a5d" : "#b84b12"}
      intensity={theme === "dark" ? 0.13 : 0.07}
      borderGlow={theme === "dark" ? 0.55 : 0.45}
      spotlightSize={280}
      softness={0.78}
      proximity={84}
      flare={false}
      className={cn(
        "min-w-0 w-full rounded-[var(--radius-card)]",
        hasZeroPadding ? "p-0" : "p-5 sm:p-6",
        className,
      )}
      style={
        {
          "--spotlight-card-surface": "var(--surface)",
          "--spotlight-card-border": "var(--line)",
          "--spotlight-card-shadow": "var(--shadow-card)",
          ...style,
        } as CSSProperties
      }
      {...props}
    />
  );
}
