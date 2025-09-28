"use client";

interface ExperienceCardProps {
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}

export default function ExperienceCard({
  role,
  company,
  period,
  description,
  technologies,
}: ExperienceCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
          {role}
        </h3>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {period}
        </span>
      </div>

      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <span className="font-semibold">{company}</span> — {description}
      </p>

      <div className="flex flex-wrap gap-2">
        {technologies.map((tech, i) => (
          <span
            key={i}
            className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
