import { Github, Linkedin } from "lucide-react";
import personal from "@/data/personal";

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.731-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.405 0 9.803-4.375 9.806-9.754.002-2.607-1.012-5.059-2.859-6.908C16.475 2.093 14.022 1.08 11.417 1.08 6.012 1.08 1.615 5.454 1.613 10.833c0 1.63.435 3.22 1.262 4.64l-.997 3.639 3.769-.958zm13.13-5.267c-.29-.145-1.72-.848-1.986-.944-.266-.096-.46-.145-.654.145-.193.291-.749.944-.919 1.138-.17.193-.34.218-.63.073-.29-.145-1.229-.453-2.34-1.445-.864-.771-1.447-1.724-1.617-2.014-.17-.29-.018-.447.127-.591.13-.13.29-.34.436-.51.145-.17.194-.291.291-.485.097-.194.048-.364-.024-.51-.073-.145-.654-1.577-.896-2.16-.236-.569-.475-.491-.654-.5h-.56c-.193 0-.509.073-.775.364-.267.29-1.018.994-1.018 2.424 0 1.43 1.043 2.812 1.188 3.006.145.194 2.052 3.133 4.972 4.39.694.3 1.236.479 1.658.613.698.222 1.334.191 1.837.116.56-.084 1.72-.703 1.963-1.382.242-.679.242-1.261.17-1.382-.073-.12-.267-.194-.558-.34z"/>
  </svg>
);

export default function SocialShare() {
  return (
    <div className="flex space-x-4">
      <a
        href={personal.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
      >
        <Github className="w-6 h-6" />
      </a>
      <a
        href={personal.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
      >
        <Linkedin className="w-6 h-6" />
      </a>
      <a
        href={`https://wa.me/${personal.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>
    </div>
  );
}

