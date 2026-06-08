import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { PortfolioProvider } from "@/context/PortfolioContext";
import Navigation from "@/components/Layout/Navigation";
import Footer from "@/components/Layout/Footer";
import ScrollToTop from "@/components/Layout/ScrollToTop";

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
    "Passionate fullstack developer from Lagos, Nigeria. Founder of NexRate, specializing in React, Next.js, Node.js, Go, and modern web technologies.",
  keywords: [
    "Gabriel Ehuwa",
    "Fullstack Developer",
    "React Developer",
    "Next.js",
    "Node.js",
    "Go Developer",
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
    url: "https://leogabson.github.io", // Real github page base
    siteName: "Gabriel Ehuwa Portfolio",
    images: [
      {
        url: "/images/profile/gabriel-headshot.jpg",
        width: 1200,
        height: 1200,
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
    images: ["/images/profile/gabriel-headshot.jpg"],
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
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300`}>
        <ThemeProvider>
          <PortfolioProvider>
            <Navigation />
            <main className="flex-grow">{children}</main>
            <Footer />
            <ScrollToTop />
          </PortfolioProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

