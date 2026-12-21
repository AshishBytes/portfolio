import type { ReactNode } from "react";
import { useScrollRestoration } from "../../hooks/useScrollRestoration";
import ClickSpark from "../reactbits/ClickSpark/ClickSpark";
import Noise from "../reactbits/Noise/Noise";
import { Footer } from "./Footer";
import { ResponsiveNavigation } from "../navigation/ResponsiveNavigation";
import { SeoSync } from "./SeoSync";

function RouteEffects() {
  useScrollRestoration();
  return null;
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <ClickSpark
      sparkColor={["#b84b12", "#ff9a5d", "#d97742"]}
      sparkSize={7}
      sparkRadius={16}
      sparkCount={7}
      duration={350}
      easing="ease-out"
      layer="front"
    >
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-page text-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--accent)_7%,transparent),transparent_70%)]"
        />
        <Noise
          fixed
          zIndex={40}
          opacity={0.018}
          fps={0}
          blendMode="soft-light"
          contrast={0.45}
        />
        <RouteEffects />
        <SeoSync />
        <ResponsiveNavigation />
        <main
          id="main-content"
          className="relative min-h-[65vh] flex-1"
          tabIndex={-1}
        >
          {children}
        </main>
        <Footer />
      </div>
    </ClickSpark>
  );
}
