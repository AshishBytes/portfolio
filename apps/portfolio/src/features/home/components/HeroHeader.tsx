import type { CSSProperties } from "react";
import { ArrowUpRight, BadgeCheck, Download } from "lucide-react";
import { site } from "@repo/config";
import { useOptionalTheme } from "../../../app/providers";
import { profile } from "../../../content/profile";
import BlurText from "../../../components/reactbits/BlurText/BlurText";
import Magnet from "../../../components/reactbits/Magnet/Magnet";
import ShinyText from "../../../components/reactbits/ShinyText/ShinyText";
import { ButtonLink } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Container } from "../../../components/ui/Container";

const areasOfPractice = [
  "Backend Systems",
  "Distributed Services",
  "Machine Learning",
  "Web3",
];

export function HeroHeader() {
  const theme = useOptionalTheme()?.theme ?? "light";
  const nameWords = profile.name.split(" ");

  return (
    <section
      aria-labelledby="hero-title"
      className="pb-7 pt-9 sm:pb-9 sm:pt-12 lg:pt-16"
    >
      <Container>
        <div className="max-w-4xl">
          {site.discordBotVerified && (
            <p
              className="ms-fade-rise mb-5 inline-flex min-h-8 items-center gap-2 rounded-full border border-accent/35 bg-surface px-3.5 py-1 text-xs font-semibold text-accent-dark shadow-card"
              style={{ "--ms-delay": "40ms" } as CSSProperties}
            >
              <BadgeCheck aria-hidden="true" className="shrink-0" size={15} />
              <ShinyText
                key={theme}
                text={`Verified Discord bot - ${site.metrics.users} users - ${site.metrics.servers} servers`}
                color={theme === "dark" ? "#ffb183" : "#a74110"}
                shineColor={theme === "dark" ? "#fff5ed" : "#e86e2c"}
                speed={3.4}
                delay={1.4}
                shineWidth={42}
                trigger="loop"
              />
            </p>
          )}
          <p
            className="eyebrow ms-fade-rise"
            style={{ "--ms-delay": "90ms" } as CSSProperties}
          >
            {profile.title}
          </p>
          <h1
            id="hero-title"
            className="display-heading mt-3 text-[clamp(3.35rem,8.4vw,5.85rem)] leading-[0.96]"
          >
            {nameWords.map((word, index) => (
              <span key={word}>
                <span
                  className="ms-blur-rise inline-block"
                  style={
                    {
                      "--ms-delay": `${140 + index * 90}ms`,
                      "--ms-dur": "0.95s",
                    } as CSSProperties
                  }
                >
                  {word}
                </span>
                {index < nameWords.length - 1 ? " " : ""}
              </span>
            ))}
            <span
              className="ms-blur-rise inline-block text-accent"
              style={
                {
                  "--ms-delay": `${140 + nameWords.length * 90}ms`,
                  "--ms-dur": "0.95s",
                } as CSSProperties
              }
            >
              .
            </span>
          </h1>
          <BlurText
            text={profile.summary}
            trigger="load"
            animateBy="words"
            direction="bottom"
            delay={26}
            stepDuration={0.32}
            blur={6}
            distance={14}
            className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
          />
          <ul
            aria-label="Areas of practice"
            className="mt-5 flex flex-wrap gap-2"
          >
            {areasOfPractice.map((label, index) => (
              <li
                key={label}
                className="ms-fade-rise"
                style={
                  {
                    "--ms-delay": `${280 + index * 45}ms`,
                    "--ms-dur": "0.65s",
                  } as CSSProperties
                }
              >
                <Badge className="border-line bg-surface-soft px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent/40 hover:text-ink">
                  {label}
                </Badge>
              </li>
            ))}
          </ul>
          <div
            className="ms-fade-rise mt-6 flex flex-wrap items-center gap-3"
            style={{ "--ms-delay": "430ms" } as CSSProperties}
          >
            <Magnet padding={42} magnetStrength={5} maxOffset={6} scale={1.015}>
              <ButtonLink className="group" to="/projects">
                <span>View work</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  size={16}
                />
              </ButtonLink>
            </Magnet>
            <Magnet padding={38} magnetStrength={5} maxOffset={5} scale={1.015}>
              <ButtonLink
                className="group"
                href={profile.resume}
                variant="secondary"
              >
                <span>Resume</span>
                <Download
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                  size={15}
                />
              </ButtonLink>
            </Magnet>
          </div>
        </div>
      </Container>
    </section>
  );
}
