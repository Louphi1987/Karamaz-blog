const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://blog.karamaz.eu";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/"
    },
    sitemap: new URL("/sitemap.xml", siteUrl).toString()
  };
}
