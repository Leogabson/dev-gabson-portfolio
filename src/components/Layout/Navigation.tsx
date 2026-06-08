"use client";

import Link from "next/link";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="py-4 sticky top-0 z-50 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/80 shadow-sm transition-colors duration-350">
      <nav className="flex items-center justify-between max-w-6xl mx-auto px-6">
        <Link href="/" className="font-bold text-lg text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          Dev Gabriel
        </Link>
        <div className="hidden md:flex items-center space-x-6">
          <Link href="#about" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">About</Link>
          <Link href="#skills" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Skills</Link>
          <Link href="#projects" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Projects</Link>
          <Link href="#experience" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Experience</Link>
          <Link href="#contact" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Contact</Link>
          <ThemeToggle />
        </div>

        {/* Mobile Menu */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
        {isOpen && (
          <div className="absolute top-14 right-6 bg-white dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800 shadow-lg flex flex-col p-4 space-y-3 md:hidden w-48">
            <Link href="#about" onClick={() => setIsOpen(false)} className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">
              About
            </Link>
            <Link href="#skills" onClick={() => setIsOpen(false)} className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">
              Skills
            </Link>
            <Link href="#projects" onClick={() => setIsOpen(false)} className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">
              Projects
            </Link>
            <Link href="#experience" onClick={() => setIsOpen(false)} className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">
              Experience
            </Link>
            <Link href="#contact" onClick={() => setIsOpen(false)} className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">
              Contact
            </Link>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-850">
              <ThemeToggle />
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
