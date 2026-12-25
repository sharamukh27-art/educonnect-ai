import type { Metadata } from "next";
import { Crimson_Text, Source_Sans_3 } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const crimson = Crimson_Text({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-crimson" });
const source = Source_Sans_3({ subsets: ["latin"], variable: "--font-source" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, type: "website", locale: "en_IN" },
  robots: site.isDemo ? { index: false, follow: false } : undefined,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${crimson.variable} ${source.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:block focus:bg-gold focus:p-3 focus:text-navy-deep">
          Skip to content
        </a>
        {site.isDemo && (
          <p className="bg-gold px-5 py-1.5 text-center text-base leading-snug text-navy-deep">
            Demonstration site. {site.shortName}, its teachers and its timetable are fictional.
          </p>
        )}
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
