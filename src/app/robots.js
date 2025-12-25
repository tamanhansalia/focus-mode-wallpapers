export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://YOUR_DOMAIN_HERE/sitemap.xml",
  };
}
