import personal from "@/data/personal";

export default function SocialShare() {
  return (
    <div className="flex space-x-4">
      <a
        href={personal.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <img
          src="/images/icons/social/github.svg"
          alt="GitHub"
          className="w-6 h-6"
        />
      </a>
      <a
        href={personal.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <img
          src="/images/icons/social/linkedin.svg"
          alt="LinkedIn"
          className="w-6 h-6"
        />
      </a>
      <a
        href={`https://wa.me/${personal.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        <img
          src="/images/icons/social/whatsapp.svg"
          alt="WhatsApp"
          className="w-6 h-6"
        />
      </a>
    </div>
  );
}
