
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Preloader } from "@/components/preloader";
import { PortfolioAssistant } from "@/components/portfolio-assistant";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

const siteTitle = "Manish Choudhary | Site Reliability Engineer";

const siteDescription =
  "Portfolio of Manish Choudhary, Site Reliability Engineer focused on AWS, Kubernetes, infrastructure automation, observability and production reliability.";

const socialImage = "/opengraph-image.png";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),

  title: {
    default: siteTitle,
    template: "%s | Manish Choudhary",
  },

  description: siteDescription,

  applicationName: "Manish Choudhary — SRE Portfolio",

  icons: {
    icon: "/favicon.svg",
  },

  keywords: [
    "Manish Choudhary",
    "Site Reliability Engineer",
    "SRE",
    "DevOps",
    "AWS",
    "Kubernetes",
    "Docker",
    "Prometheus",
    "Grafana",
    "Jenkins",
  ],

  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: "Manish Choudhary — SRE Portfolio",
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "Manish Choudhary — Site Reliability Engineer Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [socialImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080d19",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <Preloader />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <div id="main-content">{children}</div>
        <SiteFooter />
        <PortfolioAssistant />
      </body>
    </html>
  );
}
