"use client"

import { cn } from "@/lib/utils"
import { ExternalLink, Github } from "lucide-react"

interface Project {
  name: string
  description: string
  technologies: string[]
  image: string
  liveDemo?: string
  github?: string
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className={cn(
        "flex flex-col bg-gray-50 dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition overflow-hidden"
      )}
    >
      {/* Project Image */}
      <img
        src={project.image}
        alt={project.name}
        className="h-48 w-full object-cover"
      />

      {/* Project Details */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
          {project.name}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm flex-1 mb-4">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, i) => (
            <span
              key={i}
              className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 mt-auto">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              <Github className="w-4 h-4 mr-1" /> Code
            </a>
          )}
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              <ExternalLink className="w-4 h-4 mr-1" /> Live
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
