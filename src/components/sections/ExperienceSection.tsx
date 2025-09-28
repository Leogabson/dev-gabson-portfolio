"use client";

import FadeInView from "@/components/animations/FadeInView";
import ExperienceCard from "@/components/common/ExperienceCard";
import { usePortfolioContext } from "@/context/PortfolioContext";

export default function ExperienceSection() {
  const { experience } = usePortfolioContext();

  return (
    <section
      id="experience"
      className="relative py-20 bg-gray-50 dark:bg-gray-950 px-6 md:px-16"
    >
      <div className="max-w-5xl mx-auto">
        <FadeInView>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Work{" "}
            <span className="text-blue-600 dark:text-blue-400">Experience</span>
          </h2>
        </FadeInView>

        <div className="space-y-8">
          {experience.map((exp, index) => (
            <FadeInView key={index}>
              <ExperienceCard {...exp} />
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
