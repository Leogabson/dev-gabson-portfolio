"use client";

import Link from "next/link";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="py-4 sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-sm">
      <nav className="flex items-center justify-between max-w-6xl mx-auto px-6">
        <Link href="/" className="font-bold text-lg">
          Dev Gabriel
        </Link>
        <div className="hidden md:flex items-center space-x-6">
          <Link href="#about">About</Link>
          <Link href="#skills">Skills</Link>
          <Link href="#projects">Projects</Link>
          <Link href="#experience">Experience</Link>
          <Link href="#contact">Contact</Link>
          <ThemeToggle />
        </div>

        {/* Mobile Menu */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
        {isOpen && (
          <div className="absolute top-14 right-6 bg-white dark:bg-slate-800 rounded-md shadow-md flex flex-col p-4 space-y-3 md:hidden">
            <Link href="#about" onClick={() => setIsOpen(false)}>
              About
            </Link>
            <Link href="#skills" onClick={() => setIsOpen(false)}>
              Skills
            </Link>
            <Link href="#projects" onClick={() => setIsOpen(false)}>
              Projects
            </Link>
            <Link href="#experience" onClick={() => setIsOpen(false)}>
              Experience
            </Link>
            <Link href="#contact" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
            <ThemeToggle />
          </div>
        )}
      </nav>
    </header>
  );
}
