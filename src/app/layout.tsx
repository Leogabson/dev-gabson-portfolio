import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { PortfolioProvider } from "@/context/PortfolioContext";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#3b82f6",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Gabriel Ehuwa - Fullstack Developer",
    template: "%s | Gabriel Ehuwa",
  },
  description:
    "Passionate fullstack developer from Lagos, Nigeria. Founder of NexRate, specializing in React, Next.js, Node.js, and modern web technologies.",
  keywords: [
    "Gabriel Ehuwa",
    "Fullstack Developer",
    "React Developer",
    "Next.js",
    "Node.js",
    "Lagos Nigeria",
    "NexRate",
  ],
  authors: [{ name: "Gabriel Ehuwa" }],
  creator: "Gabriel Ehuwa",
  publisher: "Gabriel Ehuwa",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Gabriel Ehuwa - Fullstack Developer",
    description:
      "Passionate fullstack developer from Lagos, Nigeria. Founder of NexRate.",
    url: "https://gabrielehuwa.com", // Replace with your actual domain
    siteName: "Gabriel Ehuwa Portfolio",
    images: [
      {
        url: "/images/profile/gabriel-headshot.jpg", // Add your image
        width: 1200,
        height: 630,
        alt: "Gabriel Ehuwa - Fullstack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel Ehuwa - Fullstack Developer",
    description:
      "Passionate fullstack developer from Lagos, Nigeria. Founder of NexRate.",
    images: ["/images/profile/gabriel-headshot.jpg"], // Add your image
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code", // Add when you set up Google Search Console
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <PortfolioProvider>{children}</PortfolioProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
