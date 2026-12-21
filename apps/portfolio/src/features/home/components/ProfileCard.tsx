import type { CSSProperties } from "react";
import { Camera } from "lucide-react";
import TiltedCard from "../../../components/reactbits/TiltedCard/TiltedCard";
import { profile } from "../../../content/profile";

export function ProfileCard() {
  return (
    <div
      className="ms-fade-rise aspect-square h-auto min-h-0 w-full lg:aspect-auto lg:h-full lg:min-h-0"
      style={{ "--ms-delay": "360ms", "--ms-dur": "0.85s" } as CSSProperties}
    >
      <TiltedCard
        imageSrc={profile.image}
        imageClassName="object-[center_28%]"
        fetchPriority="high"
        altText={profile.name}
        captionText={profile.name}
        containerWidth="100%"
        containerHeight="100%"
        imageWidth="100%"
        imageHeight="100%"
        rotateAmplitude={8}
        scaleOnHover={1.02}
        parallax={0.8}
        glare={0.42}
        glareColor="#ffb183"
        shadow={0.32}
        radius="var(--radius-card)"
        showTooltip={false}
        displayOverlayContent
        className="h-full w-full"
        overlayContent={
          <div className="pointer-events-none relative h-full w-full overflow-hidden rounded-[var(--radius-card)] border border-line">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/5"
            />
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-[0.9rem] border border-white/25"
            />
            <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-white backdrop-blur-md sm:inset-x-5 sm:bottom-5">
              <span className="text-xs font-medium tracking-wide">
                {profile.name}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-white/80">
                <Camera aria-hidden="true" size={13} /> Portrait
              </span>
            </figcaption>
          </div>
        }
      />
    </div>
  );
}
