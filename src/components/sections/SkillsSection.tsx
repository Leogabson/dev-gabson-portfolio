"use client";

import FadeInView from "@/components/animations/FadeInView";
import SkillCard from "@/components/common/SkillCard";
import { usePortfolioContext } from "@/context/PortfolioContext";

export default function SkillsSection() {
  const { skills } = usePortfolioContext();

  return (
    <section
      id="skills"
      className="relative py-20 bg-gray-50 dark:bg-gray-950 px-6 md:px-16"
    >
      <div className="max-w-6xl mx-auto">
        <FadeInView>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Tech <span className="text-blue-600 dark:text-blue-400">Stack</span>
          </h2>
        </FadeInView>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <FadeInView key={index}>
              <SkillCard
                name={skill.name}
                icon={skill.icon}
                level={skill.level}
                category={skill.category}
              />
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
