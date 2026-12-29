import type { MetadataRoute } from "next";

const routes = [
  "", "/about", "/experience", "/skills", "/projects", "/command-center",
  "/education", "/certifications", "/achievements", "/contact", "/resume",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  // A real absolute origin is required; do not publish localhost or a guessed URL.
  if (!siteUrl) return [];
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/command-center" || route === "/projects" ? 0.9 : 0.7,
  }));
}
