import { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/dashboard", "/history", "/account", "/api/"] },
    sitemap: "https://visionprompt.ai/sitemap.xml",
  }
}
