"use client";

import FadeInView from "@/components/animations/FadeInView";
import { usePortfolioContext } from "@/context/PortfolioContext";
import Button from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";

export default function AboutSection() {
  const { personal } = usePortfolioContext();

  return (
    <section
      id="about"
      className="relative py-20 bg-white dark:bg-gray-900 px-6 md:px-16"
    >
      <div className="max-w-5xl mx-auto">
        <FadeInView>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            About <span className="text-blue-600 dark:text-blue-400">Me</span>
          </h2>
        </FadeInView>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Picture */}
          <div className="flex justify-center">
            <div className="relative w-64 h-64 shadow-lg rounded-2xl overflow-hidden border-4 border-blue-600">
              <Image
                src="/images/profile/gabriel-headshot.jpg"
                alt="Gabriel Ehuwa"
                fill
                sizes="(max-width: 768px) 100vw, 256px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Bio */}
          <div>
            <FadeInView>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                I’m <span className="font-semibold">{personal.name}</span>, a{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  Fullstack Developer
                </span>{" "}
                with over <strong>{personal.experience}+ years</strong> of
                building scalable, modern web applications. I specialize in both
                frontend & backend development, bringing creative ideas to life
                with clean code and smooth user experiences.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                I’ve worked with tools like Next.js, TypeScript, Node.js, Go, and
                cloud services to build everything from startups to
                production-grade apps. I’m also the{" "}
                <span className="font-semibold">Founder of NexRate</span>, a
                platform for crypto and gift card exchange.
              </p>
            </FadeInView>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-xl text-center shadow">
                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {personal.experience}+
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Years Experience
                </p>
              </div>
              <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-xl text-center shadow">
                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  10+
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Projects Completed
                </p>
              </div>
            </div>

            {/* CTA */}
            <Button
              asChild
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Link href="#contact">Let&apos;s Connect</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

