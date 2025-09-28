import Link from "next/link";
import personal from "@/data/personal";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-700 py-6 text-center text-sm">
      <p>
        &copy; {new Date().getFullYear()} {personal.name}. All rights reserved.
      </p>
      <div className="flex justify-center space-x-4 mt-3">
        <Link href={personal.github} target="_blank" rel="noreferrer">
          GitHub
        </Link>
        <Link href={personal.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </Link>
        <Link
          href={`https://wa.me/${personal.whatsapp}`}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </Link>
      </div>
    </footer>
  );
}
