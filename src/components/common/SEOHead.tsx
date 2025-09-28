import Head from "next/head";

interface SEOHeadProps {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
}

export default function SEOHead({
  title = "Gabriel Ehuwa — Fullstack Developer",
  description = "Portfolio of Gabriel Ehuwa, Fullstack Developer (Next.js, TypeScript, TailwindCSS).",
  url = "https://gabriel-portfolio.com",
  image = "/images/profile/gabriel-avatar.png",
}: SEOHeadProps) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
