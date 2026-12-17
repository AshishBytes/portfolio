import { Link } from "react-router-dom";
import { projects } from "../content/projects";
import { ArticlesSection } from "../features/home/components/ArticlesSection";
import { BioCard } from "../features/home/components/BioCard";
import { ContributorsStrip } from "../features/home/components/ContributorsStrip";
import { FeaturedExperience } from "../features/home/components/FeaturedExperience";
import { FeaturedPublication } from "../features/home/components/FeaturedPublication";
import { FocusExperimentsCard } from "../features/home/components/FocusExperimentsCard";
import { HeroHeader } from "../features/home/components/HeroHeader";
import { ProfileCard } from "../features/home/components/ProfileCard";
import { SelectedWorks } from "../features/home/components/SelectedWorks";
import { Container } from "../components/ui/Container";
import { blogLive } from "../content/articles";

export function HomePage() {
  return (
    <>
      <HeroHeader />
      <Container>
        <section
          aria-label="Profile and current work"
          className="grid min-w-0 grid-cols-1 gap-5 pb-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(18rem,0.88fr)]"
        >
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(13rem,0.78fr)]">
            <BioCard />
            <FocusExperimentsCard />
          </div>
          <div className="min-w-0 lg:min-h-0">
            <ProfileCard />
          </div>
        </section>
        <FeaturedExperience />
        <section aria-labelledby="meld-heading" id="meld" className="mb-10">
          <h2 id="meld-heading" className="mb-4 text-2xl font-semibold">Meld by AshishBytes</h2>
          <p className="mb-5 text-sm text-muted">
            <a className="underline" href="https://github.com/AshishBytes/Meld">Product catalogue and roadmap ↗</a>
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.filter(({ slug }) => ["meldhop", "meldcut"].includes(slug)).map((product) => (
              <article key={product.slug} className="surface-card overflow-hidden">
                <Link className="block hover:text-accent" to={"/projects/" + product.slug}>
                  <img src={product.image} alt="" loading="lazy" width="720" height="360" className="w-full" />
                  <div className="p-5">
                    <h3 className="text-xl font-semibold">{product.title}</h3>
                    <p className="mt-2 text-sm text-muted">{product.subtitle}</p>
                  </div>
                </Link>
                <a className="mx-5 mb-5 inline-block text-sm underline" href={product.githubUrl + "/releases"}>
                  {product.title} release history ↗
                </a>
              </article>
            ))}
          </div>
        </section>
        <SelectedWorks />
        <ContributorsStrip />
        <FeaturedPublication />
        {blogLive && <ArticlesSection />}
      </Container>
    </>
  );
}
