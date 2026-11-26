import localFont from "next/font/local";
import type { CSSProperties } from "react";
import { brand } from "@/content/brand";
import type { Metadata } from "next";
import { CookieBanner } from "@/components/cookie-banner";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { RouteTransitions } from "@/components/navigation-link";
import { categories, site } from "@/content/site";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const palette = Object.fromEntries(
  Object.entries(brand).map(([name, value]) => [`--${name}`, value]),
) as CSSProperties;

const defaultTitle = `${site.name} — ${site.title} ${site.titleAccent.replace(/\.$/, "")}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    title: defaultTitle,
    description: site.description,
    siteName: site.name,
    url: site.url,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: site.description },
  // Keep demo content out of search results until real data is in place.
  robots: site.demo ? { index: false, follow: false } : { index: true, follow: true },
  ...(site.googleVerification && { verification: { google: site.googleVerification } }),
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/apple-icon`,
  email: site.email,
  foundingDate: String(site.founded),
  sameAs: [site.linkedin],
  owns: categories
    .flatMap((c) => c.products)
    .filter((p) => p.href)
    .map((p) => ({ "@type": "SoftwareApplication", name: p.name, url: p.href, applicationCategory: "UtilitiesApplication", operatingSystem: "Web" })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={geist.variable} style={palette}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <RouteTransitions>
          <Header />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
          <CookieBanner />
        </RouteTransitions>
      </body>
    </html>
  );
}
