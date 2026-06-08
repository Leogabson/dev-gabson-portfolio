"use client";

import { usePortfolioContext } from "@/context/PortfolioContext";
import FadeInView from "@/components/animations/FadeInView";
import SlideInView from "@/components/animations/SlideInView";
import TypingAnimation from "@/components/animations/TypingAnimation";
import Button from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  const { personal } = usePortfolioContext();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-black px-6"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/images/backgrounds/pattern.svg')] opacity-5" />

      {/* Hero Content */}
      <FadeInView>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Hi, I&apos;m{" "}
          <span className="text-blue-600 dark:text-blue-400">
            {personal.name}
          </span>
        </h1>
      </FadeInView>

      <SlideInView direction="up">
        <h2 className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6">
          <TypingAnimation
            texts={[
              "Fullstack Developer",
              "Problem Solver",
              "Founder @ NexRate",
              "Open Source Enthusiast",
            ]}
            speed={80}
            pause={1500}
          />
        </h2>
      </SlideInView>

      {/* CTA Buttons */}
      <div className="flex gap-4">
        <Button
          asChild
          size="lg"
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          <Link href="#projects">View Projects</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href={personal.resume}>Download Resume</Link>
        </Button>
      </div>

      {/* Floating Profile Image */}
      <div className="absolute bottom-6 right-6 hidden md:block">
        <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-blue-600 shadow-lg">
          <Image
            src="/images/profile/gabriel-headshot.jpg"
            alt="Gabriel Headshot"
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

