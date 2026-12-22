import type { Metadata, Viewport } from "next";
import { DM_Mono, Hanken_Grotesk } from "next/font/google";
import Link from "next/link";
import { InspectProvider, InspectToggle } from "@/components/Inspector";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const mono = DM_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono", preload: false });

const title = "Cody Edwards, full-stack developer";
const description =
  "Cody Edwards builds tools people use to get their work done, mostly in TypeScript, React, Next.js and Postgres.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Cody Edwards" },
  description,
  openGraph: { type: "website", siteName: "Cody Edwards", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <InspectProvider>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <header>
            <Link href="/">Cody Edwards</Link>
            <nav aria-label="Main">
              <Link href="/#hearthos">Work</Link>
              <Link href="/#about">About</Link>
              <Link href="/#contact">Contact</Link>
            </nav>
            <InspectToggle />
          </header>
          {children}
        </InspectProvider>
      </body>
    </html>
  );
}
