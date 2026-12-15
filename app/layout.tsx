import type { Metadata } from "next";
import { Footer, Header } from "../components/site-shell";
import { site, siteUrl } from "../content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Subhanshu - Motion, CGI & Visual Experiences", template: "%s - Subhanshu" },
  description: site.intro,
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  openGraph: { type: "website", siteName: site.name, description: site.intro },
  robots: { index: Boolean(siteUrl), follow: Boolean(siteUrl) },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
