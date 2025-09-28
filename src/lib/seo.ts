import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from "./constants";

export function getSEOConfig({
  title,
  description,
  url,
}: {
  title?: string;
  description?: string;
  url?: string;
} = {}) {
  return {
    title: title ? `${title} | ${SITE_NAME}` : SITE_NAME,
    description: description || SITE_DESCRIPTION,
    openGraph: {
      type: "website",
      locale: "en_US",
      url: url || SITE_URL,
      siteName: SITE_NAME,
      description: description || SITE_DESCRIPTION,
    },
    twitter: {
      cardType: "summary_large_image",
      site: "@yourhandle", // replace later
      title: title || SITE_NAME,
      description: description || SITE_DESCRIPTION,
    },
  };
}
