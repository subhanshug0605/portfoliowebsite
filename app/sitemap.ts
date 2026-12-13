import type { MetadataRoute } from "next";
import { articles } from "../content/articles";
import { projects } from "../content/projects";
import { siteUrl } from "../content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const routes = [
    "/", "/work/", "/about/", "/contact/",
    ...projects.filter((project) => project.kind !== "candidate").map(({ slug }) => `/work/${slug}/`),
    ...articles.map(({ slug }) => `/thinking/${slug}/`),
  ];
  return routes.map((route) => ({ url: `${siteUrl}${route}` }));
}
