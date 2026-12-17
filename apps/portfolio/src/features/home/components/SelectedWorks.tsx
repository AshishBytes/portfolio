import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../../content/projects";
import { ProjectCard } from "../../../components/cards/ProjectCard";
import { Reveal } from "../../../components/ui/Reveal";
import { SectionHeading } from "../../../components/ui/SectionHeading";

const selectedProjects = projects.filter((project) => project.featured);

export function SelectedWorks() {
  return (
    <section aria-labelledby="selected-works-title" className="py-12 sm:py-16">
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            indexLabel="02"
            eyebrow="Selected work"
            title="Projects with a systems core"
            description="Backend systems, automation, API integrations, and distributed services."
          />
          <Link
            className="group inline-flex min-h-11 w-fit items-center gap-2 pb-1 text-sm font-semibold text-ink transition-colors hover:text-accent"
            to="/projects"
          >
            Project directory{" "}
            <ArrowUpRight
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              size={16}
            />
          </Link>
        </div>
      </Reveal>
      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
        {selectedProjects.map((project, index) => (
          <Reveal delay={0.07 * (index % 2)} key={project.slug}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
