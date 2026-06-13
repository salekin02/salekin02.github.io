import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Serajus Salekin — Senior Software Engineer",
  description:
    "Senior Software Engineer specializing in Frontend & Full Stack development. Expert in React, TypeScript, Next.js, and modern web technologies. Based in Dhaka, Bangladesh.",
  keywords: [
    "Serajus Salekin",
    "Software Engineer",
    "Frontend Developer",
    "Full Stack Developer",
    "React",
    "TypeScript",
    "Next.js",
    "Dhaka",
    "Bangladesh",
  ],
  authors: [{ name: "Serajus Salekin", url: "https://salekin02.github.io" }],
  creator: "Serajus Salekin",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://salekin02.github.io",
    siteName: "Serajus Salekin Portfolio",
    title: "Serajus Salekin — Senior Software Engineer",
    description:
      "Senior Software Engineer specializing in React, TypeScript & Next.js. Building scalable web applications with 5+ years of experience.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Serajus Salekin — Senior Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Serajus Salekin — Senior Software Engineer",
    description:
      "Senior Software Engineer specializing in React, TypeScript & Next.js.",
    images: ["/og.png"],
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
    shortcut: "/favicon-32x32.png",
  },
  metadataBase: new URL("https://salekin02.github.io"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-bg text-text-base antialiased">
        {children}
      </body>
    </html>
  );
}
