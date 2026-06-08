import Link from "next/link";
import personal from "@/data/personal";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-100 dark:border-slate-800/80 py-8 text-center text-sm text-slate-500 dark:text-slate-400 transition-colors">
      <p className="mb-2">
        &copy; {new Date().getFullYear()} {personal.name}. All rights reserved.
      </p>
      <div className="flex justify-center space-x-6 mt-3">
        <Link
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
        >
          GitHub
        </Link>
        <Link
          href={personal.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
        >
          LinkedIn
        </Link>
        <Link
          href={`https://wa.me/${personal.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 dark:text-slate-400 hover:text-green-600 dark:hover:text-green-400 font-medium transition-colors"
        >
          WhatsApp
        </Link>
      </div>
    </footer>
  );
}
