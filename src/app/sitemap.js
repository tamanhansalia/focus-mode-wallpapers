export default function sitemap() {
  const baseUrl = "https://YOUR_DOMAIN_HERE";

  return [
    { url: `${baseUrl}/`, lastModified: new Date() },
    { url: `${baseUrl}/focus-wallpapers/deep-work`, lastModified: new Date() },
    { url: `${baseUrl}/focus-wallpapers/coding`, lastModified: new Date() },
    { url: `${baseUrl}/focus-wallpapers/reading`, lastModified: new Date() },
    { url: `${baseUrl}/about-focus`, lastModified: new Date() },
    { url: `${baseUrl}/how-to-use`, lastModified: new Date() },
  ];
}
