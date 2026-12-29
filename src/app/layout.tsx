import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Preloader } from "@/components/preloader";
import { PortfolioAssistant } from "@/components/portfolio-assistant";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Manish Choudhary | Site Reliability Engineer",
    template: "%s | Manish Choudhary",
  },
  description:
    "Portfolio of Manish Choudhary, Site Reliability Engineer focused on AWS, Kubernetes, infrastructure automation, observability and production reliability.",
  applicationName: "Manish Choudhary — SRE Portfolio",
  icons: { icon: "/favicon.svg" },
  keywords: [
    "Manish Choudhary", "Site Reliability Engineer", "SRE", "DevOps",
    "AWS", "Kubernetes", "Docker", "Terraform", "Prometheus", "Grafana",
  ],
  openGraph: {
    title: "Manish Choudhary | Site Reliability Engineer",
    description: "SRE, DevOps, cloud infrastructure and observability portfolio.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080d19",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <Preloader />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <div id="main-content">{children}</div>
        <SiteFooter />
        <PortfolioAssistant />
      </body>
    </html>
  );
}
