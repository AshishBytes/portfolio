import { ArrowUpRight, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../../content/projects";
import { ProjectArtwork } from "../../../components/sections/ProjectArtwork";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { Reveal } from "../../../components/ui/Reveal";
import { SectionHeading } from "../../../components/ui/SectionHeading";

const meldProducts = projects.filter(({ slug }) =>
  ["meldhop", "meldcut"].includes(slug),
);

export function MeldSection() {
  if (meldProducts.length === 0) return null;

  return (
    <section
      aria-labelledby="meld-heading"
      id="meld"
      className="py-9 sm:py-14"
    >
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            indexLabel="03"
            eyebrow="Product suite"
            title="Meld by AshishBytes"
            titleId="meld-heading"
            description="Local-first software tools built to work offline across devices and media workflows."
          />
          <a
            className="group inline-flex min-h-11 w-fit items-center gap-2 pb-1 text-sm font-semibold text-ink transition-colors hover:text-accent"
            href="https://github.com/AshishBytes/Meld"
            rel="noreferrer noopener"
            target="_blank"
          >
            Product catalogue and roadmap{" "}
            <ArrowUpRight
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              size={16}
            />
          </a>
        </div>
      </Reveal>
      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
        {meldProducts.map((product, index) => (
          <Reveal delay={0.07 * (index % 2)} key={product.slug}>
            <Card
              padded={false}
              className="group flex h-full flex-col overflow-hidden transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-lg"
            >
              <ProjectArtwork project={product} />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  {product.pinned && (
                    <Badge tone="accent" className="bg-accent text-on-accent">
                      Pinned
                    </Badge>
                  )}
                  {product.experiment && (
                    <Badge className="border border-amber-200/80 bg-amber-50 text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/70 dark:text-amber-300">
                      Currently Working
                    </Badge>
                  )}
                  <Badge tone="accent">{product.category}</Badge>
                  <span className="shrink-0 whitespace-nowrap text-xs text-subtle">
                    {product.period}
                  </span>
                </div>
                <Link
                  className="mt-4 block transition-colors hover:text-accent"
                  to={`/projects/${product.slug}`}
                >
                  <h3 className="text-xl font-semibold tracking-tight text-ink group-hover:text-accent">
                    {product.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-muted">
                    {product.subtitle}
                  </p>
                </Link>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted">
                  {product.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.technologies.slice(0, 5).map((technology) => (
                    <Badge key={technology}>{technology}</Badge>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                  <Link
                    className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
                    to={`/projects/${product.slug}`}
                  >
                    View case study <ArrowUpRight aria-hidden="true" size={16} />
                  </Link>
                  {product.githubUrl && (
                    <a
                      className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
                      href={`${product.githubUrl}/releases`}
                      rel="noreferrer noopener"
                      target="_blank"
                    >
                      <Tag aria-hidden="true" size={13} /> {product.title} release
                      history
                    </a>
                  )}
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
