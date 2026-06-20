import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jbmono",
  display: "swap",
});

const SITE_URL = "https://salekin02.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Serajus Salekin — Senior Software Engineer",
  description:
    "Serajus Salekin — Senior Software Engineer (Frontend / Full Stack) based in Dhaka. 5+ years building large-scale React & TypeScript applications.",
  authors: [{ name: "Serajus Salekin" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Serajus Salekin — Senior Software Engineer",
    description:
      "5+ years building large-scale React & TypeScript applications. Frontend / Full Stack engineer and technical lead based in Dhaka.",
    url: SITE_URL,
  },
  twitter: { card: "summary" },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230a0a0d'/%3E%3Ctext x='16' y='21' font-family='monospace' font-size='13' font-weight='700' fill='%23e8e8ea' text-anchor='middle'%3Es%3Ctspan fill='%237c6df2'%3E02%3C/tspan%3E%3C/text%3E%3C/svg%3E",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${grotesk.variable} ${jbmono.variable}`}>
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
