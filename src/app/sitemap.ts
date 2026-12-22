import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { courses } from "@/content/courses";
import { workshops } from "@/content/workshops";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/courses", "/workshops", ...(site.showTestimonials ? ["/testimonials"] : []), "/contact", "/faq", "/privacy", "/terms", ...courses.map((c) => `/courses/${c.slug}`), ...workshops.map((w) => `/workshops/${w.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path}`, changeFrequency: "monthly", priority: path === "" ? 1 : 0.7 }));
}
