"use client";

import { cn } from "@/lib/utils";

interface SkillCardProps {
  name: string;
  icon: string;
  level: string;
  category: string;
}

export default function SkillCard({
  name,
  icon,
  level,
  category,
}: SkillCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-6 rounded-xl shadow bg-white dark:bg-gray-800 hover:shadow-lg transition"
      )}
    >
      <img src={icon} alt={name} className="w-12 h-12 mb-3" />
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
        {name}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{level}</p>
      <span className="mt-2 text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300">
        {category}
      </span>
    </div>
  );
}
