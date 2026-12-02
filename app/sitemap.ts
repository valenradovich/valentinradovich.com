import type { MetadataRoute } from "next"
import { getSortedPostsData } from "@/lib/posts"
import { site, siteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    { url: siteUrl("/posts") },
    ...getSortedPostsData().map(({ slug }) => ({ url: siteUrl(`/posts/${slug}`) })),
  ]
}
