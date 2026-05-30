import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

/**
 * Reusable projects section — add entries in src/data/projects.js
 */
export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-5xl px-3 py-8 sm:px-5 sm:py-14 md:px-6 md:py-20"
    >
      <div className="mb-4 sm:mb-8 md:mb-12">
        <h2 className="font-display text-lg font-bold text-white sm:text-2xl md:text-3xl">
          Projects
        </h2>
        <p className="mt-1 text-xs text-zinc-500 sm:mt-2 sm:text-base">
          Selected work — interfaces, tools, and experiments.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 lg:grid-cols-3 lg:gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}
