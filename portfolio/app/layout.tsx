import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://amaury-nogueira.vercel.app";
const description =
  "Portfolio of Amaury Nogueira, EDHEC BBA student in Marketing & Business Strategy and AI projects. Experience at ORSYS, VitalityX and international environments.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Amaury Nogueira · Marketing, Business Strategy & AI",
    template: "%s · Amaury Nogueira",
  },
  description,
  keywords: [
    "Amaury Nogueira",
    "portfolio",
    "EDHEC",
    "BBA",
    "Marketing",
    "Business Strategy",
    "Growth Marketing",
    "Product Manager",
    "AI",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${profile.name} · Portfolio`,
    title: "Amaury Nogueira · Marketing, Business Strategy & AI",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Amaury Nogueira · Marketing, Business Strategy & AI",
    description,
  },
  robots: { index: true, follow: true },
};

/* Dark only: the entity and the whole story are built on a near-black canvas. */
export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#07080c",
};

/* Person schema for richer search results */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "BBA Student, Marketing & Business Strategy",
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  url: siteUrl,
  alumniOf: "EDHEC Business School",
  sameAs: [profile.linkedin],
  knowsLanguage: ["fr", "en", "es", "pt", "ko"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="grain min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
