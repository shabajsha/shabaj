// The public URL of the site, used for canonical links, the sitemap and link previews.
// Set NEXT_PUBLIC_SITE_URL once you have a custom domain; on Vercel the production URL is
// picked up automatically until then.
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();
