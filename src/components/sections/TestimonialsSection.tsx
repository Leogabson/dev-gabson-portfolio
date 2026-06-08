"use client";

import FadeInView from "@/components/animations/FadeInView";
import { usePortfolioContext } from "@/context/PortfolioContext";
import Image from "next/image";

export default function TestimonialsSection() {
  const { testimonials } = usePortfolioContext();

  return (
    <section
      id="testimonials"
      className="relative py-20 bg-white dark:bg-gray-900 px-6 md:px-16"
    >
      <div className="max-w-6xl mx-auto text-center">
        <FadeInView>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            What People{" "}
            <span className="text-blue-600 dark:text-blue-400">Say</span>
          </h2>
        </FadeInView>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, index) => (
            <FadeInView key={index}>
              <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition flex flex-col">
                <p className="text-gray-700 dark:text-gray-300 italic mb-4">
                  &ldquo;{t.feedback}&rdquo;
                </p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-blue-600">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                      {t.name}
                    </h4>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {t.role}
                    </span>
                  </div>
                </div>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}

