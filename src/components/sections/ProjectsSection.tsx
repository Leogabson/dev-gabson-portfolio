"use client";

import FadeInView from "@/components/animations/FadeInView";
import ProjectCard from "@/components/common/ProjectCard";
import { usePortfolioContext } from "@/context/PortfolioContext";

export default function ProjectsSection() {
  const { projects } = usePortfolioContext();

  return (
    <section
      id="projects"
      className="relative py-20 bg-white dark:bg-gray-900 px-6 md:px-16"
    >
      <div className="max-w-6xl mx-auto">
        <FadeInView>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Featured{" "}
            <span className="text-blue-600 dark:text-blue-400">Projects</span>
          </h2>
        </FadeInView>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <FadeInView key={index}>
              <ProjectCard project={project} />
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
