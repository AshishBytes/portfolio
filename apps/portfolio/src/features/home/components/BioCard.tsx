import type { CSSProperties } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { site } from "@repo/config";
import { about } from "../../../content/about";
import { profile } from "../../../content/profile";
import { publications } from "../../../content/publications";
import CountUp from "../../../components/reactbits/CountUp/CountUp";
import { Card } from "../../../components/ui/Card";
import { SocialLinks } from "../../../components/navigation/SocialLinks";

function parseMetric(raw: string): { value: number; suffix: string } {
  const match = /^(\d+)(.*)$/.exec(raw.trim());
  if (!match) return { value: 0, suffix: raw };
  return { value: Number(match[1]), suffix: match[2] };
}

const yearsMetric = parseMetric(site.metrics.yearsBuilding);
const usersMetric = parseMetric(site.metrics.users);

const stats = [
  { ...yearsMetric, label: "Years building" },
  { ...usersMetric, label: "Users served" },
  { value: publications.length, suffix: "", label: "Publications" },
];

export function BioCard() {
  return (
    <Card
      className="ms-fade-rise flex h-full min-w-0 flex-col"
      id="intro"
      style={{ "--ms-delay": "240ms", "--ms-dur": "0.8s" } as CSSProperties}
    >
      <div>
        <p className="eyebrow">A little about me</p>
        <p className="prose-copy mt-4 text-[0.95rem] leading-7 text-muted">
          {about.introduction}
        </p>
      </div>

      <ul
        aria-label="Career highlights"
        className="mt-6 grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-3"
      >
        {stats.map((stat, index) => (
          <li
            className="min-w-0 max-w-full overflow-hidden rounded-xl border border-line bg-surface-soft px-2.5 py-3 transition-colors hover:border-accent/35 sm:px-3"
            key={stat.label}
          >
            <p className="m-0 break-words font-mono text-lg font-semibold leading-none tracking-tight text-ink sm:text-xl">
              <CountUp
                to={stat.value}
                suffix={stat.suffix}
                duration={1.35}
                delay={0.35 + index * 0.1}
                easing="expo"
                trigger="load"
              />
            </p>
            <p className="m-0 mt-2 break-words text-xs font-medium leading-4 text-muted">
              {stat.label}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-6 border-t border-line pt-5">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-sm text-muted">
            <MapPin aria-hidden="true" size={15} /> {profile.location}
          </span>
          <Link
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
            to="/about"
          >
            More about me{" "}
            <ArrowUpRight
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              size={15}
            />
          </Link>
        </div>
        <div className="mt-4 flex min-w-0 flex-wrap items-center justify-between gap-4">
          <SocialLinks compact />
          <a
            className="min-w-0 max-w-full break-all text-sm font-medium text-muted underline decoration-line underline-offset-4 hover:text-accent"
            href={`mailto:${profile.email}`}
          >
            {profile.email}
          </a>
        </div>
      </div>
    </Card>
  );
}
