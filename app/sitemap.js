import { formatPostDate, getAllPosts } from "../lib/posts";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://blog.karamaz.eu";

export default function sitemap() {
  const posts = getAllPosts().map((post) => ({
    url: new URL(`/posts/${post.slug}`, siteUrl).toString(),
    lastModified: formatPostDate(post.date)?.iso
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date()
    },
    {
      url: new URL("/about", siteUrl).toString(),
      lastModified: new Date()
    },
    { url: new URL("/articles", siteUrl).toString() },
    ...posts
  ];
}
