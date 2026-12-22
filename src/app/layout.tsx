import type { Metadata, Viewport } from "next";
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";
import type { ReactNode } from "react";
import { Extras } from "@/components/layout/Extras";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { site } from "@/config/site";
import { jsonLd } from "@/lib/seo";
import { Providers } from "./providers";
import "./globals.css";

const head = Alexandria({ subsets: ["arabic", "latin"], variable: "--font-head", display: "swap" });
const body = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "ar_AR", title: `${site.name} | ${site.tagline}`, description: site.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#150f45" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${head.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
        </noscript>
        <a href="#main" className="sr-only z-[60] rounded-full bg-amber px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:right-4 focus:top-4">انتقل إلى المحتوى</a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <Extras />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "EducationalOrganization", name: site.name, url: site.url, telephone: site.phone, description: site.description })} />
      </body>
    </html>
  );
}
