import type { CSSProperties } from "react";
import BlurText from "../reactbits/BlurText/BlurText";
import { Container } from "../ui/Container";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <Container className="pb-8 pt-12 sm:pb-10 sm:pt-16">
      <p
        className="eyebrow ms-fade-rise"
        style={{ "--ms-delay": "40ms" } as CSSProperties}
      >
        {eyebrow}
      </p>
      <h1
        className="display-heading ms-blur-rise mt-3 max-w-4xl text-4xl leading-tight sm:text-6xl"
        style={{ "--ms-delay": "110ms", "--ms-dur": "0.85s" } as CSSProperties}
      >
        {title}
      </h1>
      <BlurText
        text={description}
        trigger="load"
        animateBy="words"
        direction="bottom"
        delay={22}
        stepDuration={0.3}
        blur={5}
        distance={12}
        className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
      />
    </Container>
  );
}
