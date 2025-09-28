"use client";

import FadeInView from "@/components/animations/FadeInView";
import ContactForm from "@/components/common/ContactForm";
import { usePortfolioContext } from "@/context/PortfolioContext";
import { Mail, Linkedin, Github, Phone } from "lucide-react";

export default function ContactSection() {
  const { personal } = usePortfolioContext();

  return (
    <section
      id="contact"
      className="relative py-20 bg-gray-50 dark:bg-gray-950 px-6 md:px-16"
    >
      <div className="max-w-5xl mx-auto text-center">
        <FadeInView>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Let’s{" "}
            <span className="text-blue-600 dark:text-blue-400">Connect</span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-12">
            I’m always open to discussing new projects, opportunities, or
            collaborations. Reach out via any of the channels below:
          </p>
        </FadeInView>

        {/* Contact Info */}
        <div className="grid md:grid-cols-2 gap-10 mb-16 text-left">
          <FadeInView>
            <div className="space-y-4">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <Mail className="w-5 h-5" /> {personal.email}
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <Linkedin className="w-5 h-5" /> LinkedIn
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <Github className="w-5 h-5" /> GitHub
              </a>

              <a
                href={`https://wa.me/${personal.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <Phone className="w-5 h-5" /> WhatsApp
              </a>
            </div>
          </FadeInView>

          {/* Contact Form */}
          <FadeInView>
            <ContactForm />
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
